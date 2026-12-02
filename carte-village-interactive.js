(() => {
  'use strict';

  // Zones de clic alignées sur les 25 numéros imprimés sur l’affiche.
  const points = [
    [1,47.8,42.9],[2,41.3,39.3],[3,43.6,38.8],[4,39.2,37.5],[5,51.9,32.2],
    [6,56.7,38.5],[7,54.7,38.5],[8,51.8,50.0],[9,46.0,50.1],[10,43.0,48.4],
    [11,36.7,43.0],[12,32.1,40.9],[13,40.2,52.3],[14,44.6,59.1],[15,47.9,63.0],
    [16,48.7,67.4],[17,48.7,75.0],[18,46.7,78.8],[19,53.1,59.7],[20,59.7,19.2],
    [21,62.3,16.8],[22,69.6,36.4],[23,69.8,40.7],[24,69.7,44.2],[25,70.2,48.1]
  ];

  const style = document.createElement('style');
  style.textContent = `#map.village-map-25{position:relative;max-width:none;width:100%;margin:0 auto}#map.village-map-25>#mapImage{display:block;width:100%;height:auto;border-radius:8px}#map.village-map-25 .pin25{position:absolute;z-index:5;transform:translate(-50%,-50%);width:3.4%;aspect-ratio:1;padding:0;margin:0;min-width:0;min-height:0;border:0!important;border-radius:50%;background:transparent!important;box-shadow:none!important;color:transparent!important;font-size:0;cursor:pointer;touch-action:manipulation}#map.village-map-25 .pin25:hover{background:transparent!important;box-shadow:none!important}#map.village-map-25 .pin25:focus-visible{outline:3px solid #135bd8;outline-offset:2px}#map.village-map-25 .pin25[aria-current="true"]{z-index:20;transform:translate(-50%,-50%) scale(1.18);background:rgba(255,255,255,.48)!important;border:3px solid #fff!important;outline:3px solid #98362b;outline-offset:1px;box-shadow:0 0 0 6px rgba(152,54,43,.46),0 2px 8px #0008!important}`;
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
    map.classList.add('village-map-25');
    image.src = window.villageMap25 || 'carte-25-reperes.jpg';
    image.alt = 'Carte patrimoniale de Marquixanes avec les 25 repères numérotés';
    map.querySelectorAll('.pin').forEach(button => button.remove());
    map.querySelectorAll('.pin25').forEach(button => button.remove());
    const selectedMatch = location.hash.match(/^#village\/repere-(\d+)$/);
    const selectedNumber = selectedMatch ? Number(selectedMatch[1]) : NaN;
    points.forEach(([number,x,y]) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'pin25';
      button.style.left = x + '%';
      button.style.top = y + '%';
      button.setAttribute('aria-label', 'Ouvrir la fiche du repère ' + number);
      button.setAttribute('aria-current', String(number === selectedNumber));
      button.addEventListener('click', () => { location.hash = '#village/repere-' + number; });
      map.append(button);
    });
  }

  document.addEventListener('DOMContentLoaded', showVillageMap, {once:true});
  window.addEventListener('hashchange', () => window.setTimeout(showVillageMap, 0));
})();
