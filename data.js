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
  { slug:"saint-gervais-mont-blanc", titre:"Saint-Gervais Mont Blanc", contexte:"Cours", apercu:true, preferes:true,
    categories:["print"],
    description:"Projet fictif de redesign packaging pour la marque Saint-Gervais Mont Blanc, autour du Baume Relipidant Apaisant 50 ml. Deux propositions sont présentées : une version fermée, sans ouverture, et une version avec ouverture, dont la fenêtre transparente révèle une forêt de sapins imprimée à l'intérieur de l'étui. L'ordre créatif : sortir des codes froids et cliniques de la parapharmacie en activant l'héritage alpin de la marque, au pied du Mont-Blanc, tout en gardant la caution dermatologique. Le blanc dominant, les bleus thermals et les verts forêt et peps traduisent l'eau thermale, les glaciers et la naturalité. Tube airless 50 ml, carton certifié FSC ou PEFC, encres végétales, vernis à l'eau et film cellulosique biodégradable pour la fenêtre.",
    visuels:[
      {image:"saintGervais", legende:"Mockup studio fond vert forêt, tube avancé au premier plan, étui à fenêtre transparente en arrière-plan"},
      {image:"saintGervaisAlt", legende:"Tube visible dans l'étui, à travers la fenêtre transparente"},
      {image:"saintGervaisClair", legende:"Mockup studio fond clair, tube et étui fermé"}
    ]},
  { slug:"workshop-typo-cadavre-exquis", titre:"Workshop typo — cadavre exquis", contexte:"Cours", apercu:true,
    categories:["print"],
    description:"Édition réalisée en atelier typographie, cadavre exquis : « À vos risques et périls », lettres expérimentales S et J scannées.",
    visuels:[
      {image:"workshopScan1", legende:"Couverture scannée, À vos risques et périls"},
      {image:"workshopScan2", legende:"Pages intérieures scannées, lettres S et J"},
      {image:"workshopS", legende:"Lettre S"},
      {image:"workshopJ", legende:"Lettre J"}
    ]},
  { slug:"mama-shelter", titre:"Mama Shelter", contexte:"Cours", apercu:true,
    categories:["print"],
    description:"Blason fictif Mama Shelter Annecy, Pont des Amours, maisons colorées et cygne, décliné en affiche encadrée, carte-clé de chambre et porte-clé souvenir.",
    visuels:[
      {image:"mamaAffiche", legende:"Affiche encadrée, blason Annecy"},
      {image:"mamaCarteCle", legende:"Carte-clé de chambre"},
      {image:"mamaPorteCle", legende:"Porte-clé souvenir"},
      {image:"mamaShelter", legende:"Blason vectoriel"}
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
