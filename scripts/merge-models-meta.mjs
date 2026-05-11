import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { models } from '../src/data/models.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ruPath = path.join(__dirname, '../src/locales/ru.json');

function buildMeta(model) {
  const trims = {};
  for (const tr of model.trims) {
    trims[tr.id] = { name: tr.name, wheels: tr.wheelsLabel || '' };
  }
  const engines = {};
  for (const e of model.engines) engines[e.id] = e.name;
  const options = {};
  for (const o of model.options) options[o.id] = o.name;
  return {
    name: model.name,
    class: model.class,
    segment: model.segment,
    tagline: model.tagline,
    badge: model.badge || '',
    colors: model.colors.map((c) => c.name),
    trims,
    engines,
    options,
    specs: model.specs,
  };
}

const ru = JSON.parse(fs.readFileSync(ruPath, 'utf8'));
ru.modelsMeta = {};
for (const m of models) {
  ru.modelsMeta[m.id] = buildMeta(m);
}
fs.writeFileSync(ruPath, JSON.stringify(ru, null, 2), 'utf8');
console.log('modelsMeta:', Object.keys(ru.modelsMeta).join(', '));
