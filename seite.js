{
const $ = i => document.getElementById(i), VOLK = { m: 'Menschen', u: 'Untote', e: 'Elfen', f: 'Aschgeborene', n: 'Söldner' };

/* Avatare: Werte wie im Spiel */
const AVATARE = [
  ['h1', 'm', 'Aldric von Hochwacht', 22, 2, 'Schwur', 'Ein eigenes Wesen erhält Schild.'],
  ['h2', 'm', 'Äbtissin Seraphe', 20, 1, 'Segen', 'Heile ein eigenes Wesen voll. Es erhält +1 Leben.'],
  ['h3', 'u', 'Morvane, Königin der Gräber', 18, 1, 'Tribut', 'Opfere ein eigenes Wesen. Zieh 1 Karte und füge dem gegnerischen Avatar 1 Schaden zu.'],
  ['h4', 'u', 'Veyrat der Hohle', 22, 3, 'Kein Ende', 'Ein eigenes Wesen erhält Wiederkehr.'],
  ['h5', 'e', 'Ilveth Sturmsehne', 18, 2, 'Weiter!', 'Ein eigenes Wesen darf noch einmal ziehen, auch nach einem Angriff.'],
  ['h6', 'e', 'Thalorin Hirschkrone', 20, 3, 'Wurzeln schlagen', 'Leg in diesem Zug 1 weiteres Land.'],
  ['h7', 'f', 'Varkan', 20, 2, 'Brandmal', 'Ein Gegner erhält Brand 2.'],
  ['h8', 'f', 'Ysmera Drachentochter', 19, 1, 'Blutfeuer', 'Ein eigenes Wesen erhält +2 Angriff und erleidet 1 Schaden.'],
];
$('wahl').innerHTML = AVATARE.map(([id, v, n], i) => `<button type="button" class="${v}" id="av-${id}" aria-pressed="${!i}" aria-label="${n}"><img src="bild/${id}.webp" alt=""></button>`).join('');
const zeig = i => {
  const [id, v, n, leben, c, kraft, text] = AVATARE[i], b = $('av-bild');
  $('avatare').dataset.volk = v; b.src = `bild/${id}.webp`; b.alt = n; b.style.animation = 'none'; b.offsetWidth; b.style.animation = '';
  $('av-name').textContent = n; $('av-zeile').textContent = `${VOLK[v]}, ${leben} Leben`; $('av-kosten').textContent = c; $('av-kraft').textContent = kraft; $('av-text').textContent = text;
  [...$('wahl').children].forEach((k, j) => k.setAttribute('aria-pressed', j === i));
};
[...$('wahl').children].forEach((k, i) => k.addEventListener('click', () => zeig(i)));

/* Beispielkarten: Kosten, Angriff, Leben und Text wie im Katalog */
const KARTEN = [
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
$('stapel').innerHTML = KARTEN.map(([id, v, n, c, a, h, t]) => `<article class="karte ${v}"><b class="kosten" aria-label="Kostet ${c} Oruma">${c}</b><div class="bild"><img src="bild/${id}.webp" alt="" loading="lazy"></div><h3>${n}</h3><p>${t}</p><b class="wert a" aria-label="${a} Angriff">${a}</b><b class="wert h" aria-label="${h} Leben">${h}</b></article>`).join('');
const weg = r => $('stapel').scrollBy({ left: r * Math.max(260, innerWidth * .6), behavior: 'smooth' });
$('zurueck').addEventListener('click', () => weg(-1)); $('weiter').addEventListener('click', () => weg(1));

$('pfad').innerHTML = ['l4', 'l7', 'l12', 'l15', 'l24'].map((l, i) => `<div><img src="bild/${l}.webp" alt="" loading="lazy"><span>Akt ${i + 1}</span></div>`).join('');

/* Newsletter */
const post = $('post'), sag = (t, nein) => { $('post-stand').textContent = t; $('post-stand').className = nein ? 'nein' : ''; };
post.addEventListener('submit', async e => {
  e.preventDefault();
  if (!$('post-mail').value.trim() || !$('post-mail').checkValidity()) { sag('Schau bitte noch einmal auf deine E-Mail-Adresse.', 1); return $('post-mail').focus(); }
  if (!$('post-ja').checked) { sag('Setz bitte noch das Häkchen.', 1); return $('post-ja').focus(); }
  const k = post.querySelector('button'); k.disabled = true; sag('Einen Moment ...');
  let stand = 'fehler';
  try { stand = (await (await fetch('https://dsrhhkiyrgswqqvcpmmt.supabase.co/functions/v1/newsletter', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ mail: $('post-mail').value, ja: true, falle: post.falle.value }) })).json()).stand; } catch {}
  k.disabled = false;
  if (stand === 'gesendet') { post.classList.add('fertig'); sag('Fast geschafft! Wir haben dir eine Mail geschickt. Tipp dort auf den Knopf, dann bist du dabei. Nichts da? Schau auch im Spam-Ordner nach.'); }
  else sag({ ungueltig: 'Schau bitte noch einmal auf deine E-Mail-Adresse.', zuviel: 'Gerade gab es zu viele Anmeldungen. Versuch es bitte morgen noch einmal.' }[stand] || 'Das hat nicht geklappt. Versuch es bitte gleich noch einmal.', 1);
});

/* Film nur abspielen, wenn Bewegung erwünscht ist */
const film = document.querySelector('video');
if (matchMedia('(prefers-reduced-motion:reduce)').matches) { film.autoplay = false; film.pause(); film.controls = true; }
const kopf = $('kopf'), rolle = () => kopf.classList.toggle('fest', scrollY > innerHeight * .45); addEventListener('scroll', rolle, { passive: true }); rolle();
}
