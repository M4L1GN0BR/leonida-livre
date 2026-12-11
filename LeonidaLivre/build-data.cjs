const fs = require('node:fs');
const path = require('node:path');

const webSource = path.resolve(__dirname, '..', 'docs');
const input = process.argv[2] ?? path.resolve(__dirname, '..', 'data', 'open-gta6-locations.json');
const baseLocations = JSON.parse(fs.readFileSync(input, 'utf8'));
const explorationPoints = require('../data/pontos-de-exploracao.json');
const existingIds = new Set(baseLocations.map(({ id }) => id));
const locations = [...baseLocations, ...explorationPoints.filter(({ id }) => !existingIds.has(id))];
const references = require('./easter-eggs-mapa.json');
const legendaryWeapons = require('./armas-lendarias.json');
const weaponImages = require('./armas-imagens.json');
const vehicleImages = require('./veiculos-imagens.json');
const getVehicleTypes = require('./vehicle-types.cjs');
const vehicleClassGroups = require('./classes-veiculos.json');
const { categoryFor, labelFor, expandedName, regions } = require('./map-point-taxonomy.cjs');
const { sources: safeSources, cofres: safeDetails } = require('./cofres.json');
const { scoopNotes, carNotes } = require('./exploracao.cjs');
const gtabaseOrigin = 'https://www.gtabase.com';
const openMap = 'https://fbritoferreira.github.io/gta6/';
global.window = {};
require(path.join(webSource, 'guias.js'));
require(path.join(webSource, 'guias-adicionais.js'));
require(path.join(webSource, 'guias-descobertas.js'));
const guides = window.leonidaEggGuides;
for (const [id, guide] of Object.entries(guides)) {
  if (!guide.summary?.trim() || !guide.steps?.length) throw new Error(`Ficha incompleta para ${id}.`);
}
const locationsById = new Map(locations.map((location) => [location.id, location]));
const explorationById = new Map(explorationPoints.map((point) => [point.id, point]));
const priority = new Map([
  ['standout-vehicle-001', 0], ['easter-egg-003', 1], ['standout-vehicle-002', 2],
  ['safe-042', 3], ['standout-vehicle-003', 4], ['vehicle-spawn-001', 5],
  ['scoop-container-103', 6], ['scoop-container-336', 7], ['scoop-container-020', 8],
  ['easter-egg-164', 9], ['easter-egg-casa-rosa', 10],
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
  const originalCategory = categoryFor(location);
  const explorationPhoto = pin && updatePhoto(pin.id, guide.title);
  entry.push(validScreenshot(screenshot), {
    ...(reference ? { referenceId, referenceImage: reference.image } : {}),
    ...(pin ? { mapId: pin.id, mapKind: pin.kind } : {}),
    ...(originalCategory ? { originalCategory } : {}),
    ...(explorationPhoto ? { explorationPhoto } : {}),
  });
}

function validScreenshot(screenshot) {
  return /^screenshots\/[\w-]+\.(webp|jpe?g|png)$/i.test(screenshot ?? '') ? screenshot : '';
}

function sourceFor(id) {
  return openMap + '?id=' + encodeURIComponent(id);
}

function updatePhoto(id, name) {
  const shot = explorationById.get(id)?.screenshot;
  const file = 'images/exploracao/' + id + '.webp';
  if (!shot || !fs.existsSync(path.join(webSource, file))) return undefined;
  return {
    src: file,
    source: sourceFor(explorationById.get(id).sourceId ?? id),
    credit: 'Open GTA 6 Map',
    alt: 'Captura de referência no GTA VI. ' + name + '.',
    label: 'Captura do ponto no jogo',
  };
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
  const category = guide ? 'eggs' : weapon ? 'weapons' : categoryFor(location);
  if (!category || !id || !name || seen.has(id)) continue;
  seen.add(id);
  const label = category === 'eggs' ? 'Easter egg'
    : category === 'weapons' ? 'Arma lendária' : labelFor(location);
  const title = category === 'eggs' ? name.replace(/^Easter Egg:\s*/i, '')
    : category === 'vehicles' ? name : expandedName(name);
  const pointArea = preciseAreas[id] ?? (explorationById.get(id)?.area || area || references[id]?.area || regions[location.region] || '');
  const entry = [id, category, title, pointArea, label, kind];
  if (guide) addGuideDetails(entry, guide, location);
  if (category === 'vehicles') {
    const details = { vehicleTypes: getVehicleTypes(name) };
    const [availability, tip, annotatedClass, relatedId, source] = carNotes[id] ?? [];
    const vehicleClass = vehicleClasses.get(name) || annotatedClass;
    if (vehicleClass) details.vehicleClass = vehicleClass;
    if (tip) details.vehicle = { availability, tip, relatedId, source: source ?? sourceFor(id) };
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
    details.vehiclePhoto ??= updatePhoto(id, name);
    entry.push('', details);
  }
  if (category === 'scoop') {
    const point = explorationById.get(id) ?? location;
    const [loot, tip, relatedId, variable] = scoopNotes[id.slice('scoop-container-'.length)] ?? [];
    const crate = point.crate ?? label === 'Caixa SCOOP';
    const status = variable ? 'variable' : loot ? 'reported' : 'unknown';
    entry[4] = crate ? 'Caixa SCOOP' : 'Contêiner SCOOP';
    entry[2] = entry[4] + ' ' + id.slice('scoop-container-'.length);
    if (id === 'scoop-container-black-widow') entry[2] = 'Contêiner SCOOP do Black Widow';
    entry.push('', {
      originalCategory: 'collectibles',
      explorationPhoto: updatePhoto(id, entry[2]),
      scoop: { loot, tip, relatedId, status, crate, source: point.source ?? sourceFor(id) },
    });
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
  if (title !== name && !entry[7]?.originalName) {
    entry[6] ??= '';
    entry[7] = { ...entry[7], originalName: name };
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
