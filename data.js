/* ============================================================
   CONTENU DU PORTFOLIO — c'est ICI que tu modifies tes projets.
   Chaque catégorie a : un titre, une description, et ses projets.
   Chaque projet a : titre, description, contexte
   ("Personnel", "Cours" ou "Entreprise"), image et lien.
   Les projets marqués exemple:true sont des exemples en attendant
   ton Drive : remplace-les par tes vrais projets.
   ============================================================ */
window.CATEGORIES = [
  { slug:"print", titre:"Print", description:"Pochettes, flyers, affiches et objets imprimés, pensés pour être gardés.",
    projets:[
      {titre:"ÉPINE — LYRA", description:"Pochette vinyle, flyer fleur découpée, papier code promo et stickers pour une artiste fictive.", contexte:"Cours", image:"epineRecto", lien:""},
      {titre:"Flyer fleur découpée", description:"Flyer en papier texturé, découpe à la forme et trou pour l'accrocher au mur.", contexte:"Cours", image:"flyerRecto", lien:""},
      {titre:"Papier code promo", description:"Carte ronde recto verso glissée dans la pochette.", contexte:"Cours", image:"promo", lien:""}
    ]},
  { slug:"web", titre:"Web", description:"Sites et interfaces, du prototype à la page publiée.",
    projets:[
      {titre:"Projet web à venir", description:"Exemple en attendant ton contenu : ton prochain projet web prendra cette place.", contexte:"Personnel", image:"epineVerso", lien:"", exemple:true},
      {titre:"Prototype d'application", description:"Exemple : maquettes et parcours utilisateur réalisés en cours.", contexte:"Cours", image:"flyerVerso", lien:"", exemple:true}
    ]},
  { slug:"video", titre:"Vidéo", description:"Montage, motion et formats courts pour les réseaux.",
    projets:[
      {titre:"Vidéo à venir", description:"Exemple en attendant ton contenu : ta prochaine vidéo prendra cette place.", contexte:"Personnel", image:"flyerVerso", lien:"", exemple:true}
    ]},
  { slug:"photographie", titre:"Photographie", description:"Séries personnelles et travaux de cours, argentique et numérique.",
    projets:[
      {titre:"Série photo en cours", description:"Exemple : ta série de cours en préparation arrivera ici.", contexte:"Cours", image:"coeur", lien:"", exemple:true},
      {titre:"Photos personnelles", description:"Exemple : les photos dont tu es fière, même anciennes, ont leur place ici.", contexte:"Personnel", image:"epineRecto", lien:"", exemple:true}
    ]},
  { slug:"playground", titre:"Playground", description:"Expérimentations, essais typographiques et objets faits main.",
    projets:[
      {titre:"Stickers ÉPINE", description:"Cœur barbelé découpé à la forme, vinyle mat.", contexte:"Personnel", image:"coeur", lien:""}
    ]},
  { slug:"preferes", titre:"Préférés", description:"La sélection dont je suis la plus fière, tous terrains confondus.",
    projets:[
      {titre:"ÉPINE — LYRA", description:"Direction artistique complète : pochette, flyer, code promo, stickers.", contexte:"Cours", image:"epineRecto", lien:""},
      {titre:"Flyer fleur découpée", description:"L'objet qu'on accroche au lieu de le jeter.", contexte:"Cours", image:"flyerRecto", lien:""}
    ]}
];
