const fs = require('node:fs');
const path = require('node:path');

const webSource = path.resolve(__dirname, '..', 'docs');
const input = process.argv[2] ?? path.resolve(__dirname, '..', 'data', 'open-gta6-locations.json');
const locations = JSON.parse(fs.readFileSync(input, 'utf8'));
const references = require('./easter-eggs-mapa.json');
const legendaryWeapons = require('./armas-lendarias.json');
const weaponImages = require('./armas-imagens.json');
const vehicleImages = require('./veiculos-imagens.json');
const getVehicleTypes = require('./vehicle-types.cjs');
const vehicleClassGroups = require('./classes-veiculos.json');
const { sources: safeSources, cofres: safeDetails } = require('./cofres.json');
const gtabaseOrigin = 'https://www.gtabase.com';
global.window = {};
require(path.join(webSource, 'guias.js'));
require(path.join(webSource, 'guias-adicionais.js'));
const guides = window.leonidaEggGuides;
const locationsById = new Map(locations.map((location) => [location.id, location]));
const groups = {
  vehicle: 'vehicles', safe: 'safes', card: 'collectibles', package: 'collectibles',
  flamingo: 'collectibles', meteorite: 'collectibles', treasure: 'collectibles',
  shop: 'places', civic: 'places', safehouse: 'places', food: 'places',
  transport: 'places', leisure: 'places', building: 'places',
};
const labels = {
  vehicle: 'Veículo', safe: 'Cofre', card: 'Carta colecionável', package: 'Pacote escondido',
  flamingo: 'Flamingo', meteorite: 'Meteorito', treasure: 'Tesouro', shop: 'Loja',
  civic: 'Serviço público', safehouse: 'Esconderijo', food: 'Comida e bebida',
  transport: 'Transporte', leisure: 'Lazer', building: 'Edifício', other: 'Easter egg',
  weapon: 'Arma lendária',
};
const priority = new Map([
  ['standout-vehicle-001', 0], ['easter-egg-003', 1], ['standout-vehicle-002', 2],
  ['safe-042', 3], ['standout-vehicle-003', 4], ['vehicle-spawn-001', 5],
]);
const preciseAreas = {
  'waink-curiosity-008': 'Grayson, Lummox County',
  'waink-curiosity-047': 'Grayson, Lummox County',
  'easter-egg-070': 'Grayson, Lummox County',
  'easter-egg-003': 'Washington Island, Vice Beach',
  'easter-egg-010': 'Crosstown, Vice City',
  'easter-egg-026': 'Salton, Vice City',
  'easter-egg-036': 'Gullet Marsh, Pelican Valley',
  'easter-egg-042': 'Perto de Grayson, Lummox County',
  'easter-egg-043': 'Hyde Island, Lummox County',
  'easter-egg-044': 'Moreau, Lummox County',
  'easter-egg-048': 'Grayson, Lummox County',
  'easter-egg-073': 'Little Hardin Island',
  'easter-egg-074': 'Little Hardin Island',
  'easter-egg-075': 'Ao largo de Little Hardin Island',
  'easter-egg-095': 'Canal ao norte de Millport',
  'easter-egg-107': 'Frogswater, fazenda McKittrick',
  'easter-egg-015': 'Base submersa, perto da boia amarela do marcador',
  'easter-egg-021': 'Base submersa, perto da boia amarela do marcador',
  'easter-egg-022': 'Base submersa, perto da boia amarela do marcador',
  'easter-egg-023': 'Base submersa, perto da boia amarela do marcador',
  'easter-egg-024': 'Base submersa, perto da boia amarela do marcador',
  'easter-egg-051': 'Fundo do mar, no ponto marcado',
  'easter-egg-053': 'Fundo do mar, no ponto marcado',
  'easter-egg-058': 'Fundo do mar, no ponto marcado',
  'hidden-package-018': 'Gullet Marsh, Pelican Valley',
  'hidden-package-128': 'Gullet Marsh, Pelican Valley',
};

function addGuideDetails(entry, guide, location) {
  const [id] = entry;
  const referenceId = guide.referenceId ?? (references[id] ? id : undefined);
  const reference = references[referenceId];
  const pin = guide.pin ? locationsById.get(guide.pin) : location;
  const screenshot = pin?.screenshot ?? '';
  const originalCategory = groups[location?.kind];
  entry.push(validScreenshot(screenshot), {
    ...(reference ? { referenceId, referenceImage: reference.image } : {}),
    ...(pin ? { mapId: pin.id, mapKind: pin.kind } : {}),
    ...(originalCategory ? { originalCategory } : {}),
  });
}

function validScreenshot(screenshot) {
  return /^screenshots\/[\w-]+\.(webp|jpe?g|png)$/i.test(screenshot ?? '') ? screenshot : '';
}

function safeInfo(id, location) {
  const detail = safeDetails[id] ?? {};
  const recorded = location?.description?.match(/(?:^|[.]\s*|;\s*)(?:safe )?code:\s*(\d{4,7})\b/i)?.[1];
  const status = detail.status ?? (detail.code ? 'known' : recorded ? 'reported' : 'unknown');
  const code = detail.code ?? (status === 'reported' ? recorded : '');
  return {
    status, code, tip: detail.tip,
    source: safeSources[detail.source] ?? (location ? 'https://fbritoferreira.github.io/gta6/?id=' + location.id : undefined),
  };
}

const vehicleClasses = new Map(Object.entries(vehicleClassGroups)
  .flatMap(([vehicleClass, names]) => names.map((name) => [name, vehicleClass])));
const entries = [];
const seen = new Set();
for (const location of locations) {
  const { id, kind, name, area, type } = location;
  const guide = guides[id];
  const weapon = kind === 'weapon' && (type === 'Unique Weapon' || legendaryWeapons[id]);
  const category = guide ? 'eggs' : weapon ? 'weapons' : groups[kind];
  if (!category || !id || !name || seen.has(id)) continue;
  seen.add(id);
  const label = category === 'eggs' ? 'Easter egg'
    : type === 'Standout vehicle' ? 'Veículo especial' : labels[kind];
  const title = category === 'eggs' ? name.replace(/^Easter Egg:\s*/i, '') : name;
  const entry = [id, category, title, preciseAreas[id] ?? area ?? references[id]?.area ?? '', label, kind];
  if (guide) addGuideDetails(entry, guide, location);
  if (category === 'vehicles') {
    const details = { vehicleTypes: getVehicleTypes(name) };
    const vehicleClass = vehicleClasses.get(name);
    if (vehicleClass) details.vehicleClass = vehicleClass;
    const vehicleImage = vehicleImages[id];
    if (vehicleImage?.name === name) {
      const { file, type: photoType, url } = vehicleImage;
      if (!/^[a-z0-9-]+\.webp$/.test(file) || !fs.existsSync(path.join(webSource, 'images', 'veiculos', file))) {
        throw new Error('Imagem do veículo ausente para ' + id);
      }
      const modelImage = photoType === 'gtabase';
      const credit = { location: 'Open GTA 6 Map', wiki: 'GTA6Wiki', gtabase: 'GTABase' }[photoType];
      details.vehiclePhoto = {
        src: 'images/veiculos/' + file,
        source: url,
        credit,
        alt: (modelImage ? 'Imagem de ' : 'Captura do ponto de ') + name + ' no GTA VI.',
        label: modelImage ? 'Imagem do veículo' : 'Captura do ponto no jogo',
      };
    }
    entry.push('', details);
  }
  if (category === 'safes') {
    entry[2] = safeDetails[id]?.name ?? 'Cofre';
    entry.push(validScreenshot(location.screenshot), { safe: safeInfo(id, location), originalName: name });
  }
  if (category === 'weapons') {
    const [weaponArea = area ?? '', weaponTip = '', { weaponName, weaponRoute, weaponAlias } = {}] = legendaryWeapons[id] ?? [];
    if (weaponRoute && !guides[weaponRoute]?.steps?.length) throw new Error('Roteiro da arma ausente para ' + id);
    const [imageSource, imageFile] = weaponImages[id] ?? [];
    if (!imageSource || !/^[a-z0-9-]+\.jpg$/.test(imageFile ?? '') ||
        !fs.existsSync(path.join(webSource, 'images', 'armas', imageFile))) {
      throw new Error('Imagem da arma ausente para ' + id);
    }
    entry[2] = weaponName ?? name;
    entry[3] = weaponArea;
    const weaponPhoto = {
      src: 'images/armas/' + imageFile,
      source: new URL(imageSource, gtabaseOrigin).href,
      credit: 'GTABase',
      alt: entry[2] + ' no GTA VI.',
    };
    entry.push(validScreenshot(location.screenshot), { weaponTip, weaponRoute, weaponAlias, weaponPhoto });
  }
  entries.push(entry);
}

for (const [id, detail] of Object.entries(safeDetails)) {
  if (!detail.pin || seen.has(id)) continue;
  const pin = locationsById.get(detail.pin);
  if (!pin) continue;
  entries.push([id, 'safes', detail.name, detail.area ?? pin.area ?? '', 'Cofre', 'safe', '', {
    mapId: pin.id, safe: safeInfo(id),
  }]);
}

for (const [id, guide] of Object.entries(guides)) {
  if (!guide.summary?.trim()) throw new Error(`Falta a descrição de ${id}.`);
  if (seen.has(id)) continue;
  const reference = references[id];
  if (!reference && !guide.area) throw new Error(`Falta a área do segredo ${id}.`);
  const entry = [id, 'eggs', reference?.name ?? guide.title, preciseAreas[id] ?? guide.area ?? reference.area, 'Easter egg', ''];
  addGuideDetails(entry, guide);
  entries.push(entry);
}
for (const id of Object.keys(references)) {
  if (!guides[id]) throw new Error(`Falta a ficha do ponto público ${id}.`);
}

entries.sort((a, b) => (priority.get(a[0]) ?? 99) - (priority.get(b[0]) ?? 99)
  || a[2].localeCompare(b[2], 'pt-BR', { numeric: true }));
fs.writeFileSync(path.join(webSource, 'locais.js'), `window.leonidaPlaces = ${JSON.stringify(entries)};\n`);
const mapPoints = Object.fromEntries(locations.filter(({ id, x, y }) => id && Number.isFinite(x) && Number.isFinite(y))
  .map(({ id, x, y }) => [id, [-y, x]]));
fs.writeFileSync(path.join(webSource, 'mapa-pontos.js'), 'window.leonidaMapPoints = ' + JSON.stringify(mapPoints) + ';\n');
console.log(Object.fromEntries([...new Set(entries.map((row) => row[1]))]
  .map((category) => [category, entries.filter((row) => row[1] === category).length])));
