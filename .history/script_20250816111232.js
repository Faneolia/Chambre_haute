    // -----------------------------------------
    // CONFIGURATION
    // -----------------------------------------
    const WHATSAPP_INVITE_LINK = "https://wa.me/message/XXXXXXXXXXXXXXX"; // ⚠️ Remplacez par votre lien d'invitation WhatsApp

    // Données d'exemple (remplacez par vos contenus réels)
    const DATA = {
      prieres: [
        { id: 1, titre: "Prière pour la famille", theme: "Famille", extrait: "Seigneur, nous te confions notre foyer…", contenu: `Père, au nom de Jésus, nous remettons notre famille entre tes mains. Étends ta protection, restaure l'amour, donne la sagesse aux parents et la paix aux enfants. Que ton Esprit remplisse notre maison. Amen.` },
        { id: 2, titre: "Prière de guérison", theme: "Guérison", extrait: "Dieu qui guérit, pose ta main…", contenu: `Seigneur, tu es Jéhovah-Rapha. Nous te demandons la guérison du corps, de l'âme et de l'esprit. Que ta puissance soit manifestée et que ton nom soit glorifié. Amen.` },
        { id: 3, titre: "Prière de protection", theme: "Protection", extrait: "L'Éternel est mon refuge…", contenu: `Sous tes ailes, nous sommes en sécurité. Garde-nous du mal, des pièges et des attaques. Envoie tes anges autour de nous. Amen.` },
        { id: 4, titre: "Prière pour la sagesse", theme: "Sagesse", extrait: "Donne-nous un cœur sage…", contenu: `Seigneur, accorde-nous la sagesse d'en haut pour nos décisions quotidiennes. Ouvre nos yeux et nos oreilles à ta Parole. Amen.` },
        { id: 5, titre: "Prière du matin", theme: "Foi", extrait: "Merci pour ce nouveau jour…", contenu: `Merci, Père, pour le souffle de vie. Conduis nos pas, garde nos cœurs, et fais de nous des instruments de paix aujourd'hui. Amen.` },
      ],
      temoignages: [
        { id: 11, titre: "Guéri après la prière", auteur: "Prisca M.", extrait: "Après plusieurs semaines de douleurs…", contenu: `Après la prière collective, la douleur a disparu et les examens ont confirmé la guérison. Gloire à Dieu !` },
        { id: 12, titre: "Restauration dans le couple", auteur: "Arnaud & Clémence", extrait: "Nous étions au bord de la rupture…", contenu: `Dieu a renouvelé notre amour et nous a donné la force de pardonner. Notre famille est restaurée.` },
        { id: 13, titre: "Un emploi inespéré", auteur: "Gildas N.", extrait: "Je cherchais un travail depuis des mois…", contenu: `Le Seigneur a ouvert une porte au moment où j'allais abandonner. Je rends grâce pour cet emploi.` },
      ],
      enseignements: [
        { id: 21, titre: "Persévérer dans la prière", categorie: "Prière", extrait: "Pourquoi et comment persévérer…", contenu: `La persévérance dans la prière n'est pas répéter des mots, mais demeurer en Christ. Étudions Luc 18 et Jacques 5…` },
        { id: 22, titre: "La foi qui agit", categorie: "Foi", extrait: "Une foi vivante produit des œuvres…", contenu: `La foi véritable se voit dans l'obéissance. Hébreux 11 illustre des héros dont la foi s'exprime par des actes…` },
        { id: 23, titre: "Éduquer selon la Parole", categorie: "Famille", extrait: "Transmettre la foi aux enfants…", contenu: `Deutéronome 6 nous montre la responsabilité des parents d'enseigner diligemment la Parole au quotidien…` },
        { id: 24, titre: "Marcher en disciple", categorie: "Discipulat", extrait: "Le coût et la joie du discipulat…", contenu: `Être disciple, c'est suivre Jésus de près, renoncer à soi-même et porter sa croix (Luc 9:23)…` },
      ],
      ouvrages: [
        { id: 31, titre: "Guide de prière quotidienne", type: "Guide", auteur: "Collectif", extrait: "Un parcours de 30 jours…", lien: "#", contenu: `Un guide structuré avec passages bibliques, sujets journaliers et espaces de notes.` },
        { id: 32, titre: "Étude de l'Épître de Jacques", type: "Livre PDF", auteur: "P. A. M.", extrait: "Une étude inductive…", lien: "#", contenu: `Téléchargez le PDF pour approfondir les thèmes de la foi et des œuvres.` },
        { id: 33, titre: "Psaumes en audio", type: "Audio", auteur: "Narration", extrait: "Écoutez les Psaumes…", lien: "#", contenu: `Une sélection de Psaumes lus pour la méditation et la prière.` },
      ]
    };

    // -----------------------------------------
    // ROUTAGE SIMPLE (SPA par hash)
    // -----------------------------------------
    const routes = Array.from(document.querySelectorAll('[data-route]'));
    const tabs = Array.from(document.querySelectorAll('[data-link].tab, [data-link].cta'));

    function setActive(hash){
      const target = (hash || location.hash || '#accueil').replace('#','');
      routes.forEach(sec => sec.id === target ? sec.classList.remove('hidden') : sec.classList.add('hidden'));
      tabs.forEach(t => {
        const isActive = t.getAttribute('href').replace('#','') === target;
        if(isActive){ t.setAttribute('aria-current','page'); } else { t.removeAttribute('aria-current'); }
      });
      // Focus main for accessibilité
      document.getElementById('app').focus({preventScroll:false});
    }

    window.addEventListener('hashchange', () => setActive(location.hash));
    setActive(location.hash);

    // -----------------------------------------
    // REMPLISSAGE DES LISTES + FILTRES
    // -----------------------------------------
    const year = document.getElementById('year');
    year.textContent = new Date().getFullYear();

    // WhatsApp CTA
    const whats = document.getElementById('whatsLink');
    whats.href = WHATSAPP_INVITE_LINK;

    // Helpers
    const el = (tag, cls, html) => { const e = document.createElement(tag); if(cls) e.className = cls; if(html) e.innerHTML = html; return e; };

    // PRIÈRES
    const prList = document.getElementById('list-prieres');
    const prSearch = document.getElementById('search-prieres');
    const prFilter = document.getElementById('filter-prieres');
    const themes = [...new Set(DATA.prieres.map(p => p.theme))].sort();
    themes.forEach(t => prFilter.appendChild(new Option(t, t)));

    function renderPrieres(){
      const q = prSearch.value.toLowerCase().trim();
      const f = prFilter.value;
      prList.innerHTML = '';
      DATA.prieres
        .filter(p => (!f || p.theme === f))
        .filter(p => !q || [p.titre, p.theme, p.extrait, p.contenu].join(' ').toLowerCase().includes(q))
        .forEach(p => {
          const card = el('article','card col-4');
          card.appendChild(el('h4','',p.titre));
          const meta = el('div','meta');
          meta.appendChild(el('span','chip',p.theme));
          card.appendChild(meta);
          card.appendChild(el('p','',p.extrait));
          const actions = el('div','actions');
          const read = el('a','btn primary','Lire la prière'); read.href = '#'; read.addEventListener('click', (e)=>{e.preventDefault(); openReader(p.titre, `Thème : ${p.theme}`, p.contenu)});
          actions.appendChild(read);
          card.appendChild(actions);
          prList.appendChild(card);
        });
    }
    prSearch.addEventListener('input', renderPrieres);
    prFilter.addEventListener('change', renderPrieres);
    renderPrieres();

    // TÉMOIGNAGES
    const teList = document.getElementById('list-temoignages');
    const teSearch = document.getElementById('search-temoignages');
    function renderTemoignages(){
      const q = teSearch.value.toLowerCase().trim();
      teList.innerHTML = '';
      DATA.temoignages
        .filter(t => !q || [t.titre, t.auteur, t.extrait, t.contenu].join(' ').toLowerCase().includes(q))
        .forEach(t => {
          const card = el('article','card col-4');
          card.appendChild(el('h4','',t.titre));
          card.appendChild(el('p','meta',`Par ${t.auteur}`));
          card.appendChild(el('p','',t.extrait));
          const actions = el('div','actions');
          const read = el('a','btn primary','Lire le témoignage'); read.href = '#'; read.addEventListener('click', (e)=>{e.preventDefault(); openReader(t.titre, `Auteur : ${t.auteur}`, t.contenu)});
          actions.appendChild(read);
          teList.appendChild(card);
          card.appendChild(actions);
        });
    }
    teSearch.addEventListener('input', renderTemoignages);
    renderTemoignages();

    // ENSEIGNEMENTS
    const enList = document.getElementById('list-enseignements');
    const enSearch = document.getElementById('search-enseignements');
    const enFilter = document.getElementById('filter-enseignements');
    function renderEnseignements(){
      const q = enSearch.value.toLowerCase().trim();
      const f = enFilter.value;
      enList.innerHTML = '';
      DATA.enseignements
        .filter(e => (!f || e.categorie === f))
        .filter(e => !q || [e.titre, e.categorie, e.extrait, e.contenu].join(' ').toLowerCase().includes(q))
        .forEach(e => {
          const card = el('article','card col-6');
          card.appendChild(el('h4','',e.titre));
          const meta = el('div','meta'); meta.appendChild(el('span','chip', e.categorie)); card.appendChild(meta);
          card.appendChild(el('p','',e.extrait));
          const actions = el('div','actions');
          const read = el('a','btn primary','Lire l\'enseignement'); read.href = '#'; read.addEventListener('click', (ev)=>{ev.preventDefault(); openReader(e.titre, `Catégorie : ${e.categorie}`, e.contenu)});
          actions.appendChild(read);
          enList.appendChild(card);
          card.appendChild(actions);
        });
    }
    enSearch.addEventListener('input', renderEnseignements);
    enFilter.addEventListener('change', renderEnseignements);
    renderEnseignements();

    // OUVRAGES
    const ovList = document.getElementById('list-ouvrages');
    const ovSearch = document.getElementById('search-ouvrages');
    const ovFilter = document.getElementById('filter-ouvrages');
    function renderOuvrages(){
      const q = ovSearch.value.toLowerCase().trim();
      const f = ovFilter.value;
      ovList.innerHTML = '';
      DATA.ouvrages
        .filter(o => (!f || o.type === f))
        .filter(o => !q || [o.titre, o.type, o.auteur, o.extrait, o.contenu].join(' ').toLowerCase().includes(q))
        .forEach(o => {
          const card = el('article','card col-4');
          card.appendChild(el('h4','',o.titre));
          const meta = el('div','meta');
          meta.appendChild(el('span','chip', o.type));
          meta.appendChild(el('span','', `Par ${o.auteur}`));
          card.appendChild(meta);
          card.appendChild(el('p','',o.extrait));
          const actions = el('div','actions');
          const read = el('a','btn','Détails'); read.href = '#'; read.addEventListener('click', (e)=>{e.preventDefault(); openReader(o.titre, `${o.type} — Auteur : ${o.auteur}`, `${o.contenu}${o.lien && o.lien !== '#' ? `<div style=\"margin-top:12px\"><a class=\"btn primary\" href=\"${o.lien}\" target=\"_blank\" rel=\"noopener\">Ouvrir / Télécharger</a></div>` : ''}`)});
          const go = el('a','btn primary','Ouvrir'); go.href = o.lien || '#'; go.target = '_blank'; go.rel = 'noopener';
          actions.appendChild(read);
          actions.appendChild(go);
          card.appendChild(actions);
          ovList.appendChild(card);
        });
    }
    ovSearch.addEventListener('input', renderOuvrages);
    ovFilter.addEventListener('change', renderOuvrages);
    renderOuvrages();

    // -----------------------------------------
    // LECTEUR (MODALE)
    // -----------------------------------------
    const dlg = document.getElementById('reader');
    const rTitle = document.getElementById('reader-title');
    const rMeta  = document.getElementById('reader-meta');
    const rBody  = document.getElementById('reader-content');
    document.querySelector('[data-close]').addEventListener('click', ()=> dlg.close());

    function openReader(titre, meta, contenu){
      rTitle.textContent = titre;
      rMeta.textContent = meta;
      rBody.innerHTML = `<p>${contenu.replace(/\n/g,'</p><p>')}</p>`;
      if(typeof dlg.showModal === 'function'){ dlg.showModal(); }
      else { alert(`${titre}\n\n${meta}\n\n${contenu}`); }
    }

    // Accessibilité : fermer modale avec ESC
    window.addEventListener('keydown', (e)=>{
      if(e.key === 'Escape' && dlg.open) dlg.close();
    });
// Paiement PayPal
function payWithPayPal(bookName, price) {
  window.location.href = `https://www.paypal.com/cgi-bin/webscr?cmd=_xclick&business=votre-email@paypal.com&item_name=${bookName}&amount=${price}&currency_code=EUR`;
}

// Affichage QR code Mobile Money
function showMobileMoneyQR(provider) {
  const qrContainer = document.getElementById('qr-code-container');
  let qrUrl = '';

  if(provider === 'Airtel') {
    qrUrl = 'images/airtel-qr.png';
  } else if(provider === 'Moov') {
    qrUrl = 'images/moov-qr.png';
  }

  qrContainer.innerHTML = `<img src="${qrUrl}" alt="${provider} Money QR">`;
}

// Newsletter
document.getElementById('newsletter-form')?.addEventListener('submit', function(e){
  e.preventDefault();
  const email = e.target.querySelector('input').value;
  document.getElementById('newsletter-message').textContent = `Merci ${email}, vous êtes abonné !`;
  e.target.reset();
});
