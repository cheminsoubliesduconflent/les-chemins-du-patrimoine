(() => {
  const village = globalThis.patrimoineProjects?.village;
  if (!village || !Array.isArray(village.points)) return;

  // Réattribuer le moulin au repère 21 et les quatre périodes aux repères 22 à 25.
  const periods = village.points.filter(point => point.number >= 21 && point.number <= 24)
    .sort((a,b) => a.number-b.number);
  const periodTitles = [
    "Les travaux agricoles au Moyen Âge · 1200–1600",
    "La terre et la force animale · 1659–1900",
    "L’âge d’or des vergers et la traction mécanique · 1900–2000",
    "La terre face aux nouveaux défis climatiques · 2000–2026"
  ];
  periods.forEach((point,index) => {
    point.number = index + 22;
    point.title = periodTitles[index];
    point.offMap = true;
    point.extra = [];
  });

  const moulin = {
    number: 21,
    x: 62.3,
    y: 16.8,
    title: "Le moulin de Mathilde",
    offMap: false,
    extra: [],
    image: "https://primary.jwwb.nl/public/m/g/d/temp-rqyuqnceuawbwgplyoju/repere-21-vil-high-pzwv8z.jpg",
    text: "",
    source: "Inventaire général Occitanie ; Revue Ille et d’ailleurs, juillet 1989.",
    transcript: "Autorisé en 1628 par l’abbaye Saint-Martin-du-Canigou, le moulin de Mathilde était alimenté par un canal et une galerie d’environ 100 mètres creusée dans le rocher, appelée « la Mine ». En 1763, ses fermiers Pierre Vestit, Jean Fabre, Jacques Acezat et Emmanuel Fons devaient 171 livres et 8 sous. Le moulin fut vendu aux enchères le 18 mai 1779 ; sa meule provenait de Reglella. Le canal fut en partie emporté par la crue de 1940. Le moulin est une propriété privée : la découverte se fait depuis la rue des Escaleres et la rue du Moulin, sans pénétrer sur la propriété.",
    transcriptEn: "",
    transcriptCa: "",
    audio: "",
    audioEn: "",
    audioCa: ""
  };

  village.points = village.points.filter(point => point.number < 21 || point.number > 25);
  village.points.push(moulin, ...periods);
})();