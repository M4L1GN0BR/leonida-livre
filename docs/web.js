'use strict';

(() => {
  const mapPanel = document.getElementById('mapa');
  const narrowScreen = window.matchMedia('(max-width: 760px)');
  const viewMap = () => mapPanel.scrollIntoView({ block: 'start' });
  document.getElementById('list').addEventListener('click', (event) => {
    if (narrowScreen.matches && event.target.closest('[data-open]') && document.getElementById('route-panel').hidden) viewMap();
  });
  document.getElementById('web-route-map').addEventListener('click', viewMap);
  document.getElementById('web-map-back').addEventListener('click', () => {
    document.getElementById('explorar').scrollIntoView({ block: 'start' });
  });
})();
