/** @param {import('i18next').TFunction} t */
export function trModelName(t, model) {
  return t(`modelsMeta.${model.id}.name`, { defaultValue: model.name });
}

/** @param {import('i18next').TFunction} t */
export function trModelClass(t, model) {
  return t(`modelsMeta.${model.id}.class`, { defaultValue: model.class });
}

/** @param {import('i18next').TFunction} t */
export function trModelSegment(t, model) {
  return t(`modelsMeta.${model.id}.segment`, { defaultValue: model.segment });
}

/** @param {import('i18next').TFunction} t */
export function trModelTagline(t, model) {
  return t(`modelsMeta.${model.id}.tagline`, { defaultValue: model.tagline });
}

/** @param {import('i18next').TFunction} t */
export function trModelBadge(t, model) {
  return t(`modelsMeta.${model.id}.badge`, { defaultValue: model.badge || '' });
}

/** Spec drive value (FWD / AWD / RWD) */
export function trModelDrive(t, model) {
  return t(`modelsMeta.${model.id}.specs.drive`, { defaultValue: model.specs?.drive || '—' });
}

/** @param {import('i18next').TFunction} t */
export function trColorName(t, model, index) {
  const arr = t(`modelsMeta.${model.id}.colors`, { returnObjects: true });
  if (Array.isArray(arr) && arr[index]) return arr[index];
  return model.colors[index]?.name ?? '';
}

/** @param {import('i18next').TFunction} t */
export function trTrimName(t, model, trim) {
  return t(`modelsMeta.${model.id}.trims.${trim.id}.name`, { defaultValue: trim.name });
}

/** @param {import('i18next').TFunction} t */
export function trTrimWheels(t, model, trim) {
  return t(`modelsMeta.${model.id}.trims.${trim.id}.wheels`, { defaultValue: trim.wheelsLabel ?? '' });
}

/** @param {import('i18next').TFunction} t */
export function trEngineName(t, model, engine) {
  return t(`modelsMeta.${model.id}.engines.${engine.id}`, { defaultValue: engine.name });
}

/** @param {import('i18next').TFunction} t */
export function trOptionName(t, model, opt) {
  return t(`modelsMeta.${model.id}.options.${opt.id}`, { defaultValue: opt.name });
}
