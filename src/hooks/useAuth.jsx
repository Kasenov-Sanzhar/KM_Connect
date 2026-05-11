import { createContext, useContext, useState, useEffect } from 'react';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
  onAuthStateChanged,
  updateProfile,
} from 'firebase/auth';
import {
  doc,
  getDoc,
  setDoc,
  updateDoc,
  serverTimestamp,
  collection,
} from 'firebase/firestore';
import { auth, db } from '../firebase';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [userData, setUserData] = useState(null);
  const [vehicleData, setVehicleData] = useState(null);
  const [loading, setLoading] = useState(true);

  // Загрузить профиль и авто из Firestore
  const loadUserData = async (uid) => {
    try {
      const userSnap = await getDoc(doc(db, 'users', uid));
      if (userSnap.exists()) {
        const uData = userSnap.data();
        setUserData(uData);

        const vehicleSnap = await getDoc(doc(db, 'users', uid, 'vehicle', 'current'));
        if (vehicleSnap.exists()) {
          setVehicleData(vehicleSnap.data());
        }
      }
    } catch (e) {
      console.error('loadUserData error:', e);
    }
  };

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);
      if (firebaseUser) {
        await loadUserData(firebaseUser.uid);
      } else {
        setUserData(null);
        setVehicleData(null);
      }
      setLoading(false);
    });
    return unsub;
  }, []);

  // ─── Register ───
  const signUp = async (email, password, name, vin) => {
    const credential = await createUserWithEmailAndPassword(auth, email, password);
    const { user: newUser } = credential;

    // Обновить displayName
    await updateProfile(newUser, { displayName: name });

    // Получить данные авто из cars/{VIN}
    const carSnap = await getDoc(doc(db, 'cars', vin));
    if (!carSnap.exists()) throw new Error('VIN не найден в системе');
    const carData = carSnap.data();
    if (carData.owner && carData.owner !== newUser.uid) {
      throw new Error('Этот VIN уже зарегистрирован');
    }

    // Записать users/{uid}
    await setDoc(doc(db, 'users', newUser.uid), {
      email,
      vin,
      name,
      createdAt: serverTimestamp(),
    });

    // Записать users/{uid}/vehicle/current
    await setDoc(doc(db, 'users', newUser.uid, 'vehicle', 'current'), {
      vin,
      model: carData.model || 'KM Jaqin',
      year: carData.year || 2025,
      color: carData.color || 'Pearl White',
      mileageKm: carData.mileage || 0,
      fuelPercent: 72.0,
      batteryVolts: 12.8,
      engineTempC: 91.0,
      oilLevelPercent: 75.0,
      healthScore: 87,
      owner: newUser.uid,
      lastSyncAt: serverTimestamp(),
    });

    // Пометить VIN занятым
    await updateDoc(doc(db, 'cars', vin), { owner: newUser.uid });

    await loadUserData(newUser.uid);
    return newUser;
  };

  // ─── Sign In ───
  const signIn = async (email, password) => {
    const credential = await signInWithEmailAndPassword(auth, email, password);
    await loadUserData(credential.user.uid);
    return credential.user;
  };

  // ─── Sign Out ───
  const signOut = () => {
    setUserData(null);
    setVehicleData(null);
    return firebaseSignOut(auth);
  };

  // ─── VIN check (public read) ───
  const checkVin = async (vin) => {
    const snap = await getDoc(doc(db, 'cars', vin));
    if (!snap.exists()) return { valid: false, message: 'VIN не найден' };
    const d = snap.data();
    if (d.owner) return { valid: false, message: 'VIN уже зарегистрирован' };
    return { valid: true, car: d };
  };

  const value = {
    user,
    userData,
    vehicleData,
    loading,
    signUp,
    signIn,
    signOut,
    checkVin,
    refreshVehicle: () => user && loadUserData(user.uid),
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
