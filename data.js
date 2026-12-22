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
      {image:"saintGervais", legende:"Mockup studio fond vert forêt, tube et étui à fenêtre transparente"},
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
    ]},
  { slug:"rega", titre:"Rega", contexte:"Cours", apercu:true,
    categories:["web"],
    description:"Projet fil rouge : Rega, exposition visuelle immersive et saisonnière réunissant photographes, vidéastes et graphistes autour d'un thème unique. Identité, charte graphique, page d'accueil et affiche de la première édition, pensée pour ceux qui créent dans l'ombre et méritent d'être vus.",
    visuels:[
      {image:"regaAffiche", legende:"Affiche Exposition Artistique Vol. 1"},
      {image:"regaAccueil", legende:"Page d'accueil du site Rega"},
      {image:"regaRue", legende:"Affiche en situation dans la rue"},
      {image:"regaCharte", legende:"Charte graphique, couverture"},
      {image:"regaLogo", legende:"Charte graphique, logo Rega"}
    ]},
  { slug:"triple-gem", titre:"Triple Gem", contexte:"Cours", apercu:true,
    categories:["web"],
    description:"Site pour une association, présenté en mockups ordinateur et téléphone : page d'accueil et pages de contenu.",
    visuels:[
      {image:"tripleGem1", legende:"Mockup ordinateur, page d'accueil"},
      {image:"tripleGem2", legende:"Mockup ordinateur, page de contenu"},
      {image:"tripleGemTel", legende:"Mockup téléphone"}
    ]},
  { slug:"splash-slurp", titre:"Splash & Slurp", contexte:"Cours", apercu:true,
    categories:["web","playground"],
    description:"Game jam, jeu de plateforme et de puzzle 2D en pixel art : deux grenouilles aux pouvoirs opposés traversent des biomes déréglés par le climat, coopèrent et rétablissent l'équilibre pour retrouver leur maison. Assets pixel art des mondes glace, jungle et sable.",
    visuels:[
      {image:"splashCover", legende:"Écran titre Splash & Slurp"},
      {image:"splashPerso", legende:"Personnages, Splash et Slurp"},
      {image:"splashBiomes", legende:"Biomes, glace, désert et jungle"},
      {image:"splashGameplay", legende:"Gameplay et mécaniques"}
    ]},
  { slug:"ombruk-studio", titre:"Ombruk Studio", contexte:"Cours", apercu:true,
    categories:["web"],
    description:"Stratégie éditoriale et identité visuelle pour Ombruk Studio, « Redonner vie à l'essentiel » : meubles anciens restaurés à la main dans un esprit scandinave, plateforme de marque, logo au k dessiné comme une chaise et univers visuel naturel et épuré. Travail de groupe.",
    visuels:[
      {image:"ombrukCover", legende:"Dossier stratégie éditoriale, couverture"},
      {image:"ombrukLogo", legende:"Nom et logo Ombruk Studio"},
      {image:"ombrukUnivers", legende:"Univers visuel, couleurs et typographies"}
    ]},
  { slug:"ethereal", titre:"Ethereal", contexte:"Personnel", apercu:true,
    categories:["web","photographie"],
    description:"Série personnelle née d'une randonnée au col du Pré Vernet, quand la première neige transforme la montagne : photographies de lac et de forêt enneigés, déclinées en édition et en identité, explorer quand la nature s'impose sans bruit.",
    visuels:[
      {image:"ethereal1", legende:"Ethereal, lac et montagne sous la brume"},
      {image:"ethereal5", legende:"Édition Ethereal, couverture et pages"},
      {image:"ethereal6", legende:"Palette et déclinaisons du logo"},
      {image:"ethereal2", legende:"Forêt enneigée"},
      {image:"ethereal3", legende:"Sentier dans la neige"},
      {image:"ethereal4", legende:"Sous-bois enneigé"}
    ]},
  { slug:"horse", titre:"Horse", contexte:"Personnel", apercu:true,
    categories:["web"],
    description:"Visuel personnel, cadre ornemental et lettrage Horse autour d'une forme en trame.",
    visuels:[{image:"horse", legende:"Horse, visuel personnel"}]},
  { slug:"passion-de-lame", titre:"Passion de l'âme", contexte:"Personnel", apercu:true,
    categories:["web"],
    description:"Affiche personnelle « Passion de l'âme, l'amour c'est toi et moi », bouches en trame rouge et bleue.",
    visuels:[{image:"passionDame", legende:"Passion de l'âme, affiche"}]},
  { slug:"stars", titre:"Journey into the world of Stars", contexte:"Personnel", apercu:true,
    categories:["web"],
    description:"Affiche personnelle, étoile en contour et typographie rouge et rose sur fond sombre.",
    visuels:[{image:"stars", legende:"Journey into the world of Stars"}]},
  { slug:"laylow-trinity", titre:"Laylow — Trinity", contexte:"Personnel", apercu:true,
    categories:["web","playground"],
    description:"Expérimentation personnelle autour de Trinity de Laylow, formes ondulées blanches et vertes sur fond noir.",
    visuels:[{image:"laylow", legende:"Laylow Trinity, expérimentation"}]},
  { slug:"sch", titre:"SCH", contexte:"Personnel", apercu:true,
    categories:["web","photographie"],
    description:"Photographie retravaillée, portrait en rouge et noir, lettrage SCH.",
    visuels:[{image:"sch", legende:"SCH, photo retravaillée"}]},
  { slug:"xt4", titre:"XT-4", contexte:"Personnel", apercu:true,
    categories:["web","photographie"],
    description:"Photographie retravaillée, chaussure en mouvement et lettrage XT-4 en volume.",
    visuels:[{image:"xt4", legende:"XT-4, photo retravaillée"}]}
];

window.CATEGORIES = [
  {slug:"print", titre:"Print", description:"Pochettes, flyers, packaging et objets imprimés, pensés pour être gardés."},
  {slug:"web", titre:"Web", description:"Sites et interfaces, du prototype à la page publiée."},
  {slug:"video", titre:"Vidéo", description:"Montage, motion et formats courts pour les réseaux."},
  {slug:"photographie", titre:"Photographie", description:"Séries personnelles et travaux de cours, argentique et numérique."},
  {slug:"playground", titre:"Playground", description:"Expérimentations, essais typographiques et objets faits main."},
  {slug:"preferes", titre:"Préférés", description:"La sélection dont je suis la plus fière, tous terrains confondus."}
];
