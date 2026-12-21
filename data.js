/* ============================================================
   CONTENU DU PORTFOLIO — c'est ICI que tu modifies tes projets.
   Prévisualisation du 21/12/2026 : projets repris de ton Drive,
   classés par type comme tu les avais rangés. Rien de définitif.
   Chaque projet : titre, description, contexte ("Personnel",
   "Cours", "Entreprise" ou "À confirmer"), image (clé dans
   assets/images.js), mockup:false quand le mockup reste à faire.
   ============================================================ */
window.CATEGORIES = [
  { slug:"print", titre:"Print", description:"Pochettes, flyers, packaging et objets imprimés, pensés pour être gardés.",
    projets:[
      {titre:"ÉPINE — LYRA", description:"Pochette vinyle ouverte, flyer fleur découpée, papier code promo et stickers pour une artiste fictive.", contexte:"Cours", image:"epineGatefold", apercu:true},
      {titre:"ÉPINE — vinyle blanc", description:"Le disque blanc translucide sort de la pochette rose texturée.", contexte:"Cours", image:"epineVinyle", apercu:true},
      {titre:"Flyer fleur découpée", description:"Flyer en papier texturé type Canson, découpe à la forme et trou pour l'accrocher au mur.", contexte:"Cours", image:"epineFlyerMockup", apercu:true},
      {titre:"Saint-Gervais Mont Blanc", description:"Packaging du Baume Relipidant Apaisant 50 ml, étui et tube pompe en studio.", contexte:"À confirmer", image:"saintGervais", apercu:true},
      {titre:"Saint-Gervais — en situation", description:"Le même packaging mis en scène près d'une fenêtre alpine.", contexte:"À confirmer", image:"saintGervaisAlt", apercu:true},
      {titre:"Workshop typo — cadavre exquis", description:"Lettres expérimentales réalisées en atelier, photo brute en attendant le mockup.", contexte:"À confirmer", image:"workshopS", apercu:true, mockup:false},
      {titre:"Workshop typo — lettre J", description:"Autre lettre de la série cadavre exquis, photo brute en attendant le mockup.", contexte:"À confirmer", image:"workshopJ", apercu:true, mockup:false}
    ]},
  { slug:"web", titre:"Web", description:"Sites et interfaces, du prototype à la page publiée.",
    projets:[
      {titre:"Mama Shelter", description:"Visuel fictif Mama Shelter, fichier vectoriel brut en attendant le mockup écran.", contexte:"À confirmer", image:"mamaShelter", apercu:true, mockup:false}
    ]},
  { slug:"video", titre:"Vidéo", description:"Montage, motion et formats courts pour les réseaux.",
    projets:[]},
  { slug:"photographie", titre:"Photographie", description:"Séries personnelles et travaux de cours, argentique et numérique.",
    projets:[]},
  { slug:"playground", titre:"Playground", description:"Expérimentations, essais typographiques et objets faits main.",
    projets:[
      {titre:"Stickers ÉPINE", description:"Cœur barbelé, bouche en trame et fleur, découpés à la forme, posés sur un ordinateur.", contexte:"Cours", image:"epineStickers", apercu:true}
    ]},
  { slug:"preferes", titre:"Préférés", description:"La sélection dont je suis la plus fière, tous terrains confondus.",
    projets:[
      {titre:"ÉPINE — LYRA", description:"Direction artistique complète : pochette, flyer, code promo, stickers.", contexte:"Cours", image:"epineGatefold", apercu:true},
      {titre:"Saint-Gervais Mont Blanc", description:"Packaging cosmétique, étui et tube en studio minimaliste.", contexte:"À confirmer", image:"saintGervais", apercu:true},
      {titre:"Flyer fleur découpée", description:"L'objet qu'on accroche au lieu de le jeter.", contexte:"Cours", image:"epineFlyerMockup", apercu:true}
    ]}
];
