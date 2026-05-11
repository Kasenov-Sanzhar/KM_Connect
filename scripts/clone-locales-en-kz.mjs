import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ru = JSON.parse(fs.readFileSync(path.join(__dirname, '../src/locales/ru.json'), 'utf8'));

const en = structuredClone(ru);
Object.assign(en.common, { retry: 'Retry', loading: 'Loading…', scroll: 'SCROLL' });
en.lang.switch = 'Language';
Object.assign(en.nav, {
  home: 'Home',
  models: 'Models',
  configurator: 'Configurator',
  finance: 'Finance',
  service: 'Service',
  testDrive: 'Test drive',
  account: 'Account',
  signOut: 'Sign out',
  signIn: 'Sign in',
  mobileAuth: 'SIGN IN / KM ID',
  mobileAccount: 'MY ACCOUNT',
});
Object.assign(en.footer, {
  brand: 'Kassenov Motors — a Kazakh automotive group. Founded in 2024 in Almaty. Premium quality at a fair price.',
  models: 'Models',
  services: 'Services',
  contacts: 'Contacts',
  city: 'Almaty',
  street: 'Rozybakiyev St., 247',
  copyright: '© 2024 Kassenov Motors. All rights reserved.',
  privacy: 'Privacy',
  terms: 'Terms',
});
Object.assign(en.footerLinks, {
  configurator: 'Configurator',
  financeCalc: 'Finance calculator',
  booking: 'Booking',
  account: 'Account',
});
Object.assign(en.configurator, {
  title: 'KM Configurator',
  total: 'TOTAL',
  sceneLoading: 'Loading scene…',
  viewsAria: 'View',
  modelLoadError: 'Could not load the 3D model. Check your connection and try again.',
  selected: 'SELECTED',
  wheelsPrefix: 'Wheels:',
  base: 'Base',
  baseEngine: 'Base',
  save: 'Save configuration',
  saved: '✓ Configuration saved',
  toBooking: 'Continue to booking →',
  summary: 'Total',
  optionsCount: 'Options ({{count}} pcs.)',
});
Object.assign(en.configurator.tabs, { color: 'Colour', trim: 'Trim', engine: 'Engine', options: 'Options' });
Object.assign(en.configurator.views, { front: 'Front', side: 'Side', rear: 'Rear', top: 'Top' });
Object.assign(en.configurator.finish, { metallic: 'Metallic', gloss: 'Gloss' });
Object.assign(en.configurator.specLabels, { engine: 'Engine', accel: '0–100', drive: 'Drive' });
Object.assign(en.home, {
  more: 'Learn more',
  configure: 'Configure',
  modelsTitle: 'Model range',
  modelsSubtitle: 'Choose your KM',
  discover: 'Discover more',
  ctaTitle: 'Contact a dealer',
  ctaText: 'Book a test drive or get a personal offer.',
  ctaBooking: 'Booking',
  ctaTest: 'Test drive',
});
Object.assign(en.modelsPage, { title: 'Model range', from: 'FROM', configure: 'Configure' });
en.financePage.title = 'Finance calculator';
en.bookingPage.title = 'Booking';
en.authPage.title = 'Sign in';
en.accountPage.title = 'Account';
en.servicePage.title = 'Service';
en.testDrivePage.title = 'Test drive';
Object.assign(en.modelDetail, { from: 'Starting price', creditFrom: 'Credit from', specs: 'Specifications' });

// modelsMeta: English strings (condensed)
function translateModel(id, m) {
  const T = {
    adal: {
      class: 'B-class',
      segment: 'Urban sedan',
      tagline: 'Urban freedom without compromise',
      colors: ['Pearl White', 'Steel Grey', 'Deep Black', 'Sapphire Blue'],
      trims: {
        base: { wheels: '17" — calm design' },
        sport: { wheels: '18" — sporty wheel' },
        premium: { wheels: '19" — premium finish' },
      },
      options: {
        'opt-sunroof': 'Panoramic roof',
        'opt-360cam': '360° camera',
        'opt-heatseat': 'Heated seats',
        'opt-led': 'Full LED lighting',
        'opt-sound': 'Harman sound system',
      },
      specs: {
        drive: 'FWD',
        transmission: '7-speed DCT',
        warranty: '5 years / 100,000 km',
      },
    },
    s5: {
      class: 'E-class',
      segment: 'Executive sedan',
      tagline: 'Status in motion',
      badge: 'Best seller',
      colors: ['Obsidian Black', 'Platinum Silver', 'Bordeaux', 'Alpine White'],
      trims: {
        base: { wheels: '18" — executive' },
        sport: { wheels: '19" — two-tone' },
        premium: { wheels: '20" — forged style' },
      },
      options: {
        'opt-massage': 'Seat massage',
        'opt-ambient': '64-colour ambient light',
        'opt-sound-bw': 'B&W audio',
        'opt-driver-assist': 'Driver Assist Pro',
      },
      specs: { drive: 'RWD', transmission: '8-speed AT', warranty: '5 years / 120,000 km' },
    },
    maya: {
      class: 'S-class',
      segment: 'Flagship sedan',
      tagline: 'The pinnacle of Kazakh excellence',
      badge: 'Flagship',
      colors: ['Imperial Black', 'Midnight Blue', 'Champagne'],
      trims: {
        base: { wheels: '19" — flagship base' },
        sport: { wheels: '20" — monoblock' },
        premium: { wheels: '21" — polished' },
      },
      options: {
        'opt-night-vision': 'Night vision',
        'opt-air-susp': 'Magic Ride air suspension',
      },
      specs: { drive: 'AWD (xDrive)', warranty: '7 years / 150,000 km' },
    },
    jaqin: {
      class: 'Premium SUV',
      segment: 'Crossover',
      tagline: 'To conquer is not to destroy',
      badge: 'New',
      colors: ['Terra Brown', 'Mountain White', 'Khaki metallic', 'Night Blue'],
      trims: {
        base: { wheels: '18" — comfort' },
        sport: { wheels: '19" — off-road style' },
        premium: { wheels: '20" — large monoblock' },
      },
      options: {
        'opt-tow': 'Tow hitch with power assist',
        'opt-panoroof-large': 'Double panoramic roof',
        'opt-airsusp-j': 'Air suspension',
        'opt-7seat': '7-seat interior',
      },
      specs: { drive: 'AWD', warranty: '7 years / 150,000 km' },
    },
    'la-vedette': {
      class: 'Prime — Supercar',
      segment: 'KM Prime',
      tagline: '99 units. Yours is one of them.',
      badge: 'Limited 99',
      colors: ['Carbon Black', 'Lunar Silver'],
      trims: {
        base: { wheels: '19" — track-light' },
        sport: { wheels: '20" — ceramic' },
        premium: { wheels: '21" — forged' },
      },
      options: {
        'opt-numbered-plaque': 'Numbered plaque',
      },
      specs: { drive: 'RWD', transmission: '7-speed DCT', warranty: '5 years / 50,000 km' },
    },
    fidele: {
      class: 'Prime — GT',
      segment: 'KM Prime',
      tagline: 'Grand Tourer. Non-stop journey.',
      badge: 'Exclusive',
      colors: ['British Racing Green', 'Ivory Cream', 'Midnight Blue'],
      trims: {
        base: { wheels: '18" — GT classic' },
        sport: { wheels: '19" — touring' },
        premium: { wheels: '20" — polished' },
      },
      options: {
        'opt-ceramics': 'Carbon-ceramic brakes',
      },
      specs: { drive: 'RWD', transmission: '8-speed AT', warranty: '5 years / 80,000 km' },
    },
  };
  const patch = T[id];
  if (!patch) return m;
  const out = structuredClone(m);
  Object.assign(out, patch);
  if (patch.colors) out.colors = patch.colors;
  if (patch.trims) {
    for (const tid of Object.keys(patch.trims)) {
      if (out.trims[tid]) Object.assign(out.trims[tid], patch.trims[tid]);
    }
  }
  if (patch.options) {
    for (const oid of Object.keys(patch.options)) {
      if (out.options[oid]) out.options[oid] = patch.options[oid];
    }
  }
  if (patch.specs) Object.assign(out.specs, patch.specs);
  return out;
}

for (const id of Object.keys(en.modelsMeta)) {
  en.modelsMeta[id] = translateModel(id, en.modelsMeta[id]);
}

fs.writeFileSync(path.join(__dirname, '../src/locales/en.json'), JSON.stringify(en, null, 2), 'utf8');

const kz = structuredClone(ru);
Object.assign(kz.common, { retry: 'Қайталау', loading: 'Жүктелуде…', scroll: 'SCROLL' });
kz.lang.switch = 'Тіл';
Object.assign(kz.nav, {
  home: 'Басты бет',
  models: 'Модельдер',
  configurator: 'Конфигуратор',
  finance: 'Қаржы',
  service: 'Сервис',
  testDrive: 'Тест-драйв',
  account: 'Аккаунт',
  signOut: 'Шығу',
  signIn: 'Кіру',
  mobileAuth: 'КІРУ / KM ID',
  mobileAccount: 'МЕНІҢ АККАУНТЫМ',
});
Object.assign(kz.footer, {
  brand: 'Kassenov Motors — Қазақстанның автомобиль концерні. 2024 жылы Алматыда құрылған. Сапа мен қолжетімді баға.',
  models: 'Модельдер',
  services: 'Сервистер',
  contacts: 'Байланыс',
  city: 'Алматы қ.',
  street: 'Розыбакиев к., 247',
  copyright: '© 2024 Kassenov Motors. Барлық құқықтар қорғалған.',
  privacy: 'Құпиялылық',
  terms: 'Шарттар',
});
Object.assign(kz.footerLinks, {
  configurator: 'Конфигуратор',
  financeCalc: 'Қаржы есебі',
  booking: 'Брондау',
  account: 'Жеке кабинет',
});
Object.assign(kz.configurator, {
  title: 'KM Конфигураторы',
  total: 'БАРЛЫҒЫ',
  sceneLoading: 'Сцена жүктелуде…',
  viewsAria: 'Ракурс',
  modelLoadError: '3D модель жүктелмеді. Желіні тексеріңіз немесе қайталаңыз.',
  selected: 'ТАҢДАЛҒАН',
  wheelsPrefix: 'Дискілер:',
  base: 'Негізгі',
  baseEngine: 'Негізгі',
  save: 'Конфигурацияны сақтау',
  saved: '✓ Конфигурация сақталды',
  toBooking: 'Брондауға →',
  summary: 'Барлығы',
  optionsCount: 'Опциялар ({{count}} дана)',
});
Object.assign(kz.configurator.tabs, { color: 'Түс', trim: 'Комплектация', engine: 'Қозғалтқыш', options: 'Опциялар' });
Object.assign(kz.configurator.views, { front: 'Алдыңғы', side: 'Бүйірлі', rear: 'Артқы', top: 'Жоғарыдан' });
Object.assign(kz.configurator.finish, { metallic: 'Металлик', gloss: 'Жылтыр' });
Object.assign(kz.configurator.specLabels, { engine: 'Қозғалтқыш', accel: '0–100', drive: 'Жетек' });
Object.assign(kz.home, {
  more: 'Толығырақ',
  configure: 'Баптау',
  modelsTitle: 'Модельдік қатар',
  modelsSubtitle: 'Өз KM-іңізді таңдаңыз',
  discover: 'Толығырақ білу',
  ctaTitle: 'Дилермен байланысу',
  ctaText: 'Тест-драйвға жазылыңыз немесе жеке ұсыныс алыңыз.',
  ctaBooking: 'Брондау',
  ctaTest: 'Тест-драйв',
});
Object.assign(kz.modelsPage, { title: 'Модельдік қатар', from: 'БАСТАП', configure: 'Баптау' });
kz.financePage.title = 'Қаржы есебі';
kz.bookingPage.title = 'Брондау';
kz.authPage.title = 'Кіру';
kz.accountPage.title = 'Жеке кабинет';
kz.servicePage.title = 'Сервис';
kz.testDrivePage.title = 'Тест-драйв';
Object.assign(kz.modelDetail, { from: 'Бастапқы баға', creditFrom: 'Несие бастап', specs: 'Сипаттамалар' });

// Kazakh model copy: keep Russian modelsMeta for now (same as ru) — optional partial KZ later
fs.writeFileSync(path.join(__dirname, '../src/locales/kz.json'), JSON.stringify(kz, null, 2), 'utf8');

console.log('Wrote en.json, kz.json');
