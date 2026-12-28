{
/* Ein Skript für beide Fassungen: EN ist die englische Seite unter /en/, Begriffe laut Wortliste des Spiels. */
const EN = document.documentElement.lang === 'en', BILD = EN ? '../bild/' : 'bild/', $ = i => document.getElementById(i);
const VOLK = EN ? { m: 'Humans', u: 'Undead', e: 'Elves', f: 'Ashborn' } : { m: 'Menschen', u: 'Untote', e: 'Elfen', f: 'Aschgeborene' };
const WORT = EN
  ? { leben: 'Health', angriff: 'Attack', kostet: 'Costs', akt: 'Act', mail: 'Please check your email address.', haken: 'Please tick the box first.', moment: 'One moment ...', gesendet: 'Almost there! We sent you an email. Tap the button in it and you are in. Nothing there? Check your spam folder too.', zuviel: 'Too many sign-ups right now. Please try again tomorrow.', fehler: 'That didn\'t work. Please try again in a moment.' }
  : { leben: 'Leben', angriff: 'Angriff', kostet: 'Kostet', akt: 'Akt', mail: 'Schau bitte noch einmal auf deine E-Mail-Adresse.', haken: 'Setz bitte noch das Häkchen.', moment: 'Einen Moment ...', gesendet: 'Fast geschafft! Wir haben dir eine Mail geschickt. Tipp dort auf den Knopf, dann bist du dabei. Nichts da? Schau auch im Spam-Ordner nach.', zuviel: 'Gerade gab es zu viele Anmeldungen. Versuch es bitte morgen noch einmal.', fehler: 'Das hat nicht geklappt. Versuch es bitte gleich noch einmal.' };

/* Hinweis auf die andere Sprache, nur nach dem Browser und ohne etwas zu speichern. Wer gerade selbst gewechselt hat, sieht ihn nicht. */
const deutsch = /^de\b/i.test(navigator.language || '');
if (deutsch === EN && !document.referrer.startsWith(location.origin)) $('hinweis').hidden = false;
$('hinweis-zu').addEventListener('click', () => { $('hinweis').hidden = true; });

/* Avatare: Werte wie im Spiel */
const AVATARE = EN ? [
  ['h1', 'm', 'Aldric of Highwatch', 22, 2, 'Oath', 'Give a friendly creature Shield.'],
  ['h2', 'm', 'Abbess Seraphe', 20, 1, 'Blessing', 'Fully heal a friendly creature. It gains +1 Health.'],
  ['h3', 'u', 'Morvane, Queen of Graves', 18, 1, 'Tribute', 'Sacrifice a friendly creature. Draw 1 card and deal 1 damage to the enemy avatar.'],
  ['h4', 'u', 'Veyrat the Hollow', 22, 3, 'No End', 'Give a friendly creature Undying.'],
  ['h5', 'e', 'Ilveth Stormstring', 18, 2, 'Onward!', 'A friendly creature can move again, even after attacking.'],
  ['h6', 'e', 'Thalorin Stagcrown', 20, 3, 'Take Root', 'You can place 1 more land this turn.'],
  ['h7', 'f', 'Varkan', 20, 2, 'Brand', 'Give an enemy creature Burn 2.'],
  ['h8', 'f', 'Ysmera, Dragon\'s Daughter', 19, 1, 'Bloodfire', 'Give a friendly creature +2 Attack and deal 1 damage to it.'],
] : [
  ['h1', 'm', 'Aldric von Hochwacht', 22, 2, 'Schwur', 'Ein eigenes Wesen erhält Schild.'],
  ['h2', 'm', 'Äbtissin Seraphe', 20, 1, 'Segen', 'Heile ein eigenes Wesen voll. Es erhält +1 Leben.'],
  ['h3', 'u', 'Morvane, Königin der Gräber', 18, 1, 'Tribut', 'Opfere ein eigenes Wesen. Zieh 1 Karte und füge dem gegnerischen Avatar 1 Schaden zu.'],
  ['h4', 'u', 'Veyrat der Hohle', 22, 3, 'Kein Ende', 'Ein eigenes Wesen erhält Wiederkehr.'],
  ['h5', 'e', 'Ilveth Sturmsehne', 18, 2, 'Weiter!', 'Ein eigenes Wesen darf noch einmal ziehen, auch nach einem Angriff.'],
  ['h6', 'e', 'Thalorin Hirschkrone', 20, 3, 'Wurzeln schlagen', 'Leg in diesem Zug 1 weiteres Land.'],
  ['h7', 'f', 'Varkan', 20, 2, 'Brandmal', 'Ein Gegner erhält Brand 2.'],
  ['h8', 'f', 'Ysmera Drachentochter', 19, 1, 'Blutfeuer', 'Ein eigenes Wesen erhält +2 Angriff und erleidet 1 Schaden.'],
];
$('wahl').innerHTML = AVATARE.map(([id, v, n], i) => `<button type="button" class="${v}" id="av-${id}" aria-pressed="${!i}" aria-label="${n}"><img src="${BILD}${id}.webp" alt=""></button>`).join('');
const zeig = i => {
  const [id, v, n, leben, c, kraft, text] = AVATARE[i], b = $('av-bild');
  $('avatare').dataset.volk = v; b.src = `${BILD}${id}.webp`; b.alt = n; b.style.animation = 'none'; b.offsetWidth; b.style.animation = '';
  $('av-name').textContent = n; $('av-zeile').textContent = `${VOLK[v]}, ${leben} ${WORT.leben}`; $('av-kosten').textContent = c; $('av-kraft').textContent = kraft; $('av-text').textContent = text;
  [...$('wahl').children].forEach((k, j) => k.setAttribute('aria-pressed', j === i));
};
[...$('wahl').children].forEach((k, i) => k.addEventListener('click', () => zeig(i)));

/* Beispielkarten: Kosten, Angriff, Leben und Text wie im Katalog */
const KARTEN = EN ? [
  ['m17', 'm', 'Cavalry Captain', 6, 4, 6, 'Gallop. Your other Riders have +1 Attack.'],
  ['u12', 'u', 'Necromancer', 4, 2, 3, 'Arrival: Summon 2 Skeletons (1/1).'],
  ['f13', 'f', 'Dragon Priestess', 3, 3, 4, 'Arrival: Draw a Dragon from your deck.'],
  ['e14', 'e', 'Falconer', 3, 2, 2, 'Arrival: Summon 1 Hunting Falcon (1/1, Flying).'],
  ['n09', 'n', 'Assassin', 4, 2, 2, 'Stealth, Poison.'],
  ['u08', 'u', 'Bone Knight', 5, 4, 2, 'Gallop, Undying.'],
  ['f15', 'f', 'Volcano Smith', 4, 2, 5, 'Arrival: Give adjacent friendly creatures +2 Attack.'],
  ['e10', 'e', 'Moon Priestess', 3, 2, 5, 'Turn End: Heal adjacent friendly creatures for 2.'],
  ['m01', 'm', 'Gatekeeper', 1, 1, 2, 'Guard.'],
  ['n23', 'n', 'Captain Brannoc', 6, 4, 4, 'Arrival: Summon 2 Hirelings (2/2).'],
] : [
  ['m17', 'm', 'Rittmeister', 6, 4, 6, 'Ritt. Andere eigene Reiter haben +1 Angriff.'],
  ['u12', 'u', 'Totenbeschwörer', 4, 2, 3, 'Auftritt: Ruf 2 Gerippe (1/1).'],
  ['f13', 'f', 'Drachenpriesterin', 3, 3, 4, 'Auftritt: Zieh einen Drachen aus deinem Deck.'],
  ['e14', 'e', 'Falknerin', 3, 2, 2, 'Auftritt: Ruf 1 Jagdfalken (1/1, Flug).'],
  ['n09', 'n', 'Attentäterin', 4, 2, 2, 'Tarnung, Gift.'],
  ['u08', 'u', 'Knochenritter', 5, 4, 2, 'Ritt, Wiederkehr.'],
  ['f15', 'f', 'Vulkanschmied', 4, 2, 5, 'Auftritt: Eigene Wesen daneben erhalten +2 Angriff.'],
  ['e10', 'e', 'Mondpriesterin', 3, 2, 5, 'Zugende: Heile eigene Wesen daneben um 2.'],
  ['m01', 'm', 'Torwächter', 1, 1, 2, 'Wache.'],
  ['n23', 'n', 'Hauptmann Brannoc', 6, 4, 4, 'Auftritt: Ruf 2 Söldlinge (2/2).'],
];
$('stapel').innerHTML = KARTEN.map(([id, v, n, c, a, h, t]) => `<article class="karte ${v}"><b class="kosten" aria-label="${WORT.kostet} ${c} Oruma">${c}</b><div class="bild"><img src="${BILD}${id}.webp" alt="" loading="lazy"></div><h3>${n}</h3><p>${t}</p><b class="wert a" aria-label="${a} ${WORT.angriff}">${a}</b><b class="wert h" aria-label="${h} ${WORT.leben}">${h}</b></article>`).join('');
const weg = r => $('stapel').scrollBy({ left: r * Math.max(260, innerWidth * .6), behavior: 'smooth' });
$('zurueck').addEventListener('click', () => weg(-1)); $('weiter').addEventListener('click', () => weg(1));

$('pfad').innerHTML = ['l4', 'l7', 'l12', 'l15', 'l24'].map((l, i) => `<div><img src="${BILD}${l}.webp" alt="" loading="lazy"><span>${WORT.akt} ${i + 1}</span></div>`).join('');

/* Newsletter */
const post = $('post'), sag = (t, nein) => { $('post-stand').textContent = t; $('post-stand').className = nein ? 'nein' : ''; };
post.addEventListener('submit', async e => {
  e.preventDefault();
  if (!$('post-mail').value.trim() || !$('post-mail').checkValidity()) { sag(WORT.mail, 1); return $('post-mail').focus(); }
  if (!$('post-ja').checked) { sag(WORT.haken, 1); return $('post-ja').focus(); }
  const k = post.querySelector('button'); k.disabled = true; sag(WORT.moment);
  let stand = 'fehler';
  try { stand = (await (await fetch('https://dsrhhkiyrgswqqvcpmmt.supabase.co/functions/v1/newsletter', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ mail: $('post-mail').value, ja: true, sprache: EN ? 'en' : 'de', falle: post.falle.value }) })).json()).stand; } catch {}
  k.disabled = false;
  if (stand === 'gesendet') { post.classList.add('fertig'); sag(WORT.gesendet); }
  else sag({ ungueltig: WORT.mail, zuviel: WORT.zuviel }[stand] || WORT.fehler, 1);
});

/* Film nur abspielen, wenn Bewegung erwünscht ist */
const film = document.querySelector('video');
if (matchMedia('(prefers-reduced-motion:reduce)').matches) { film.autoplay = false; film.pause(); film.controls = true; }
const kopf = $('kopf'), rolle = () => kopf.classList.toggle('fest', scrollY > innerHeight * .45); addEventListener('scroll', rolle, { passive: true }); rolle();
}
