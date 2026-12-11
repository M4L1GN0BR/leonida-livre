'use strict';

const mapOrigin = 'https://fbritoferreira.github.io/gta6/';
const referenceMap = 'https://www.gtabase.com/gta-6/map/?feature=easter-eggs';
const publicMap = 'https://m4l1gn0br.github.io/leonida-livre/';
const storageKey = 'leonida-livre.encontrados.v1';
const routeStorageKey = 'leonida-livre.roteiros.v1';
const initialLimit = 36;
const byId = (id) => document.getElementById(id);
const number = new Intl.NumberFormat('pt-BR');
const normalize = (value) => value.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
const categories = {
  all: { hash: 'mapa' },
  vehicles: { hash: 'carros', icon: '◆', label: 'Veículo', title: 'Carros e veículos', placeholder: 'Nome, classe ou região' },
  eggs: { hash: 'segredos', icon: '✦', label: 'Easter egg' },
  weapons: { hash: 'armas-lendarias', icon: '✧', label: 'Arma lendária', title: 'Armas lendárias', placeholder: 'Nome da arma ou região' },
  pickups: { hash: 'armas', icon: '✧', label: 'Arma', title: 'Armas no mapa' },
  collectibles: { hash: 'colecionaveis', icon: '●', label: 'Colecionável', title: 'Colecionáveis' },
  scoop: { hash: 'scoop', icon: '▣', label: 'SCOOP', title: 'Contêineres e caixas SCOOP', placeholder: 'Item, número ou região' },
  activities: { hash: 'atividades', icon: '★', label: 'Atividade', title: 'Atividades' },
  robberies: { hash: 'assaltos', icon: '◇', label: 'Assalto', title: 'Assaltos' },
  events: { hash: 'eventos', icon: '!', label: 'Evento', title: 'Eventos aleatórios' },
  safes: { hash: 'cofres', icon: '▣', label: 'Cofre', title: 'Cofres', placeholder: 'Local, região ou senha' },
  places: { hash: 'locais', icon: '⌖', label: 'Local', title: 'Locais e serviços' },
};
const safeLabels = {
  known: 'Senha confirmada',
  reported: 'Senha relatada',
  variable: 'Senha variável',
  keyless: 'Sem teclado ou senha',
  unknown: 'Senha a confirmar',
};
const scoopLabels = {
  reported: 'Conteúdo relatado',
  variable: 'Conteúdo variável',
  unknown: 'Conteúdo a confirmar',
};
const vehicleTypeLabels = {
  cars: 'Carros, vans e picapes',
  helicopters: 'Helicópteros',
  planes: 'Aviões',
  motorcycles: 'Motos e quadriciclos',
  bicycles: 'Bicicletas',
  boats: 'Barcos e jet skis',
  heavy: 'Caminhões, ônibus e motorhomes',
  other: 'Outros veículos',
};
const vehicleClassLabels = {
  'off-road': 'Off-road',
  muscle: 'Potentes (Muscle)',
  sports: 'Esportivos',
  super: 'Superesportivos',
  coupe: 'Cupês',
  sedan: 'Sedãs',
  suv: 'SUVs',
  pickup: 'Picapes',
  van: 'Vans',
  utility: 'Utilitários',
  commercial: 'Comerciais',
  industrial: 'Industriais',
  service: 'Serviço',
  military: 'Militares',
};
const mapPoints = window.leonidaMapPoints;

const entries = window.leonidaPlaces.map(([id, category, name, area, type, kind, screenshot, details = {}]) => {
  const guide = category === 'weapons' ? createWeaponGuide(name, details) : window.leonidaEggGuides[id];
  const vehicleTypeLabel = details.vehicleTypes?.map((type) => vehicleTypeLabels[type]).join(' / ');
  const vehicleClassLabel = vehicleClassLabels[details.vehicleClass];
  return {
    id, category, name, area, type, kind, guide, screenshot, vehicleTypeLabel, vehicleClassLabel, ...details,
    typeKey: `${category}:${type}`,
    point: mapPoints[details.mapId ?? id],
    searchText: normalize([name, area, type, categories[category].label,
      category === 'eggs' ? guide.title + ' segredo' : details.weaponTip, details.weaponAlias,
      details.originalName, vehicleTypeLabel, vehicleClassLabel, details.safe?.code, safeLabels[details.safe?.status],
      details.scoop && ['scop', details.scoop.loot, details.scoop.tip, scoopLabels[details.scoop.status]].join(' '),
      details.vehicle?.availability, details.vehicle?.tip].filter(Boolean).join(' ')),
  };
});
const entriesById = new Map(entries.map((entry) => [entry.id, entry]));
const state = { category: 'all', limit: initialLimit, selected: null, pointTypes: null };
const query = byId('query');
const foundOnly = byId('found-only');
const pendingOnly = byId('pending-only');
const list = byId('list');
const results = byId('resultados');
const map = window.createLeonidaMap(byId('map-frame'), selectMapPin, showMapChoices);
const safeStatus = byId('safe-status');
const scoopStatus = byId('scoop-status');
const vehicleType = byId('vehicle-type');
const vehicleClass = byId('vehicle-class');
const pointTypesDialog = byId('point-types');
const pointTypesList = byId('point-types-list');
const pointTypesQuery = byId('point-types-query');
const pointTypesOpen = byId('point-types-open');
const typesBySection = indexPointTypes();
vehicleType.append(...Object.entries(vehicleTypeLabels).map(([type, label]) => new Option(label, type)));
updateVehicleClassOptions();
const guideDialog = byId('egg-guide');
const found = loadProgress();
const routeStore = loadRouteStore();
let activeRoute = null;

function createWeaponGuide(name, { weaponTip, weaponRoute }) {
  const route = window.leonidaEggGuides[weaponRoute];
  return {
    ...route,
    title: name,
    summary: weaponTip || 'Veja o marcador para localizar esta variante no mapa.',
  };
}

function updateVehicleClassOptions() {
  const previousClass = vehicleClass.value;
  const selectedType = vehicleType.value;
  const available = new Set();
  for (const entry of entries) {
    if (entry.vehicleClass && (!selectedType || entry.vehicleTypes.includes(selectedType))) {
      available.add(entry.vehicleClass);
    }
  }
  vehicleClass.replaceChildren(new Option('Todas as classes', ''), ...Object.entries(vehicleClassLabels)
    .filter(([key]) => available.has(key))
    .map(([key, label]) => new Option(label, key)));
  if (available.has(previousClass)) vehicleClass.value = previousClass;
}

function indexPointTypes() {
  const sections = new Map(Object.keys(categories).map((category) => [category, new Map()]));
  for (const entry of entries) {
    for (const section of new Set(['all', entry.category, entry.originalCategory])) {
      const types = sections.get(section);
      if (!types) continue;
      const count = (types.get(entry.typeKey)?.count ?? 0) + 1;
      types.set(entry.typeKey, { key: entry.typeKey, label: entry.type, group: entry.category, count });
    }
  }
  return sections;
}

function openPointTypes() {
  const groups = new Map();
  const allTypes = [...typesBySection.get(state.category).values()]
    .sort((a, b) => a.label.localeCompare(b.label, 'pt-BR'));
  for (const type of allTypes) {
    if (!groups.has(type.group)) {
      const fieldset = element('fieldset', 'point-type-group');
      const category = categories[type.group];
      fieldset.append(element('legend', '', category.title ?? category.label));
      groups.set(type.group, fieldset);
    }
    const option = element('label', 'point-type-option');
    option.dataset.search = normalize(type.label);
    const check = element('input', '');
    check.type = 'checkbox';
    check.value = type.key;
    check.checked = state.pointTypes?.has(type.key) ?? true;
    option.append(check, element('span', '', type.label), element('span', 'point-type-count', number.format(type.count)));
    groups.get(type.group).append(option);
  }
  pointTypesList.replaceChildren(...groups.values());
  pointTypesQuery.value = '';
  byId('point-types-empty').hidden = true;
  pointTypesDialog.showModal();
}

function searchPointTypes() {
  const terms = normalize(pointTypesQuery.value).trim().split(/\s+/);
  let matches = false;
  for (const group of pointTypesList.children) {
    for (const option of group.querySelectorAll('.point-type-option')) {
      option.hidden = !terms.every((term) => option.dataset.search.includes(term));
    }
    group.hidden = !group.querySelector('.point-type-option:not([hidden])');
    if (!group.hidden) matches = true;
  }
  byId('point-types-empty').hidden = matches;
}

function loadProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) ?? '[]');
    if (Array.isArray(saved)) return new Set(saved.filter((id) => entriesById.has(id)));
  } catch {
    byId('storage-note').hidden = false;
  }
  return new Set();
}

function saveProgress() {
  try {
    localStorage.setItem(storageKey, JSON.stringify([...found]));
    byId('storage-note').hidden = true;
  } catch {
    byId('storage-note').hidden = false;
  }
}

function loadRouteStore() {
  try {
    const saved = JSON.parse(localStorage.getItem(routeStorageKey) ?? 'null');
    if (saved?.records && typeof saved.records === 'object' && !Array.isArray(saved.records)) return saved;
  } catch {
    byId('route-storage-note').hidden = false;
  }
  return { activeId: null, records: {} };
}

function saveRouteStore() {
  routeStore.activeId = activeRoute?.entry.id ?? null;
  routeStore.activeCategory = activeRoute ? state.category : null;
  if (activeRoute) {
    const { entry, index, completed, autoFound } = activeRoute;
    routeStore.records[entry.id] = { index, completed: [...completed], autoFound };
  }
  try {
    localStorage.setItem(routeStorageKey, JSON.stringify(routeStore));
    byId('route-storage-note').hidden = true;
  } catch {
    byId('route-storage-note').hidden = false;
  }
}

function element(tag, className, content) {
  const node = document.createElement(tag);
  node.className = className;
  if (content) node.textContent = content;
  return node;
}

function createResult(entry) {
  const row = element('li', 'result');
  const title = entry.guide?.title ?? entry.name;
  row.classList.toggle('active', state.selected?.id === entry.id);
  const open = element('button', 'result-main');
  open.type = 'button';
  open.dataset.open = entry.id;
  open.title = entry.point || entry.referenceId ? 'Localizar ' + title + ' no mapa' : 'Abrir ficha de ' + title;
  if (state.selected?.id === entry.id) open.setAttribute('aria-current', 'true');
  const icon = element('span', `result-icon ${entry.category}`, categories[entry.category].icon);
  icon.setAttribute('aria-hidden', 'true');
  const photo = entry.weaponPhoto ?? entry.vehiclePhoto;
  if (photo) {
    const thumbnail = createPreviewImage(photo, '');
    thumbnail.addEventListener('error', () => {
      thumbnail.remove();
      icon.classList.remove('has-thumbnail');
    }, { once: true });
    icon.classList.add('has-thumbnail');
    icon.append(thumbnail);
  }
  const copy = element('span', 'result-copy');
  const safeInfo = entry.safe?.code ? safeLabels[entry.safe.status] + ' ' + entry.safe.code : safeLabels[entry.safe?.status];
  const scoopInfo = entry.scoop && (entry.scoop.loot || scoopLabels[entry.scoop.status]);
  copy.append(element('span', 'result-name', title), element('span', 'result-meta', [safeInfo ?? scoopInfo ?? entry.vehicleClassLabel ?? entry.vehicleTypeLabel ?? entry.type, entry.area].filter(Boolean).join(' · ')));
  open.append(icon, copy);
  row.append(open);

  if (entry.guide) {
    const savedRoute = routeStore.records[entry.id];
    const completedCount = savedRoute?.completed?.length ?? 0;
    const started = completedCount > 0 || savedRoute?.index > 0;
    let label = entry.guide.note ? 'Ver pista' : 'Ver ficha';
    if (entry.category === 'weapons') label = entry.weaponTip ? 'Como pegar' : 'Ver local';
    if (entry.guide.steps) {
      if (completedCount >= entry.guide.steps.length) label = 'Rever roteiro';
      else if (started) label = 'Continuar roteiro';
      else if (entry.category !== 'weapons') label = 'Como fazer';
    }
    const guide = element('button', 'result-guide', label);
    guide.type = 'button';
    guide.dataset.guide = entry.id;
    guide.setAttribute('aria-label', `${label} – ${title}`);
    if (entry.guide.steps) guide.setAttribute('aria-controls', 'route-panel');
    else guide.setAttribute('aria-haspopup', 'dialog');
    row.append(guide);
  }

  const checked = found.has(entry.id);
  const toggle = element('button', 'result-check', checked ? '✓' : '○');
  toggle.type = 'button';
  toggle.dataset.toggle = entry.id;
  toggle.setAttribute('aria-pressed', String(checked));
  toggle.setAttribute('aria-label', `Marcar ${title} como encontrado`);
  toggle.title = checked ? 'Desmarcar encontrado' : 'Marcar como encontrado';
  row.append(toggle);
  return row;
}

function render() {
  const category = categories[state.category];
  const safes = state.category === 'safes';
  const scoop = state.category === 'scoop';
  const vehicles = state.category === 'vehicles';
  byId('explore-title').textContent = category.title ?? 'Buscar no mapa';
  query.placeholder = category.placeholder ?? 'Nome ou região';
  byId('safe-filter').hidden = !safes;
  byId('scoop-filter').hidden = !scoop;
  byId('scoop-instructions').hidden = !scoop;
  byId('vehicle-filter').hidden = !vehicles;
  byId('vehicle-class-filter').hidden = !vehicles || vehicleClass.options.length === 1;
  pointTypesOpen.hidden = typesBySection.get(state.category).size < 2;
  pointTypesOpen.textContent = state.pointTypes ? `Tipos de ponto (${number.format(state.pointTypes.size)})` : 'Tipos de ponto';
  const selectedVehicleType = vehicles ? vehicleType.value : '';
  const selectedVehicleClass = vehicles ? vehicleClass.value : '';
  const terms = normalize(query.value).trim().split(/\s+/).filter(Boolean);
  const matches = entries.filter((entry) =>
    (state.category === 'all' || entry.category === state.category || entry.originalCategory === state.category) &&
    (!selectedVehicleType || entry.vehicleTypes?.includes(selectedVehicleType)) &&
    (!selectedVehicleClass || entry.vehicleClass === selectedVehicleClass) &&
    (!state.pointTypes || state.pointTypes.has(entry.typeKey)) &&
    (!safes || !safeStatus.value || entry.safe?.status === safeStatus.value) &&
    (!scoop || !scoopStatus.value || (scoopStatus.value === 'documented' ? !!entry.scoop?.loot : entry.scoop?.status === scoopStatus.value)) &&
    (!foundOnly.checked || found.has(entry.id)) && (!pendingOnly.checked || !found.has(entry.id)) &&
    terms.every((term) => entry.searchText.includes(term)));
  map.pins(activeRoute ? [] : matches, found);
  if (!activeRoute && state.selected && !matches.includes(state.selected)) {
    state.selected = null;
    navigateMap();
  }
  const focusKey = ['toggle', 'open', 'guide'].find((key) => document.activeElement?.dataset[key]);
  const focusedId = document.activeElement?.dataset[focusKey];
  list.replaceChildren(...matches.slice(0, state.limit).map(createResult));
  if (!matches.length) {
    list.append(element('li', 'empty', 'Nenhum ponto corresponde aos filtros.'));
  }
  if (focusedId) {
    const next = Array.from(list.querySelectorAll(`[data-${focusKey}]`)).find((button) => button.dataset[focusKey] === focusedId);
    (next ?? results).focus({ preventScroll: true });
  }

  byId('result-count').textContent = `${number.format(matches.length)} ${matches.length === 1 ? 'resultado' : 'resultados'}`;
  byId('progress-count').textContent = `${number.format(found.size)} ${found.size === 1 ? 'encontrado' : 'encontrados'}`;
  byId('progress').setAttribute('aria-pressed', String(foundOnly.checked));
  byId('more').hidden = state.limit >= matches.length;
  for (const button of byId('filters').querySelectorAll('button')) button.setAttribute('aria-pressed', String(button.dataset.category === state.category));
  for (const link of document.querySelectorAll('nav [data-nav]')) {
    if (link.dataset.nav === state.category) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}

function routePosition(place) {
  if (place?.id) return mapPoints[place.id];
  if (!place?.view) return undefined;
  const [, x, y] = place.view.split('/').map(Number);
  return [-y, x];
}

function navigateMap(recenter = false) {
  const entry = activeRoute?.entry ?? state.selected;
  const stepPlace = activeRoute && currentStep().places?.[activeRoute.pointIndex];
  const stepPosition = routePosition(stepPlace);
  const point = stepPosition ?? entry?.point;
  const open = byId('open-map');
  open.hidden = !!point || !entry?.referenceId;
  if (!open.hidden) open.href = guideSource(entry);

  let label = 'Selecione um ponto no mapa ou na lista.';
  if (entry) {
    label = [entry.guide?.title ?? entry.name, entry.area].filter(Boolean).join(' · ');
    if (stepPosition) label = stepPlace.title ?? stepPlace.label;
    else if (!point) label = 'Localização de referência · ' + label;
  }
  byId('selected-place').textContent = label;

  if (activeRoute) map.pins([], found);
  if (!point) {
    map.reset();
    return;
  }
  map.focus(point, stepPosition ? stepPlace.id ?? stepPlace.view : entry.id, recenter);
  if (!activeRoute) map.popup(point, createMapDetails(entry));
}

function selectMapPin(entry) {
  state.selected = entry;
  render();
  navigateMap();
}

function showMapChoices(point, group) {
  const card = element('section', 'map-detail');
  card.append(element('h3', '', 'Pontos próximos'));
  const choices = element('div', 'map-choices');
  for (const entry of group) {
    const button = element('button', 'map-detail-action', entry.guide?.title ?? entry.name);
    button.type = 'button';
    button.addEventListener('click', () => selectMapPin(entry));
    choices.append(button);
  }
  card.append(choices);
  map.popup(point, card);
}

function createMapDetails(entry) {
  const card = element('section', 'map-detail');
  card.append(
    element('p', 'map-detail-category', [entry.type, entry.vehicleClassLabel ?? entry.vehicleTypeLabel].filter(Boolean).join(' · ')),
    element('h3', '', entry.guide?.title ?? entry.name),
  );
  if (entry.area) card.append(element('p', 'map-detail-area', entry.area));
  if (entry.safe) appendSafeDetails(card, entry.safe);
  if (entry.scoop) {
    card.append(element('p', 'map-safe-status', scoopLabels[entry.scoop.status]));
    if (entry.scoop.loot) card.append(element('strong', 'map-loot', entry.scoop.loot));
    if (entry.scoop.tip) card.append(element('p', 'map-safe-tip', entry.scoop.tip));
    card.append(element('p', 'map-safe-tip', entry.scoop.crate
      ? 'Se for uma caixa de madeira, arrombe com um pé de cabra.'
      : 'Use a Cut-Off Tool, liberada em Meet the Heders no capítulo 3.'));
  }
  if (entry.vehicle) {
    card.append(element('p', 'map-safe-status', entry.vehicle.availability), element('p', 'map-safe-tip', entry.vehicle.tip));
  }
  const fieldNote = entry.scoop ?? entry.vehicle;
  if (fieldNote?.relatedId && entriesById.get(fieldNote.relatedId)?.point) {
    const related = element('a', 'map-detail-source', entry.scoop ? 'Ver ponto do veículo ou peça' : 'Ver o contêiner SCOOP');
    related.href = `#p=${fieldNote.relatedId}`;
    card.append(related);
  }
  if (!entry.guide && !entry.safe) {
    const source = element('a', 'map-detail-source', 'Consultar a fonte');
    source.href = fieldNote?.source ?? `${mapOrigin}?${new URLSearchParams({ id: entry.id })}`;
    source.target = '_blank';
    source.rel = 'noopener noreferrer';
    card.append(source);
  }
  const detailPhoto = entry.vehiclePhoto ?? entry.explorationPhoto;
  if (detailPhoto) {
    const photo = locationPhoto(detailPhoto);
    photo.classList.add('map-vehicle-photo');
    card.append(photo);
  }
  const actions = element('div', 'map-detail-actions');
  if (entry.guide) {
    const openGuide = element('button', 'map-detail-action', entry.category === 'weapons' ? 'Como pegar' : 'Ver guia');
    openGuide.type = 'button';
    openGuide.addEventListener('click', () => {
      if (entry.guide.steps) {
        map.closeExpanded(false);
        openRoute(entry);
      } else showGuide(entry);
    });
    actions.append(openGuide);
  }
  const checked = found.has(entry.id);
  const mark = element('button', 'map-detail-action', checked ? 'Encontrado ✓' : 'Marcar encontrado');
  mark.type = 'button';
  mark.setAttribute('aria-pressed', String(checked));
  mark.addEventListener('click', () => {
    toggleFound(entry.id);
    mark.textContent = found.has(entry.id) ? 'Encontrado ✓' : 'Marcar encontrado';
    mark.setAttribute('aria-pressed', String(found.has(entry.id)));
    if (foundOnly.checked && !found.has(entry.id)) {
      state.selected = null;
      navigateMap();
    }
    render();
  });
  actions.append(mark);
  const share = element('button', 'map-detail-action', 'Copiar link');
  share.type = 'button';
  const fallback = element('input', 'point-link');
  fallback.type = 'url';
  fallback.readOnly = true;
  fallback.hidden = true;
  fallback.setAttribute('aria-label', 'Link do ponto');
  share.addEventListener('click', async () => {
    const url = new URL(publicMap);
    url.hash = new URLSearchParams({ p: entry.id }).toString();
    try {
      await navigator.clipboard.writeText(url.href);
      share.textContent = 'Link copiado ✓';
    } catch {
      fallback.value = url.href;
      fallback.hidden = false;
      fallback.focus();
      fallback.select();
    }
  });
  actions.append(share);
  card.append(actions, fallback);
  return card;
}

function appendSafeDetails(card, safe) {
  card.append(element('p', 'map-safe-status', safeLabels[safe.status]));
  if (safe.code) card.append(element('strong', 'map-safe-code', safe.code));
  const fallback = safe.status === 'variable'
    ? 'Procure a combinação durante o assalto no jogo.'
    : safe.status === 'keyless' ? 'Confira a opção de abertura que o jogo mostra.'
      : safe.status === 'reported' ? 'Combinação registrada pela comunidade. Confira a pista no local se ela falhar.'
        : safe.status === 'unknown' ? 'A combinação deste ponto ainda precisa ser confirmada.' : '';
  if (safe.tip || fallback) card.append(element('p', 'map-safe-tip', safe.tip ?? fallback));
  if (safe.source) {
    const source = element('a', 'map-detail-source', 'Consultar a fonte');
    source.href = safe.source;
    source.target = '_blank';
    source.rel = 'noopener noreferrer';
    card.append(source);
  }
}

function showGuide(entry) {
  const { title, summary, steps, note, source } = entry.guide;
  byId('egg-guide-type').textContent = entry.category === 'weapons' ? 'Arma lendária' : steps ? 'Como fazer no GTA VI' : 'Easter egg';
  byId('egg-guide-title').textContent = title;
  const area = byId('egg-guide-area');
  area.textContent = entry.area;
  area.hidden = !entry.area;
  byId('egg-guide-summary').textContent = summary;

  renderWeaponPhoto(byId('egg-guide-weapon-photo'), entry);
  renderGuidePhoto(byId('egg-guide-photo'), entry, guidePhoto(entry));

  const instructions = byId('egg-guide-steps');
  instructions.replaceChildren(...(steps ?? []).map(guideStep));
  instructions.hidden = !steps;

  const hint = byId('egg-guide-note');
  hint.textContent = note ?? '';
  hint.hidden = !hint.textContent;

  const link = byId('egg-guide-source');
  const sourceLabel = entry.referenceId ? 'Ficha na GTABase' : 'Fonte no Open GTA 6 Map';
  link.textContent = source?.label ?? (source ? 'Guia do GTA6 Pocket' : sourceLabel);
  link.href = source?.url ?? (source ? new URL(source, 'https://gta6pocket.com').href : guideSource(entry));
  const mapButton = byId('egg-guide-map');
  mapButton.dataset.entry = entry.id;
  mapButton.hidden = !!activeRoute || !(entry.point || entry.referenceId);
  guideDialog.showModal();
  guideDialog.querySelector('.guide-dialog-body').scrollTop = 0;
}

function renderGuidePhoto(container, entry, photo) {
  container.replaceChildren();
  if (photo) {
    container.append(locationPhoto(photo));
  } else if (entry.referenceImage && !entry.guide.skipPhoto) {
    const imageLink = element('a', 'guide-external-photo', 'Ver foto do local na GTABase');
    imageLink.href = new URL(entry.referenceImage, referenceMap).href;
    imageLink.target = '_blank';
    imageLink.rel = 'noopener noreferrer';
    container.append(imageLink);
  }
  container.hidden = !container.childElementCount;
}

function renderWeaponPhoto(container, entry, compact = false) {
  container.replaceChildren();
  container.hidden = !entry.weaponPhoto;
  if (entry.weaponPhoto) container.append(locationPhoto(entry.weaponPhoto, compact ? 'compact-weapon' : 'weapon'));
}

function guideSource(entry) {
  return entry.referenceId ? `${referenceMap}#${entry.referenceId}` : `${mapOrigin}?${new URLSearchParams({ id: entry.mapId ?? entry.id })}`;
}

function guidePhoto(entry) {
  if (entry.guide.skipPhoto) return null;
  if (entry.guide.photo) return entry.guide.photo;
  if (entry.explorationPhoto) return entry.explorationPhoto;
  const alt = `Captura de referência do local. ${entry.guide.title}.`;
  if (entry.screenshot) return {
    src: new URL(entry.screenshot, mapOrigin).href,
    alt,
    credit: 'Open GTA 6 Map',
    source: `${mapOrigin}?${new URLSearchParams({ id: entry.mapId ?? entry.id })}`,
  };
  return null;
}

function selectPlace(entry) {
  if (entry.point || entry.referenceId) {
    state.selected = entry;
    navigateMap();
    return true;
  }
  if (entry.guide?.steps) openRoute(entry);
  else showGuide(entry);
  return false;
}

function guideStep(step, index) {
  if (typeof step === 'string') return element('li', '', step);

  const item = element('li', '', step.text);
  const places = element('div', 'egg-guide-places');
  for (const [pointIndex, place] of (step.places ?? []).entries()) {
    const button = element('button', 'route-link-button', place.label);
    button.type = 'button';
    button.addEventListener('click', () => {
      guideDialog.close();
      if (activeRoute) goToRouteStep(index, pointIndex);
    });
    places.append(button);
  }
  if (places.childElementCount) item.append(places);
  if (step.photo) item.append(locationPhoto(step.photo));
  return item;
}

function createPreviewImage(photo, alt) {
  const image = element('img', 'guide-photo-image');
  image.alt = alt;
  image.loading = 'lazy';
  image.decoding = 'async';
  image.referrerPolicy = 'no-referrer';
  image.src = photo.src;
  return image;
}

function photoCredit(photo) {
  const source = element('a', '', photo.credit);
  source.href = photo.source;
  source.target = '_blank';
  source.rel = 'noopener noreferrer';
  return source;
}

function locationPhoto(photo, variant = 'location') {
  const weapon = variant !== 'location';
  const figure = element('figure', weapon ? 'guide-photo guide-photo-weapon' : 'guide-photo');
  if (variant === 'compact-weapon') figure.classList.add('guide-photo-compact');
  const button = element('button', 'guide-photo-open');
  button.type = 'button';
  button.setAttribute('aria-label', `Ampliar imagem. ${photo.alt}`);
  button.setAttribute('aria-haspopup', 'dialog');

  const image = createPreviewImage(photo, photo.alt);
  button.append(image, element('span', 'guide-photo-zoom', weapon ? 'Ver arma' : 'Ampliar foto'));

  const captionLabel = weapon ? 'Imagem da arma' : photo.label;
  const caption = element('figcaption', 'guide-photo-caption', (captionLabel ? captionLabel + ' · ' : '') + '© Rockstar Games · ');
  caption.append(photoCredit(photo));

  const missing = element('p', 'guide-photo-error', weapon ? 'Imagem da arma indisponível.' : 'Foto indisponível. Você pode conferir o local pela fonte.');
  missing.hidden = true;
  image.addEventListener('error', () => {
    button.hidden = true;
    missing.hidden = false;
  });
  figure.append(button, missing, caption);

  button.addEventListener('click', () => {
    const fullSize = byId('location-photo-full');
    fullSize.alt = photo.alt;
    fullSize.referrerPolicy = 'no-referrer';
    fullSize.src = image.currentSrc || image.src;
    byId('location-photo-caption').textContent = photo.alt;
    byId('location-photo-credit').replaceChildren('© Rockstar Games · ', photoCredit(photo));
    byId('location-photo').showModal();
  });
  return figure;
}

function currentStep() {
  const step = activeRoute.entry.guide.steps[activeRoute.index];
  return typeof step === 'string' ? { text: step } : step;
}

function openRoute(entry, focus = true) {
  const saved = routeStore.records[entry.id];
  const total = entry.guide.steps.length;
  const withinRoute = (index) => Number.isInteger(index) && index >= 0 && index < total;
  const completed = new Set(Array.isArray(saved?.completed) ? saved.completed.filter(withinRoute) : []);
  const pending = entry.guide.steps.findIndex((_, index) => !completed.has(index));
  activeRoute = {
    entry, completed, pointIndex: 0,
    index: withinRoute(saved?.index) ? saved.index : Math.max(pending, 0),
    autoFound: saved?.autoFound === true && found.has(entry.id),
  };
  const explorer = byId('explorar');
  explorer.classList.add('following-route');
  explorer.setAttribute('aria-labelledby', 'route-title');
  byId('catalog-panel').hidden = true;
  byId('route-panel').hidden = false;
  renderWeaponPhoto(byId('route-weapon-photo'), entry, true);
  renderRoute();
  saveRouteStore();
  if (focus) {
    explorer.scrollIntoView({ block: 'start' });
    byId('route-title').focus({ preventScroll: true });
  }
}

function closeRoute(focus = false) {
  if (!activeRoute) return;
  const { id } = activeRoute.entry;
  activeRoute = null;
  saveRouteStore();
  const explorer = byId('explorar');
  explorer.classList.remove('following-route');
  explorer.setAttribute('aria-labelledby', 'explore-title');
  byId('catalog-panel').hidden = false;
  byId('route-panel').hidden = true;
  navigateMap();
  render();
  if (focus) (list.querySelector(`[data-guide="${id}"]`) ?? query).focus({ preventScroll: true });
}

function renderRoute() {
  const { entry, index, completed, pointIndex } = activeRoute;
  const step = currentStep();
  const total = entry.guide.steps.length;
  const done = completed.has(index);
  byId('route-title').textContent = entry.guide.title;
  byId('route-area').textContent = entry.area;
  const meter = byId('route-meter');
  meter.max = total;
  meter.value = completed.size;
  byId('route-progress').textContent = completed.size === total ? 'Roteiro concluído' : `${completed.size} de ${total} feitas`;
  byId('route-position').textContent = `Etapa ${index + 1} de ${total}${done ? ' · encontrada' : ''}`;
  byId('route-step-title').textContent = step.title ?? '';
  byId('route-step-title').hidden = !step.title;
  byId('route-step-text').textContent = step.text;
  const places = byId('route-places');
  places.replaceChildren();
  for (const [placeIndex, place] of (step.places ?? []).entries()) {
    const button = element('button', 'route-place', place.title ?? place.label);
    button.type = 'button';
    button.dataset.routePlace = placeIndex;
    button.setAttribute('aria-pressed', String(placeIndex === pointIndex));
    places.append(button);
  }
  places.hidden = !places.childElementCount;
  const photo = byId('route-photo');
  renderGuidePhoto(photo, entry, step.photo ?? guidePhoto(entry));
  if (!step.photo && !photo.hidden) photo.prepend(element('p', 'route-area', 'Foto de referência do roteiro'));
  byId('route-prev').disabled = index === 0;
  byId('route-next').disabled = index === total - 1;
  byId('route-found').textContent = done ? 'Desmarcar' : 'Achei';
  byId('route-body').scrollTop = 0;
  navigateMap();
}

function goToRouteStep(index, pointIndex = 0) {
  activeRoute.index = index;
  activeRoute.pointIndex = pointIndex;
  saveRouteStore();
  renderRoute();
}

function toggleRouteStep() {
  const { entry, index, completed } = activeRoute;
  const steps = entry.guide.steps;
  if (completed.delete(index)) {
    if (activeRoute.autoFound) {
      activeRoute.autoFound = false;
      found.delete(entry.id);
      saveProgress();
    }
  } else {
    completed.add(index);
    if (completed.size === steps.length && !found.has(entry.id)) {
      activeRoute.autoFound = true;
      found.add(entry.id);
      saveProgress();
    }
    const after = steps.findIndex((_, i) => i > index && !completed.has(i));
    const next = after === -1 ? steps.findIndex((_, i) => !completed.has(i)) : after;
    if (next !== -1) {
      activeRoute.index = next;
      activeRoute.pointIndex = 0;
    }
  }
  saveRouteStore();
  renderRoute();
  render();
}

function resetResults() {
  state.limit = initialLimit;
  results.scrollTop = 0;
  render();
}

function toggleFound(id) {
  if (!found.delete(id)) found.add(id);
  if (routeStore.records[id]?.autoFound) {
    routeStore.records[id].autoFound = false;
    saveRouteStore();
  }
  saveProgress();
}

function changeCategory(category) {
  closeRoute();
  if (category !== state.category) {
    state.category = category;
    state.selected = null;
    state.pointTypes = null;
    navigateMap();
  }
  resetResults();
}

function syncHash() {
  const hash = location.hash.slice(1);
  if (hash.startsWith('p=')) {
    const entry = entriesById.get(new URLSearchParams(hash).get('p'));
    if (!entry?.point) return false;
    query.value = '';
    foundOnly.checked = false;
    pendingOnly.checked = false;
    vehicleType.value = '';
    updateVehicleClassOptions();
    vehicleClass.value = '';
    safeStatus.value = '';
    scoopStatus.value = '';
    state.pointTypes = null;
    changeCategory(entry.category);
    selectMapPin(entry);
    byId('mapa').scrollIntoView({ block: 'start' });
    return true;
  }
  const category = Object.keys(categories).find((key) => categories[key].hash === hash);
  if (category) changeCategory(category);
  return false;
}

byId('filters').addEventListener('click', (event) => {
  const button = event.target.closest('[data-category]');
  if (button) {
    const category = button.dataset.category;
    history.replaceState(null, '', `#${categories[category].hash}`);
    changeCategory(category);
  }
});
for (const link of document.querySelectorAll('nav [data-nav]')) {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    const category = link.dataset.nav;
    if ((category === 'weapons' || category === 'safes') && state.category !== category) {
      query.value = '';
      foundOnly.checked = false;
      pendingOnly.checked = false;
    }
    history.pushState(null, '', `#${categories[category].hash}`);
    changeCategory(category);
    byId('explorar').scrollIntoView();
  });
}
window.addEventListener('hashchange', syncHash);
query.addEventListener('input', resetResults);
safeStatus.addEventListener('change', resetResults);
scoopStatus.addEventListener('change', resetResults);
vehicleType.addEventListener('change', () => {
  updateVehicleClassOptions();
  resetResults();
});
vehicleClass.addEventListener('change', resetResults);
pointTypesOpen.addEventListener('click', openPointTypes);
pointTypesQuery.addEventListener('input', searchPointTypes);
byId('point-types-form').addEventListener('submit', (event) => {
  if (event.submitter?.value !== 'apply') return;
  const checked = [...pointTypesList.querySelectorAll('input:checked')].map((box) => box.value);
  state.pointTypes = checked.length === typesBySection.get(state.category).size ? null : new Set(checked);
  resetResults();
});
for (const [id, checked] of [['point-types-all', true], ['point-types-none', false]]) {
  byId(id).addEventListener('click', () => {
    for (const box of pointTypesList.querySelectorAll('input')) box.checked = checked;
  });
}
foundOnly.addEventListener('change', () => {
  if (foundOnly.checked) pendingOnly.checked = false;
  resetResults();
});
pendingOnly.addEventListener('change', () => {
  if (pendingOnly.checked) foundOnly.checked = false;
  resetResults();
});
byId('map-night').addEventListener('click', (event) => {
  const button = event.currentTarget;
  const night = byId('map-frame').classList.toggle('map-night');
  button.setAttribute('aria-pressed', String(night));
});
byId('progress').addEventListener('click', () => {
  closeRoute();
  foundOnly.checked = !foundOnly.checked;
  if (foundOnly.checked) {
    query.value = '';
    pendingOnly.checked = false;
    history.replaceState(null, '', '#mapa');
    changeCategory('all');
  } else {
    resetResults();
  }
  byId('explorar').scrollIntoView({ block: 'nearest' });
});
byId('more').addEventListener('click', () => {
  const previousLimit = state.limit;
  state.limit += initialLimit;
  render();
  list.children[previousLimit]?.querySelector('button')?.focus({ preventScroll: true });
});
list.addEventListener('click', (event) => {
  const button = event.target.closest('button');
  if (!button) return;
  if (button.dataset.guide) {
    const entry = entriesById.get(button.dataset.guide);
    if (entry.guide.steps) openRoute(entry);
    else showGuide(entry);
    return;
  }
  if (button.dataset.open) {
    if (!selectPlace(entriesById.get(button.dataset.open))) return;
  } else if (button.dataset.toggle) {
    toggleFound(button.dataset.toggle);
  }
  render();
});
byId('route-back').addEventListener('click', () => closeRoute(true));
byId('route-prev').addEventListener('click', () => goToRouteStep(activeRoute.index - 1));
byId('route-next').addEventListener('click', () => goToRouteStep(activeRoute.index + 1));
byId('route-found').addEventListener('click', toggleRouteStep);
byId('route-full-guide').addEventListener('click', () => showGuide(activeRoute.entry));
byId('route-places').addEventListener('click', (event) => {
  const point = event.target.closest('[data-route-place]');
  if (!point) return;
  activeRoute.pointIndex = Number(point.dataset.routePlace);
  for (const button of event.currentTarget.querySelectorAll('button')) button.setAttribute('aria-pressed', String(button === point));
  navigateMap(true);
  if (window.matchMedia('(max-width: 760px)').matches) byId('mapa').scrollIntoView({ block: 'start' });
});
byId('egg-guide-map').addEventListener('click', (event) => {
  const entry = entriesById.get(event.currentTarget.dataset.entry);
  guideDialog.close();
  selectPlace(entry);
  render();
  byId('mapa').scrollIntoView({ block: 'nearest' });
  byId('map-frame').focus({ preventScroll: true });
});
byId('reset-map').addEventListener('click', () => {
  if (activeRoute) {
    map.reset();
    byId('selected-place').textContent = 'Visão geral de Leonida.';
    return;
  }
  state.selected = null;
  navigateMap();
  render();
});

const openedSharedPoint = syncHash();
const resumeEntry = entriesById.get(routeStore.activeId);
if (resumeEntry?.guide?.steps && !location.hash && Object.hasOwn(categories, routeStore.activeCategory)) {
  state.category = routeStore.activeCategory;
}
navigateMap();
render();
if (resumeEntry?.guide?.steps && !openedSharedPoint) openRoute(resumeEntry);
