(() => {
  const points = [
    [1,50.9,47.7],[2,46.0,45.7],[3,49.7,46.1],[4,42.8,44.2],[5,61.7,42.0],
    [6,64.8,46.1],[7,65.9,45.4],[8,61.9,49.9],[9,52.9,52.9],[10,48.6,51.8],
    [11,39.5,48.7],[12,33.0,46.8],[13,44.7,54.1],[14,51.0,57.9],[15,54.0,60.0],
    [16,57.3,62.0],[17,57.7,66.7],[18,54.9,69.1],[19,62.8,58.0],[20,71.8,27.2],
    [21,91.3,43.5],[22,91.4,49.3],[23,91.4,55.9],[24,91.4,62.5],[25,71.8,19.9]
  ];
  const style = document.createElement('style');
  style.textContent = `#map.village-map-25{max-width:none;width:100%;margin:0 auto}#map.village-map-25>img{display:block;width:100%;height:auto;border-radius:8px}#map.village-map-25 .pin25{z-index:5;width:clamp(22px,3.5vw,32px);height:clamp(22px,3.5vw,32px);font-size:clamp(10px,1.6vw,14px);font-weight:800;color:#fff;border:2px solid #fff;box-shadow:0 1px 5px #0009}#map.village-map-25 .pin25.red{background:#d92727;color:#fff;border-color:#fff}#map.village-map-25 .pin25.blue{background:#1649db;color:#fff;border-color:#fff}#map.village-map-25 .pin25[aria-current=true]{background:#d92727;outline:2px solid #fff;z-index:6}@media(max-width:740px){#map.village-map-25 .pin25{width:23px;height:23px;font-size:10px}}`;
  document.head.append(style);
  function showVillageMap() {
    const map = document.getElementById('map');
    if (!map) return;
    if (!location.hash.startsWith('#village')) {
      map.classList.remove('village-map-25');
      return;
    }
    const agriculture = document.getElementById('agriculture');
    if (agriculture) {
      agriculture.hidden = true;
      agriculture.style.display = 'none';
    }
    map.classList.add('village-map-25');
    map.replaceChildren();
    const image = document.createElement('img');
    image.src = 'carte-25-rep%C3%A8res.jpg';
    image.alt = 'Carte patrimoniale de Marquixanes avec 25 repères numérotés';
    map.append(image);
    const selectedNumber = location.hash.startsWith('#village/repere-') ? Number(location.hash.split('repere-')[1]) : 0;
    points.forEach(([number,x,y]) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'pin pin25 ' + (number <= 10 ? 'red' : 'blue');
      button.textContent = String(number);
      button.style.left = x + '%';
      button.style.top = y + '%';
      button.setAttribute('aria-label', 'Ouvrir la fiche du repère ' + number);
      button.setAttribute('aria-current', String(selectedNumber === number));
      button.addEventListener('click', () => { location.hash = '#village/repere-' + number; });
      map.append(button);
    });
  }
  document.addEventListener('DOMContentLoaded', showVillageMap, {once:true});
  window.addEventListener('hashchange', () => window.setTimeout(showVillageMap, 0));
})();
