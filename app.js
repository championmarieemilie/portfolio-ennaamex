/* Rendu des pages — organisation reprise de la template Foldex d'Ennaamex,
   contenu adapté. Pour modifier les projets, voir data.js. */
const main=document.getElementById('contenu');
const VERSION_VISUELS='20261223-cadrage-plein';
const img=k=>(window.IMAGES&&window.IMAGES[k])||(window.IMAGES_PROJETS&&window.IMAGES_PROJETS[k])||'';
const scriptsVisuels={};
function chargerVisuels(type,slug){
  const cle=type+'-'+slug;
  if(!scriptsVisuels[cle])scriptsVisuels[cle]=new Promise(resolve=>{
    const sc=document.createElement('script');
    sc.src='assets/images-'+type+'-'+slug+'.js?v='+VERSION_VISUELS;
    sc.onload=()=>resolve(true);sc.onerror=()=>resolve(false);
    document.head.appendChild(sc);
  });
  return scriptsVisuels[cle];
}
function chargerHDProjet(pr){
  return Promise.all(pr.visuels.map(v=>chargerVisuels('hd',pr.slug+'-'+v.image)));
}
const projetsDe=slug=>PROJETS.filter(pr=>slug==='preferes'?pr.preferes:pr.categories.includes(slug));
const couverture=pr=>pr.visuels[0].image;
const mockupAFaire=pr=>pr.visuels.some(v=>v.mockup===false);

const railHTML=()=>`<aside class="rail" aria-label="Présentation et catégories">
  <p class="intro">Brand Content Manager et graphiste. Print, web, photographie et vidéos courtes pour les réseaux sociaux. Projets personnels, de cours et en entreprise.</p>
  <nav class="pills" aria-label="Catégories">${CATEGORIES.map(c=>`<a href="#/categorie/${c.slug}" data-slug="${c.slug}">${c.titre}</a>`).join('')}</nav>
</aside>`;
const layout=inner=>`<div class="layout">${railHTML()}<div class="main-inner">${inner}</div></div>`;
const footerSite=()=>`<footer class="footer-simple">
  <span><strong>aa</strong> Ennaamex</span>
  <nav><a href="#/realisations">Réalisations</a><a href="#/a-propos">À propos</a><a href="#/contact">Contact</a><a href="#/mentions-legales">Mentions légales</a><button class="footer-cookies" id="footer-cookies" type="button">Cookies</button></nav>
</footer>`;

function grilleDossiers(){
  return `<div class="grille">${CATEGORIES.map((c,i)=>{
    const projets=projetsDe(c.slug);
    const imgs=projets.length?[0,1,2].map(n=>couverture(projets[n%projets.length])):['salamandre','portrait','salamandre'];
    return `<a class="dossier apparait" style="animation-delay:${.15+i*.08}s" href="#/categorie/${c.slug}" aria-label="Ouvrir la catégorie ${c.titre}, ${projets.length} projet${projets.length>1?'s':''}">
      <span class="pile">${imgs.map(k=>`<img draggable="false" src="${img(k)}" alt="" loading="lazy">`).join('')}<span class="badge">${projets.length}</span></span>
      <span class="label">${c.titre}</span></a>`}).join('')}</div>`;
}
const apercuProjets=(titre,items)=>`<span class="apercu-projets" aria-hidden="true">
  <span class="apercu-miniatures">${items.slice(0,3).map((it,i)=>`<img draggable="false" src="${img(it.image)}" alt="" loading="lazy" style="--i:${i}">`).join('')}</span>
</span>`;
const dossierApple=(href,label,items=[])=>`<span class="dossier-wrap">
  <a class="dossier-apple" href="${href}" aria-label="Ouvrir ${label}${items.length?' : '+items.map(i=>i.titre).join(', '):''}" aria-haspopup="true">
  <span class="folder-icon" aria-hidden="true"><span class="folder-tab"></span><span class="folder-body"></span></span>
  <span class="folder-label">${label}</span></a>
  ${items.length?apercuProjets(label,items):''}</span>`;
const itemsCategorie=slug=>projetsDe(slug).map(pr=>({titre:pr.titre,image:couverture(pr)}));
function pageHome(){
  main.innerHTML=`
    <section class="ouverture croquis apparait" aria-label="Accueil Ennaamex">
      <nav class="dossiers-gauche" aria-label="Dossiers projets">
        ${dossierApple('#/categorie/web','Web',itemsCategorie('web'))}
        ${dossierApple('#/categorie/print','Print',itemsCategorie('print'))}
        ${dossierApple('#/a-propos','Identité visuelle',[{titre:'Salamandre pointillée',image:'salamandre'},{titre:'ÉPINE — LYRA',image:'epineGatefold'},{titre:'Saint-Gervais Mont Blanc',image:'saintGervais'}])}
      </nav>
      <div class="salamandre-centre" role="img" aria-label="Salamandre en pointillisme, symbole d'Ennaamex" style="--salamandre:url('${img('salamandre')}')"></div>
      <aside class="qui-je-suis">
        <div class="profil-entete">
          <img draggable="false" class="photo-cercle" src="${img('portrait')}" alt="Portrait de Marie-Emilie Champion" width="96" height="96">
          <div>
            <p class="nom">Marie-Emilie Champion</p>
            <p class="role">Brand Content Manager et graphiste</p>
          </div>
        </div>
        <p class="presentation">Je suis Brand Content Manager et graphiste. Je crée des univers print, web et photographie, ainsi que des vidéos courtes pensées pour les réseaux sociaux. Mon terrain, ce sont les contenus qui vivent sur les plateformes, à travers des projets personnels, de cours et en entreprise.</p>
        <p class="presentation">J’apporte aussi un regard stratégique sur la création et la diffusion de contenus.<br>Annecy, bientôt Lyon.</p>
      </aside>
      <a class="phrase" href="#/realisations">Sublimer vos idées à travers des univers uniques <span class="fleche" aria-hidden="true">→</span></a>
    </section>
`;
  if(matchMedia('(hover:none)').matches){
    main.querySelectorAll('.dossier-wrap').forEach(w=>{
      w.querySelector('.dossier-apple').addEventListener('click',e=>{
        if(!w.classList.contains('apercu-ouvert')){
          e.preventDefault();
          main.querySelectorAll('.dossier-wrap.apercu-ouvert').forEach(x=>x.classList.remove('apercu-ouvert'));
          w.classList.add('apercu-ouvert');
        }
      });
    });
    main.addEventListener('click',e=>{
      if(!e.target.closest('.dossier-wrap'))main.querySelectorAll('.dossier-wrap.apercu-ouvert').forEach(x=>x.classList.remove('apercu-ouvert'));
    });
  }
}
function grilleProjets(projets){
  if(!projets.length)return '<p class="rea-vide">Contenu à venir.</p>';
  return `<div class="rea-grille">${projets.map((pr,i)=>{
    const cats=pr.categories.map(slug=>CATEGORIES.find(c=>c.slug===slug)?.titre).filter(Boolean).join(' · ');
    const meta=[cats,pr.contexte!=='À confirmer'?pr.contexte:''].filter(Boolean).join(' — ');
    return `<a class="rea-carte apparait" style="animation-delay:${i*.07}s" href="#/projet/${pr.slug}" aria-label="Ouvrir le projet ${pr.titre}">
      <span class="rea-image"><img draggable="false" data-image="${couverture(pr)}" src="${img(couverture(pr))}" alt="${pr.titre}" loading="lazy"></span>
      <span class="rea-titre">${pr.titre}</span>
      ${meta?`<span class="rea-meta">${meta}</span>`:''}
    </a>`}).join('')}</div>`;
}
function pageRealisations(categorie='tous',contexte='Tous'){
  const filtres=[{slug:'tous',titre:'Tous'},...CATEGORIES];
  const contextes=['Tous','Personnel','Cours','Entreprise'];
  let projets=categorie==='tous'?PROJETS:projetsDe(categorie);
  if(contexte!=='Tous')projets=projets.filter(pr=>pr.contexte===contexte);
  const titre=categorie==='tous'?'Réalisations':(CATEGORIES.find(c=>c.slug===categorie)?.titre||'Réalisations');
  main.innerHTML=`<div class="page-rea">
    <h1 class="rea-h1 apparait">${titre}</h1>
    <div class="rea-filtres" role="group" aria-label="Filtrer par catégorie">
      ${filtres.map(c=>`<button class="${c.slug===categorie?'actif':''}" data-cat="${c.slug}">${c.titre}</button>`).join('')}
    </div>
    <div class="rea-filtres rea-contextes" role="group" aria-label="Filtrer par contexte">
      ${contextes.map(x=>`<button class="${x===contexte?'actif':''}" data-ctx="${x}">${x}</button>`).join('')}
    </div>
    ${grilleProjets(projets)}
  </div>`;
  main.querySelectorAll('[data-cat]').forEach(b=>b.addEventListener('click',()=>pageRealisations(b.dataset.cat,contexte)));
  main.querySelectorAll('[data-ctx]').forEach(b=>b.addEventListener('click',()=>pageRealisations(categorie,b.dataset.ctx)));
}
function pageCategorie(slug){
  if(!CATEGORIES.some(c=>c.slug===slug))return page404();
  pageRealisations(slug);
}
function pageProjet(slug){
  const pr=PROJETS.find(x=>x.slug===slug);
  if(!pr)return page404();
  const cat=CATEGORIES.find(c=>c.slug===pr.categories[0]);
  main.innerHTML=layout(`<div class="wrap">
    <a class="retour" href="#/categorie/${cat.slug}">← ${cat.titre}</a>
    <section class="projet-entete">
      <span class="tag apparait">Dossier projet</span>
      <h1 class="apparait" style="animation-delay:.1s">${pr.titre}</h1>
      <p class="soustitre apparait" style="animation-delay:.2s">${pr.description}</p>
      <p class="projet-meta"><span class="contexte">${pr.contexte}</span>
      ${pr.apercu?'<span class="apercu">Prévisualisation</span>':''}${mockupAFaire(pr)?'<span class="mockup-manquant">Mockup à faire</span>':''}</p>
    </section>
    <div class="galerie-projet">${pr.visuels.map((v,i)=>`
      <figure class="apparait" style="animation-delay:${i*.08}s">
        <button class="galerie-ouvrir" type="button" data-visionneuse="${i}" aria-label="Agrandir l’image : ${v.legende}">
          <img draggable="false" data-image="${v.image}" src="${img(v.image)}" alt="${pr.titre} — ${v.legende}" loading="lazy" decoding="async">
        </button>
        <figcaption>${v.legende}${v.mockup===false?' <span class="mockup-manquant">Mockup à faire</span>':''}</figcaption>
      </figure>`).join('')}
    </div>
  </div>`);
  document.querySelectorAll('.pills a').forEach(a=>a.classList.toggle('actif',a.dataset.slug===cat.slug));
  main.querySelectorAll('[data-visionneuse]').forEach(b=>{
    b.addEventListener('click',()=>ouvrirVisionneuse(pr,Number(b.dataset.visionneuse),b));
    b.addEventListener('mouseenter',()=>chargerHDProjet(pr),{once:true});
    b.addEventListener('focus',()=>chargerHDProjet(pr),{once:true});
  });
  chargerVisuels('projet',pr.slug).then(()=>{
    main.querySelectorAll('img[data-image]').forEach(im=>{const src=img(im.dataset.image);if(src&&im.getAttribute('src')!==src)im.src=src;});
  });
}

/* Visionneuse plein écran des visuels de projet + protection anti-téléchargement direct */
let visionneuse=null, visionneuseProjet=null, visionneuseIndex=0, visionneuseDeclencheur=null;
function creerVisionneuse(){
  if(visionneuse)return visionneuse;
  visionneuse=document.createElement('div');
  visionneuse.className='visionneuse';
  visionneuse.hidden=true;
  visionneuse.setAttribute('role','dialog');
  visionneuse.setAttribute('aria-modal','true');
  visionneuse.setAttribute('aria-label','Visionneuse image en grand');
  visionneuse.innerHTML=`
    <button class="visionneuse-fermer" type="button" aria-label="Fermer la visionneuse">×</button>
    <button class="visionneuse-nav visionneuse-prec" type="button" aria-label="Image précédente">‹</button>
    <figure class="visionneuse-figure">
      <img class="visionneuse-image" draggable="false" alt="">
      <figcaption class="visionneuse-legende"></figcaption>
    </figure>
    <button class="visionneuse-nav visionneuse-suiv" type="button" aria-label="Image suivante">›</button>`;
  document.body.appendChild(visionneuse);
  visionneuse.querySelector('.visionneuse-fermer').addEventListener('click',fermerVisionneuse);
  visionneuse.querySelector('.visionneuse-prec').addEventListener('click',()=>naviguerVisionneuse(-1));
  visionneuse.querySelector('.visionneuse-suiv').addEventListener('click',()=>naviguerVisionneuse(1));
  visionneuse.addEventListener('click',e=>{
    if(e.target===visionneuse||e.target.classList.contains('visionneuse-figure'))fermerVisionneuse();
  });
  let toucheX=null;
  visionneuse.addEventListener('touchstart',e=>{toucheX=e.changedTouches[0].clientX},{passive:true});
  visionneuse.addEventListener('touchend',e=>{
    if(toucheX===null)return;
    const dx=e.changedTouches[0].clientX-toucheX;
    if(Math.abs(dx)>48)naviguerVisionneuse(dx<0?1:-1);
    toucheX=null;
  },{passive:true});
  return visionneuse;
}
function majVisionneuse(){
  const v=visionneuseProjet.visuels[visionneuseIndex];
  const image=visionneuse.querySelector('.visionneuse-image');
  image.src=img(v.image);
  const projetAffiche=visionneuseProjet,indexAffiche=visionneuseIndex;
  chargerHDProjet(projetAffiche).then(()=>{
    const hd=window.IMAGES_HD&&window.IMAGES_HD[v.image];
    if(hd&&visionneuseProjet===projetAffiche&&visionneuseIndex===indexAffiche&&!visionneuse.hidden)image.src=hd;
  });
  image.alt=visionneuseProjet.titre+' — '+v.legende;
  const total=visionneuseProjet.visuels.length;
  visionneuse.querySelector('.visionneuse-legende').textContent=
    visionneuseProjet.titre+' — '+v.legende+(total>1?'  ·  '+(visionneuseIndex+1)+' / '+total:'');
  visionneuse.querySelector('.visionneuse-prec').hidden=total<2;
  visionneuse.querySelector('.visionneuse-suiv').hidden=total<2;
}
function ouvrirVisionneuse(pr,index,declencheur){
  creerVisionneuse();
  visionneuseProjet=pr;
  visionneuseIndex=index;
  visionneuseDeclencheur=declencheur||document.activeElement;
  majVisionneuse();
  visionneuse.hidden=false;
  document.body.classList.add('visionneuse-ouverte');
  requestAnimationFrame(()=>visionneuse.classList.add('visible'));
  visionneuse.querySelector('.visionneuse-fermer').focus();
}
function fermerVisionneuse(){
  if(!visionneuse||visionneuse.hidden)return;
  visionneuse.classList.remove('visible');
  visionneuse.hidden=true;
  document.body.classList.remove('visionneuse-ouverte');
  if(visionneuseDeclencheur&&document.contains(visionneuseDeclencheur))visionneuseDeclencheur.focus();
}
function naviguerVisionneuse(sens){
  if(!visionneuseProjet)return;
  const total=visionneuseProjet.visuels.length;
  visionneuseIndex=(visionneuseIndex+sens+total)%total;
  majVisionneuse();
}
addEventListener('keydown',e=>{
  if(!visionneuse||visionneuse.hidden)return;
  if(e.key==='Escape'){e.preventDefault();fermerVisionneuse();}
  else if(e.key==='ArrowLeft'){e.preventDefault();naviguerVisionneuse(-1);}
  else if(e.key==='ArrowRight'){e.preventDefault();naviguerVisionneuse(1);}
  else if(e.key==='Tab'){
    const boutons=[...visionneuse.querySelectorAll('button:not([hidden])')];
    if(!boutons.length)return;
    const premier=boutons[0],dernier=boutons[boutons.length-1];
    if(e.shiftKey&&document.activeElement===premier){e.preventDefault();dernier.focus();}
    else if(!e.shiftKey&&document.activeElement===dernier){e.preventDefault();premier.focus();}
  }
});
/* Pas de téléchargement direct : ni clic droit, ni glisser-déposer sur les visuels.
   L'accès clavier (Tab, Entrée, flèches, Échap) reste entièrement fonctionnel. */
const estVisuelProtege=t=>t instanceof Element&&!!t.closest('img,.salamandre-centre,.visionneuse-image');
document.addEventListener('contextmenu',e=>{if(estVisuelProtege(e.target))e.preventDefault();});
document.addEventListener('dragstart',e=>{if(estVisuelProtege(e.target))e.preventDefault();});
document.addEventListener('selectstart',e=>{if(estVisuelProtege(e.target))e.preventDefault();});

function pageAPropos(){
  main.innerHTML=layout(`<div class="wrap">
    <span class="tag apparait">À propos</span>
    <h1 class="apparait" style="animation-delay:.1s">Brand Content Manager et graphiste, collectionneuse d'univers.</h1>
    <div class="texte apparait" style="animation-delay:.2s">
      <p>Je m'appelle Marie-Emilie Champion, Ennaamex comme nom de créatrice. En bachelor création numérique à MyDigitalSchool, je crée des univers print, web et photographie, ainsi que des vidéos courtes pensées pour les réseaux sociaux. Mon terrain, ce sont les contenus qui vivent sur les plateformes.</p>
      <p>Basée à Annecy, bientôt à Lyon, je cherche une alternance où mettre cette polyvalence au service d'une équipe. Ma salamandre en pointillisme est ma signature : un animal qui traverse le feu sans brûler.</p>
      <p><em>Texte à personnaliser avec tes mots.</em></p>
    </div>
    <div class="contextes">
      <div class="contexte-carte"><h3>Personnel</h3><p>Expérimentations, séries photo et objets faits main, pour garder la main libre.</p></div>
      <div class="contexte-carte"><h3>Cours</h3><p>Projets de bachelor menés jusqu'à l'impression et la présentation orale.</p></div>
      <div class="contexte-carte"><h3>Entreprise</h3><p>Communication et graphisme en contexte réel, avec de vraies contraintes.</p></div>
    </div>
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
      <p style="color:var(--gray);font-size:15px">Réponse sous 2 jours ouvrés en général. Ce formulaire ne collecte ni n’envoie de données depuis le site : il prépare un e-mail dans ton application de messagerie, et rien n’est transmis tant que tu ne l’envoies pas toi-même.</p>
    </form>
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
      <p><strong>Cookies et confidentialité :</strong> ce site n’utilise aucun cookie de suivi, de publicité ou de mesure d’audience, et aucun outil de suivi tiers. Il utilise seulement le stockage local de votre navigateur pour mémoriser votre choix d’accepter ou de refuser, afin de ne pas vous le redemander. Si vous acceptez, il mémorise aussi votre préférence de thème clair ou sombre ; si vous refusez, ce thème n’est pas mémorisé. Ces informations restent dans votre navigateur jusqu’à ce que vous modifiiez votre choix ou effaciez les données du site.</p>
      <p><button class="btn-consentement" id="modifier-consentement" type="button">Modifier mon choix cookies</button></p>
      <p><strong>Formulaire de contact :</strong> les informations saisies (nom, e-mail, service recherché, budget et détails du projet) servent uniquement à préparer un e-mail dans votre application de messagerie. Le site ne les reçoit pas, ne les stocke pas et ne les transmet pas. Elles ne sont envoyées que si vous envoyez vous-même cet e-mail depuis votre application.</p>
      <p><strong>Données techniques :</strong> l’hébergeur GitHub Pages peut traiter les données techniques nécessaires à l’affichage et à la sécurité du site, selon sa propre politique de confidentialité.</p>
      <p><em>À compléter : adresse e-mail de contact et, le cas échéant, numéro SIRET.</em></p>
    </div>
  </div>`);
  document.getElementById('modifier-consentement').addEventListener('click',()=>afficherBandeauConsentement(true));
}
function page404(){
  main.innerHTML=layout(`<div class="wrap centre">
    <span class="tag">404</span><h1>Page introuvable</h1>
    <p class="soustitre">Cette page n'existe pas, mais les dossiers, eux, sont bien là.</p>
    <p style="margin-top:34px"><a class="btn-contact" href="#/">Retour à l'accueil</a></p>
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
  else if(page==='projet')pageProjet(arg);
  else if(page==='a-propos')pageAPropos();
  else if(page==='contact')pageContact();
  else if(page==='mentions-legales')pageMentions();
  else page404();
  document.querySelectorAll('.pills a').forEach(a=>a.classList.toggle('actif',page==='categorie'&&a.dataset.slug===arg));
  window.scrollTo(0,0);
}


/* Header : fond du background dès qu'on descend, transparent en haut */
const headerEl=document.querySelector('.header');
let headerTick=false;
function majHeader(){
  headerEl.classList.toggle('header-scroll',window.scrollY>8);
  headerTick=false;
}
addEventListener('scroll',()=>{if(!headerTick){headerTick=true;requestAnimationFrame(majHeader)}},{passive:true});
majHeader();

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
document.getElementById('footer-site').innerHTML=footerSite();
document.getElementById('footer-cookies').addEventListener('click',()=>afficherBandeauConsentement(true));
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
  try{if(localStorage.getItem('ennaamex-consentement')==='accepte')localStorage.setItem('ennaamex-theme',t)}catch(e){}
});


/* Bandeau cookies et confidentialité : aucun suivi, avant comme après le choix.
   Le seul stockage local est le choix lui-même, plus le thème si accepté. */
const CLE_CONSENTEMENT='ennaamex-consentement';
function choixConsentement(){
  try{const choix=localStorage.getItem(CLE_CONSENTEMENT);return choix==='accepte'||choix==='refuse'?choix:null}catch(e){return null}
}
function enregistrerConsentement(choix){
  try{
    localStorage.setItem(CLE_CONSENTEMENT,choix);
    if(choix==='accepte'){
      const theme=localStorage.getItem('ennaamex-theme');
      if(theme==='dark'||theme==='light')appliquerTheme(theme);
      else localStorage.setItem('ennaamex-theme',document.documentElement.dataset.theme);
    }else{
      localStorage.removeItem('ennaamex-theme');
    }
  }catch(e){}
  document.getElementById('bandeau-consentement')?.remove();
}
function afficherBandeauConsentement(force=false){
  document.getElementById('bandeau-consentement')?.remove();
  if(!force&&choixConsentement())return;
  const bandeau=document.createElement('section');
  bandeau.id='bandeau-consentement';
  bandeau.className='bandeau-consentement';
  bandeau.setAttribute('role','region');
  bandeau.setAttribute('aria-label','Cookies et confidentialité');
  bandeau.setAttribute('aria-describedby','texte-consentement');
  bandeau.tabIndex=-1;
  bandeau.innerHTML=`
    <h2>Cookies et confidentialité</h2>
    <p id="texte-consentement">Ce site n’utilise aucun cookie de suivi ou de publicité. Avec ton accord, il mémorise seulement ton choix de thème clair ou sombre dans ton navigateur. Ton choix d’accepter ou de refuser est lui aussi mémorisé pour ne pas te le redemander. Le formulaire de contact ne collecte ni n’envoie de données depuis ce site : il prépare un e-mail dans ton application de messagerie. <a href="#/mentions-legales">Mentions légales et confidentialité</a></p>
    <div class="consentement-actions">
      <button type="button" data-consentement="refuse">Refuser</button>
      <button type="button" data-consentement="accepte">Accepter</button>
    </div>`;
  bandeau.querySelectorAll('[data-consentement]').forEach(bouton=>{
    bouton.addEventListener('click',()=>enregistrerConsentement(bouton.dataset.consentement));
  });
  document.body.appendChild(bandeau);
  if(force)bandeau.focus({preventScroll:true});
}
afficherBandeauConsentement();
