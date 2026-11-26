(() => {
  'use strict';

  // Zones de clic alignées sur les 25 numéros imprimés sur l’affiche.
  const points = [
    [1,52.0,39.6],[2,45.7,35.9],[3,49.9,35.9],[4,42.8,34.4],[5,61.7,31.4],
    [6,68.5,35.6],[7,65.9,35.6],[8,61.6,43.1],[9,53.0,43.4],[10,48.7,42.3],
    [11,39.8,38.7],[12,32.7,36.8],[13,45.0,45.1],[14,50.9,48.4],[15,53.9,50.3],
    [16,57.3,52.0],[17,57.7,56.4],[18,54.7,58.7],[19,62.9,48.4],[20,72.1,22.4],
    [21,91.3,34.2],[22,91.3,39.4],[23,91.3,45.4],[24,91.3,51.6],[25,71.9,19.4]
  ];

  const style = document.createElement('style');
  style.textContent = `#map.village-map-25{position:relative;max-width:none;width:100%;margin:0 auto}#map.village-map-25>#mapImage{display:block;width:100%;height:auto;border-radius:8px}#map.village-map-25 .pin25{position:absolute;z-index:5;transform:translate(-50%,-50%);width:5.8%;aspect-ratio:1;padding:0;margin:0;min-width:0;min-height:0;border:0!important;border-radius:50%;background:transparent!important;box-shadow:none!important;color:transparent!important;font-size:0;cursor:pointer;touch-action:manipulation}#map.village-map-25 .pin25:hover{background:transparent!important;box-shadow:none!important}#map.village-map-25 .pin25:focus-visible{outline:3px solid #135bd8;outline-offset:2px}`;
  document.head.append(style);

  function showVillageMap() {
    const map = document.getElementById('map');
    if (!map) return;
    const image = document.getElementById('mapImage');
    if (!location.hash.startsWith('#village')) {
      map.classList.remove('village-map-25');
      map.querySelectorAll('.pin25').forEach(button => button.remove());
      return;
    }
    if (!image) return;
    const agriculture = document.getElementById('agriculture');
    if (agriculture) { agriculture.hidden = true; agriculture.style.display = 'none'; }
    map.classList.add('village-map-25');
    image.src = 'carte-25-reperes.jpg';
    image.alt = 'Carte patrimoniale de Marquixanes avec les 25 repères numérotés';
    map.querySelectorAll('.pin').forEach(button => button.remove());
    map.querySelectorAll('.pin25').forEach(button => button.remove());
    points.forEach(([number,x,y]) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'pin25';
      button.style.left = x + '%';
      button.style.top = y + '%';
      button.setAttribute('aria-label', 'Ouvrir la fiche du repère ' + number);
      button.addEventListener('click', () => { location.hash = '#village/repere-' + number; });
      map.append(button);
    });
  }

  document.addEventListener('DOMContentLoaded', showVillageMap, {once:true});
  window.addEventListener('hashchange', () => window.setTimeout(showVillageMap, 0));
})();
