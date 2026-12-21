/* ============================================================
   CONTENU DU PORTFOLIO — c'est ICI que tu modifies tes projets.
   Un dossier par projet : tous les visuels d'un même projet sont
   regroupés dans son tableau "visuels", au même endroit.
   - categories : où le projet apparaît ("print", "web", "video",
     "photographie", "playground") ; "preferes:true" l'ajoute
     aussi dans Préférés.
   - contexte : "Personnel", "Cours", "Entreprise" ou "À confirmer".
   - image : clé du visuel dans assets/images.js.
   - mockup:false sur un visuel = badge « Mockup à faire ».
   ============================================================ */
window.PROJETS = [
  { slug:"epine-lyra", titre:"ÉPINE — LYRA", contexte:"Cours", apercu:true, preferes:true,
    categories:["print","playground"],
    description:"Direction artistique complète pour une artiste fictive : pochette vinyle, flyer fleur découpée, papier code promo et stickers. Un nom qui brille, une image qui pique.",
    visuels:[
      {image:"epineGatefold", legende:"Pochette vinyle ouverte, verso et couverture"},
      {image:"epineVinyle", legende:"Vinyle blanc translucide"},
      {image:"epineFlyerMockup", legende:"Flyer fleur découpée, papier texturé type Canson, trou pour l'accrocher"},
      {image:"promo", legende:"Papier rond recto verso, code promo"},
      {image:"epineStickers", legende:"Stickers découpés à la forme, posés sur un ordinateur"}
    ]},
  { slug:"saint-gervais-mont-blanc", titre:"Saint-Gervais Mont Blanc", contexte:"À confirmer", apercu:true, preferes:true,
    categories:["print"],
    description:"Packaging du Baume Relipidant Apaisant 50 ml : étui et tube pompe, du studio minimaliste à la mise en situation.",
    visuels:[
      {image:"saintGervais", legende:"Mockup studio, tube et étui de face"},
      {image:"saintGervaisAlt", legende:"En situation, près d'une fenêtre alpine"}
    ]},
  { slug:"workshop-typo-cadavre-exquis", titre:"Workshop typo — cadavre exquis", contexte:"À confirmer", apercu:true,
    categories:["print"],
    description:"Lettres expérimentales réalisées en atelier typographie, cadavre exquis. Photos brutes en attendant les mockups.",
    visuels:[
      {image:"workshopS", legende:"Lettre S, photo brute", mockup:false},
      {image:"workshopJ", legende:"Lettre J, photo brute", mockup:false}
    ]},
  { slug:"mama-shelter", titre:"Mama Shelter", contexte:"À confirmer", apercu:true,
    categories:["web"],
    description:"Visuel fictif Mama Shelter. Fichier vectoriel brut en attendant le mockup écran.",
    visuels:[
      {image:"mamaShelter", legende:"Visuel vectoriel brut", mockup:false}
    ]}
];

window.CATEGORIES = [
  {slug:"print", titre:"Print", description:"Pochettes, flyers, packaging et objets imprimés, pensés pour être gardés."},
  {slug:"web", titre:"Web", description:"Sites et interfaces, du prototype à la page publiée."},
  {slug:"video", titre:"Vidéo", description:"Montage, motion et formats courts pour les réseaux."},
  {slug:"photographie", titre:"Photographie", description:"Séries personnelles et travaux de cours, argentique et numérique."},
  {slug:"playground", titre:"Playground", description:"Expérimentations, essais typographiques et objets faits main."},
  {slug:"preferes", titre:"Préférés", description:"La sélection dont je suis la plus fière, tous terrains confondus."}
];
