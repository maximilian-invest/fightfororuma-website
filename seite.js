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
$('wahl').innerHTML = AVATARE.map(([id, v, n], i) => `<button type="button" class="${v}" id="av-${id}" aria-pressed="${!i}" aria-label="${n}"><img src="${BILD}kopf_${id}.webp" alt=""></button>`).join('');
const zeig = i => {
  const [id, v, n, leben, c, kraft, text] = AVATARE[i], b = $('av-bild');
  $('avatare').dataset.volk = v; b.src = `${BILD}${id}.webp`; b.alt = n; b.style.animation = 'none'; b.offsetWidth; b.style.animation = '';
  $('av-name').textContent = n; $('av-zeile').textContent = `${VOLK[v]}, ${leben} ${WORT.leben}`; $('av-kosten').textContent = c; $('av-kraft').textContent = kraft; $('av-text').textContent = text;
  [...$('wahl').children].forEach((k, j) => k.setAttribute('aria-pressed', j === i));
};
[...$('wahl').children].forEach((k, i) => k.addEventListener('click', () => zeig(i)));

/* Beispielkarten: Bilder aus dem Spiel, Kosten, Angriff, Leben und Text für Vorleseprogramme */
const KARTEN = EN ? [
  ['m17', 'Cavalry Captain', 6, 4, 6, 'Gallop. Your other Riders have +1 Attack.'],
  ['f31', 'Ignarath, the Worldburner', 9, 8, 9, 'Flying. Arrival: Deal 3 damage to all enemy creatures and 2 to the enemy avatar.'],
  ['e31', 'Sylvaren, the White Stag', 4, 4, 5, 'Gallop, Agile. Turn Start: Place 1 land next to it.'],
  ['u10', 'Vampire Countess', 6, 5, 4, 'Flying, Lifesteal.'],
  ['m14', 'Guardian Angel', 5, 2, 5, 'Flying, Guard.'],
  ['f12', 'Flame Rider', 5, 5, 4, 'Gallop, Rush.'],
  ['u12', 'Necromancer', 4, 2, 3, 'Arrival: Summon 2 Skeletons (1/1).'],
  ['e16', 'Silvermane', 5, 4, 4, 'Gallop. Arrival: Give adjacent friendly creatures +1/+2.'],
  ['u17', 'Death Knight', 7, 6, 7, 'Lifesteal, Guard.'],
  ['m05', 'Knight of the Order', 3, 3, 1, 'Shield.'],
] : [
  ['m17', 'Rittmeister', 6, 4, 6, 'Ritt. Andere eigene Reiter haben +1 Angriff.'],
  ['f31', 'Ignarath, der Weltenbrand', 9, 8, 9, 'Flug. Auftritt: 3 Schaden an allen Gegnern und 2 am gegnerischen Avatar.'],
  ['e31', 'Sylvaren, der Weiße Hirsch', 4, 4, 5, 'Ritt, Wendig. Zugbeginn: Lege 1 Land daneben.'],
  ['u10', 'Vampirfürstin', 6, 5, 4, 'Flug, Lebensraub.'],
  ['m14', 'Wächterengel', 5, 2, 5, 'Flug, Wache.'],
  ['f12', 'Flammenreiter', 5, 5, 4, 'Ritt, Eile.'],
  ['u12', 'Totenbeschwörer', 4, 2, 3, 'Auftritt: Rufe 2 Gerippe (1/1).'],
  ['e16', 'Silbermähne', 5, 4, 4, 'Ritt. Auftritt: Eigene Wesen daneben erhalten +1/+2.'],
  ['u17', 'Todesritter', 7, 6, 7, 'Lebensraub, Wache.'],
  ['m05', 'Ordensritter', 3, 3, 1, 'Schild.'],
];
$('stapel').innerHTML = KARTEN.map(([id, n, c, a, h, t]) => `<img src="${BILD}k_${id}_${EN ? 'en' : 'de'}.webp" width="340" height="520" loading="lazy" alt="${n}. ${WORT.kostet} ${c} Oruma, ${a} ${WORT.angriff}, ${h} ${WORT.leben}. ${t}">`).join('');
const weg = r => $('stapel').scrollBy({ left: r * Math.max(260, innerWidth * .6), behavior: 'smooth' });
$('zurueck').addEventListener('click', () => weg(-1)); $('weiter').addEventListener('click', () => weg(1));

$('pfad').innerHTML = ['akt1', 'akt2', 'akt3', 'akt4', 'akt5'].map((l, i) => `<div><img src="${BILD}${l}.webp" alt="" loading="lazy"><span>${WORT.akt} ${i + 1}</span></div>`).join('');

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
if (film && matchMedia('(prefers-reduced-motion:reduce)').matches) { film.autoplay = false; film.pause(); film.controls = true; }
const kopf = $('kopf'), rolle = () => kopf.classList.toggle('fest', scrollY > innerHeight * .45); addEventListener('scroll', rolle, { passive: true }); rolle();
}
