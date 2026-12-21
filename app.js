/* Rendu des pages — organisation reprise de la template Foldex d'Ennaamex,
   contenu adapté. Pour modifier les projets, voir data.js. */
const main=document.getElementById('contenu');
const img=k=>window.IMAGES[k]||'';

const railHTML=()=>`<aside class="rail" aria-label="Présentation et catégories">
  <p class="intro">Brand Content Manager et graphiste. Print, web, vidéo, photographie — projets personnels, de cours et en entreprise.</p>
  <nav class="pills" aria-label="Catégories">${CATEGORIES.map(c=>`<a href="#/categorie/${c.slug}" data-slug="${c.slug}">${c.titre}</a>`).join('')}</nav>
  <div class="rail-foot"><span>© 2027 Ennaamex</span><a href="#/realisations">Index</a></div>
</aside>`;
const layout=inner=>`<div class="layout">${railHTML()}<div class="main-inner">${inner}</div></div>`;
const footerSimple=()=>`<footer class="footer-simple">
  <span><strong>aa</strong> Ennaamex</span>
  <nav><a href="#/realisations">Réalisations</a><a href="#/a-propos">À propos</a><a href="#/contact">Contact</a><a href="#/mentions-legales">Mentions légales</a></nav>
</footer>`;
const footerMain=()=>`<footer class="footer-main">
  <span class="dispo">Disponible pour une alternance</span>
  <h2>Ton prochain projet, clairement organisé.</h2>
  <a class="btn-contact" href="#/contact">Me contacter ↗</a>
  <div class="bas"><span>© 2027 Ennaamex — Annecy → Lyon</span>
  <nav><a href="#/realisations">Réalisations</a><a href="#/a-propos">À propos</a><a href="#/contact">Contact</a><a href="#/mentions-legales">Mentions légales</a></nav></div>
</footer>`;

function grilleDossiers(){
  return `<div class="grille">${CATEGORIES.map((c,i)=>{
    const imgs=c.projets.length?[0,1,2].map(n=>c.projets[n%c.projets.length].image):['salamandre','portrait','salamandre'];
    return `<a class="dossier apparait" style="animation-delay:${.15+i*.08}s" href="#/categorie/${c.slug}" aria-label="Ouvrir la catégorie ${c.titre}">
      <span class="pile">${imgs.map(k=>`<img src="${img(k)}" alt="" loading="lazy">`).join('')}<span class="badge">${c.projets.length}</span></span>
      <span class="label">${c.titre}</span></a>`}).join('')}</div>`;
}
const dossierApple=(href,label)=>`<a class="dossier-apple" href="${href}" aria-label="Ouvrir ${label}">
  <span class="folder-icon" aria-hidden="true"><span class="folder-tab"></span><span class="folder-body"></span></span>
  <span class="folder-label">${label}</span></a>`;
function pageHome(){
  main.innerHTML=`
    <section class="ouverture croquis apparait" aria-label="Accueil Ennaamex">
      <nav class="dossiers-gauche" aria-label="Dossiers projets">
        ${dossierApple('#/categorie/preferes','Dernier projet')}
        ${dossierApple('#/categorie/web','Web')}
        ${dossierApple('#/categorie/print','Print')}
        ${dossierApple('#/a-propos','Identité visuelle')}
      </nav>
      <div class="salamandre-centre" role="img" aria-label="Salamandre en pointillisme, symbole d'Ennaamex" style="--salamandre:url('${img('salamandre')}')"></div>
      <aside class="qui-je-suis">
        <div class="profil-entete">
          <img class="photo-cercle" src="${img('portrait')}" alt="Portrait de Marie-Emilie Champion" width="96" height="96">
          <div>
            <p class="nom">Marie-Emilie Champion</p>
            <p class="role">Brand Content Manager et graphiste</p>
          </div>
        </div>
        <p class="presentation">Je suis Brand Content Manager et graphiste. Mon travail explore le print, le web, la vidéo et la photographie, à travers des projets personnels, de cours et en entreprise.</p>
        <p class="presentation">J’apporte aussi un regard stratégique sur la création et la diffusion de contenus. Annecy, bientôt Lyon.</p>
      </aside>
      <a class="phrase" href="#/realisations">Sublimer vos idées à travers des univers uniques <span class="fleche" aria-hidden="true">→</span></a>
    </section>
    <section class="section-foldex" aria-label="Réalisations par catégorie">
      ${railHTML()}
      <div class="foldex-main"><div class="wrap">
        <section class="centre">
          <span class="tag apparait">Bonjour, moi c'est Ennaamex</span>
          <h1 class="apparait" style="animation-delay:.1s">Je crée des univers visuels clairs, utiles et pleins de caractère.</h1>
          <p class="soustitre apparait" style="animation-delay:.2s">Print, web, vidéo, photographie : ouvre un dossier pour découvrir mes projets personnels, de cours et en entreprise.</p>
        </section>
        ${grilleDossiers()}
        ${footerSimple()}
      </div></div>
    </section>`;
}
function pageRealisations(){
  main.innerHTML=layout(`<div class="wrap">
    <section class="centre">
      <span class="tag apparait">Archive complète</span>
      <h1 class="apparait" style="animation-delay:.1s">Réalisations</h1>
      <p class="soustitre apparait" style="animation-delay:.2s">Une sélection de projets print, web, vidéo et photographie.</p>
    </section>
    ${grilleDossiers()}
    ${footerSimple()}
  </div>`);
}
function pageCategorie(slug,filtre='Tous'){
  const c=CATEGORIES.find(x=>x.slug===slug);
  if(!c)return page404();
  const contextes=['Tous','Personnel','Cours','Entreprise'];
  const projets=c.projets.filter(p=>filtre==='Tous'||p.contexte===filtre);
  main.innerHTML=layout(`<div class="wrap">
    <section class="centre">
      <span class="tag apparait">Catégorie</span>
      <h1 class="apparait" style="animation-delay:.1s">${c.titre}</h1>
      <p class="soustitre apparait" style="animation-delay:.2s">${c.description}</p>
    </section>
    <div class="filtres" role="group" aria-label="Filtrer par contexte">
      ${contextes.map(x=>`<button class="${x===filtre?'actif':''}" data-filtre="${x}">${x}</button>`).join('')}
    </div>
    <div class="cartes">${projets.length?projets.map((p,i)=>`
      <article class="carte apparait" style="animation-delay:${i*.08}s">
        <img src="${img(p.image)}" alt="Visuel du projet ${p.titre}" loading="lazy">
        <h3>${p.titre}</h3><p>${p.description}</p>
        <span class="contexte">${p.contexte}</span>
        ${p.apercu?'<br><span class="apercu">Prévisualisation</span>':''}${p.mockup===false?' <span class="mockup-manquant">Mockup à faire</span>':''}
        ${p.lien?`<br><a href="${p.lien}" target="_blank" rel="noopener">Voir le projet ↗</a>`:''}
      </article>`).join(''):'<p>Aucun projet dans ce contexte pour le moment.</p>'}
    </div>
    ${c.projets.length?'':'<p class="vide">Contenu à venir — rien dans ton Drive pour cette catégorie pour le moment.</p>'}
    ${footerSimple()}
  </div>`);
  main.querySelectorAll('[data-filtre]').forEach(b=>b.addEventListener('click',()=>pageCategorie(slug,b.dataset.filtre)));
}
function pageAPropos(){
  main.innerHTML=layout(`<div class="wrap">
    <span class="tag apparait">À propos</span>
    <h1 class="apparait" style="animation-delay:.1s">Brand Content Manager et graphiste, collectionneuse d'univers.</h1>
    <div class="texte apparait" style="animation-delay:.2s">
      <p>Je m'appelle Marie-Emilie Champion, Ennaamex comme nom de créatrice. En bachelor création numérique à MyDigitalSchool, je travaille le print, le web, la vidéo et la photographie.</p>
      <p>Basée à Annecy, bientôt à Lyon, je cherche une alternance où mettre cette polyvalence au service d'une équipe. Ma salamandre en pointillisme est ma signature : un animal qui traverse le feu sans brûler.</p>
      <p><em>Texte à personnaliser avec tes mots.</em></p>
    </div>
    <div class="contextes">
      <div class="contexte-carte"><h3>Personnel</h3><p>Expérimentations, séries photo et objets faits main, pour garder la main libre.</p></div>
      <div class="contexte-carte"><h3>Cours</h3><p>Projets de bachelor menés jusqu'à l'impression et la présentation orale.</p></div>
      <div class="contexte-carte"><h3>Entreprise</h3><p>Communication et graphisme en contexte réel, avec de vraies contraintes.</p></div>
    </div>
    ${footerSimple()}
  </div>`);
}
function pageContact(){
  main.innerHTML=layout(`<div class="wrap">
    <span class="tag apparait">Travaillons ensemble</span>
    <h1 class="apparait" style="animation-delay:.1s">Parle-moi de ton projet.</h1>
    <form id="form-contact" class="apparait" style="animation-delay:.2s">
      <label>Ton nom<input name="nom" required autocomplete="name"></label>
      <label>E-mail<input name="email" type="email" required autocomplete="email"></label>
      <label>Service recherché<select name="service"><option>Print</option><option>Web</option><option>Vidéo</option><option>Photographie</option><option>Alternance</option><option>Autre</option></select></label>
      <label>Budget<select name="budget"><option>À définir</option><option>Moins de 500 €</option><option>500 – 1 500 €</option><option>Plus de 1 500 €</option></select></label>
      <label>Détails du projet<textarea name="details" required></textarea></label>
      <button class="envoyer" type="submit">Envoyer le message ↗</button>
      <p style="color:var(--gray);font-size:15px">Réponse sous 2 jours ouvrés en général. Le formulaire ouvre ton application e-mail.</p>
    </form>
    ${footerMain()}
  </div>`);
  document.getElementById('form-contact').addEventListener('submit',e=>{
    e.preventDefault();const f=new FormData(e.target);
    const sujet=encodeURIComponent('Projet '+f.get('service')+' — '+f.get('nom'));
    const corps=encodeURIComponent(f.get('details')+'\n\nBudget : '+f.get('budget')+'\nE-mail : '+f.get('email'));
    location.href='mailto:?subject='+sujet+'&body='+corps; /* TODO Ennaamex : mettre ton adresse e-mail après mailto: */
  });
}
function pageMentions(){
  main.innerHTML=layout(`<div class="wrap">
    <span class="tag">Légal</span><h1>Mentions légales</h1>
    <div class="texte">
      <p><strong>Éditrice du site :</strong> Marie-Emilie Champion (Ennaamex), Brand Content Manager et graphiste.</p>
      <p><strong>Hébergement :</strong> GitHub Pages, GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis.</p>
      <p><strong>Propriété intellectuelle :</strong> l'ensemble des visuels, textes et créations présentés sur ce site sont la propriété d'Ennaamex, sauf mention contraire. Toute reproduction sans autorisation est interdite.</p>
      <p><strong>Données personnelles :</strong> ce site ne dépose pas de cookies de suivi. Le formulaire de contact ouvre votre application e-mail ; aucune donnée n'est collectée par le site.</p>
      <p><em>À compléter : adresse e-mail de contact et, le cas échéant, numéro SIRET.</em></p>
    </div>
    ${footerSimple()}
  </div>`);
}
function page404(){
  main.innerHTML=layout(`<div class="wrap centre">
    <span class="tag">404</span><h1>Page introuvable</h1>
    <p class="soustitre">Cette page n'existe pas, mais les dossiers, eux, sont bien là.</p>
    <p style="margin-top:34px"><a class="btn-contact" href="#/">Retour à l'accueil</a></p>
    ${footerMain()}
  </div>`);
}
function route(){
  const h=location.hash.replace(/^#\/?/,'');
  const [page,arg]=h.split('/');
  document.querySelectorAll('.nav-centre a').forEach(a=>a.classList.toggle('actif',a.getAttribute('href')==='#/'+page||(page===''&&a.getAttribute('href')==='#/')));
  document.body.classList.toggle('home',h===''||page==='');
  if(h===''||page==='')pageHome();
  else if(page==='realisations')pageRealisations();
  else if(page==='categorie')pageCategorie(arg);
  else if(page==='a-propos')pageAPropos();
  else if(page==='contact')pageContact();
  else if(page==='mentions-legales')pageMentions();
  else page404();
  document.querySelectorAll('.pills a').forEach(a=>a.classList.toggle('actif',page==='categorie'&&a.dataset.slug===arg));
  window.scrollTo(0,0);
}

/* Menu plein écran (bouton MENU du header, comme le modèle Studio Base) */
const menuBtn=document.getElementById('menu-btn');
const menuPlein=document.getElementById('menu-plein');
function fermerMenu(){menuPlein.hidden=true;menuBtn.textContent='Menu';menuBtn.setAttribute('aria-expanded','false');document.body.classList.remove('menu-ouvert')}
menuBtn.addEventListener('click',()=>{
  const ouvrir=menuPlein.hidden;
  menuPlein.hidden=!ouvrir;
  menuBtn.textContent=ouvrir?'Fermer':'Menu';
  menuBtn.setAttribute('aria-expanded',String(ouvrir));
  document.body.classList.toggle('menu-ouvert',ouvrir);
});
menuPlein.querySelectorAll('a').forEach(a=>a.addEventListener('click',fermerMenu));
addEventListener('keydown',e=>{if(e.key==='Escape'&&!menuPlein.hidden){fermerMenu();menuBtn.focus()}});
addEventListener('hashchange',route);route();

/* Bascule mode sombre / clair, choix mémorisé */
const themeBtn=document.getElementById('theme-btn');
function appliquerTheme(t){
  document.documentElement.dataset.theme=t;
  const sombre=t==='dark';
  themeBtn.setAttribute('aria-label',sombre?'Passer en mode clair':'Passer en mode sombre');
  themeBtn.setAttribute('aria-pressed',String(sombre));
}
appliquerTheme(document.documentElement.dataset.theme==='dark'?'dark':'light');
themeBtn.addEventListener('click',()=>{
  const t=document.documentElement.dataset.theme==='dark'?'light':'dark';
  appliquerTheme(t);
  try{localStorage.setItem('ennaamex-theme',t)}catch(e){}
});
