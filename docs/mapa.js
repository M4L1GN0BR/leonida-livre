'use strict';

window.createLeonidaMap = function createLeonidaMap(container, onSelect, onOverlap) {
  const { posterBounds, posterClip, detailTiles, landBounds } = window.leonidaMapConfig;
  const world = L.latLngBounds(posterBounds);
  const land = L.latLngBounds(landBounds);
  const [top, right, bottom, left] = posterClip;
  const width = world.getEast() - world.getWest();
  const height = world.getNorth() - world.getSouth();
  const detailBounds = L.latLngBounds(
    [world.getSouth() + height * bottom, world.getWest() + width * left],
    [world.getNorth() - height * top, world.getEast() - width * right],
  );
  const view = L.map(container, {
    crs: L.CRS.Simple,
    minZoom: -1,
    maxZoom: detailTiles.maxZoom,
    maxBounds: world.pad(.14),
    maxBoundsViscosity: .8,
    zoomSnap: .25,
    zoomDelta: 1,
    zoomControl: false,
    attributionControl: false,
    fadeAnimation: false,
  });
  const poster = L.imageOverlay('images/mapa/rockstar-leonida.jpg', world, {
    alt: 'Mapa de Leonida publicado pela Rockstar Games',
    className: 'map-poster',
    pane: 'tilePane',
  });
  poster.on('add', () => {
    poster.getElement().style.clipPath = `inset(${posterClip.map((edge) => `${edge * 100}%`).join(' ')})`;
  }).addTo(view);
  L.tileLayer('images/mapa/detalhe/{z}/{x}/{y}.webp', {
    tileSize: detailTiles.size,
    minZoom: detailTiles.minZoom - .5, // Leaflet rounds fractional zooms to the nearest tile level.
    maxZoom: detailTiles.maxZoom,
    bounds: detailBounds,
    noWrap: true,
    keepBuffer: 1,
  }).addTo(view);
  const pins = L.layerGroup().addTo(view);
  const focusPin = L.circleMarker([0, 0], { color: '#fff3fc', weight: 3, fillColor: '#85245f', fillOpacity: .28, radius: 13, interactive: false });
  let rows = [];
  let complete = new Set();
  let focusedKey = null;

  L.control.zoom({ zoomInTitle: 'Aproximar', zoomOutTitle: 'Afastar' }).addTo(view);
  const reset = () => {
    focusedKey = null;
    focusPin.remove();
    view.closePopup();
    view.fitBounds(land, { padding: [15, 15], animate: false });
  };
  reset();

  function paint() {
    const visible = view.getBounds().pad(.08);
    const zoom = view.getZoom();
    const cellSize = zoom < 1 ? 54 : zoom < 2 ? 39 : 17;
    const groups = new Map();
    for (const entry of rows) {
      if (!entry.point || !visible.contains(entry.point)) continue;
      const projected = view.project(entry.point, zoom);
      const key = Math.floor(projected.x / cellSize) + ' ' + Math.floor(projected.y / cellSize);
      const group = groups.get(key) ?? [];
      group.push(entry);
      groups.set(key, group);
    }

    pins.clearLayers();
    for (const group of groups.values()) {
      const entry = group[0];
      const multiple = group.length > 1;
      const icon = document.createElement('span');
      if (multiple) icon.textContent = String(group.length);
      else if (complete.has(entry.id)) icon.textContent = '✓';
      const title = multiple ? group.length + ' pontos próximos' : entry.guide?.title ?? entry.name;
      const size = multiple ? (zoom < 1 ? 23 : 28) : zoom < 2 ? 12 : 17;
      const anchor = multiple ? L.latLngBounds(group.map((row) => row.point)).getCenter() : entry.point;
      const marker = L.marker(anchor, {
        title,
        alt: title,
        riseOnHover: true,
        icon: L.divIcon({
          html: icon,
          className: multiple ? 'map-pin map-cluster' : 'map-pin map-pin-' + entry.category,
          iconSize: [size, size],
        }),
      });
      marker.on('add', () => marker.getElement().setAttribute('aria-label', title));
      marker.on('click', () => {
        if (!multiple) onSelect(entry);
        else if (zoom < view.getMaxZoom() && group.some((row) => row.point[0] !== entry.point[0] || row.point[1] !== entry.point[1])) {
          view.setView(anchor, Math.min(zoom + 1.5, view.getMaxZoom()));
        } else onOverlap(anchor, group);
      });
      pins.addLayer(marker);
    }
    if (view.hasLayer(focusPin)) focusPin.bringToFront();
  }

  view.on('moveend', paint);
  new ResizeObserver(() => view.invalidateSize()).observe(container);
  const panel = container.closest('.map-panel');
  const expandedMap = document.getElementById('expanded-map');
  const fullscreenButton = document.getElementById('map-fullscreen');
  const originalPosition = document.createComment('map position');
  panel.before(originalPosition);
  let ownsFullscreen = false;

  function closeExpanded(restoreFocus = true) {
    if (!expandedMap.contains(panel)) return;
    if (expandedMap.open) expandedMap.close();
    originalPosition.after(panel);
    fullscreenButton.textContent = 'Tela cheia';
    fullscreenButton.setAttribute('aria-expanded', 'false');
    const exitFullscreen = ownsFullscreen && document.fullscreenElement === document.documentElement;
    ownsFullscreen = false;
    if (exitFullscreen) document.exitFullscreen().catch(() => {});
    if (restoreFocus) fullscreenButton.focus({ preventScroll: true });
  }

  fullscreenButton.addEventListener('click', async () => {
    if (expandedMap.open) {
      closeExpanded();
      return;
    }
    expandedMap.append(panel);
    fullscreenButton.textContent = 'Sair da tela cheia';
    fullscreenButton.setAttribute('aria-expanded', 'true');
    expandedMap.showModal();
    fullscreenButton.focus({ preventScroll: true });
    if (window.chrome?.webview || !document.fullscreenEnabled || document.fullscreenElement) return;
    try {
      await document.documentElement.requestFullscreen();
      if (expandedMap.open) ownsFullscreen = true;
      else if (document.fullscreenElement) await document.exitFullscreen();
    } catch {
      // The dialog already fills the viewport when the browser declines fullscreen.
    }
  });
  expandedMap.addEventListener('close', () => {
    if (!expandedMap.open) closeExpanded();
  });
  document.addEventListener('fullscreenchange', () => {
    if (ownsFullscreen && !document.fullscreenElement) closeExpanded();
  });

  return {
    pins(entries, found) {
      rows = entries;
      complete = found;
      paint();
    },
    focus(point, key, recenter = false) {
      view.closePopup();
      focusPin.setLatLng(point).addTo(view);
      if (focusedKey !== key || recenter) view.setView(point, Math.max(2.75, view.getZoom()), { animate: false });
      focusedKey = key;
    },
    popup(point, content) {
      const popup = L.popup({ closeButton: false, autoPanPadding: [16, 18], maxWidth: 320 }).setLatLng(point);
      const close = document.createElement('button');
      close.type = 'button';
      close.className = 'map-detail-close';
      close.setAttribute('aria-label', 'Fechar detalhes do ponto');
      close.textContent = '×';
      close.addEventListener('click', () => view.closePopup(popup));
      content.prepend(close);
      popup.setContent(content).openOn(view);
    },
    reset,
    closeExpanded,
  };
};
