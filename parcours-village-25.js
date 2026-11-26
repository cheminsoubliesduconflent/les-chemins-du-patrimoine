(() => {
  const village = globalThis.patrimoineProjects?.village;
  if (!village || !Array.isArray(village.points)) return;
  village.points = village.points.filter(point => point.number !== 25);
  village.points.push({
    number: 25,
    x: 50,
    y: 50,
    title: "Le moulin de Mathilde · 1628–1940",
    offMap: true,
    extra: [],
    image: "https://primary.jwwb.nl/public/m/g/d/temp-rqyuqnceuawbwgplyoju/repere-25-vil-high.jpg",
    text: "",
    source: "Inventaire général Occitanie ; Revue Ille et d’ailleurs, juillet 1989.",
    transcript: "Autorisé en 1628 par l’abbaye Saint-Martin-du-Canigou, le moulin de Mathilde était alimenté par un canal et une galerie d’environ 100 mètres creusée dans le rocher, appelée « la Mine ». En 1763, ses fermiers Pierre Vestit, Jean Fabre, Jacques Acezat et Emmanuel Fons devaient 171 livres et 8 sous. Le moulin fut vendu aux enchères le 18 mai 1779 ; sa meule provenait de Reglella. Le canal fut en partie emporté par la crue de 1940. Le moulin est une propriété privée : la découverte se fait depuis la rue des Escaleres et la rue du Moulin, sans pénétrer sur la propriété.",
    transcriptEn: "",
    transcriptCa: "",
    audio: "",
    audioEn: "",
    audioCa: ""
  });
})();
