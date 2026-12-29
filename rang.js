{
/* Rangliste: nur der höchste Rang, nach Stärke. Daten: { saison: 'JJJJ-MM', spieler: [{ n: Name, a: Bild, s: Stärke, bot: true|false }] }.
   Der Satz über vom Spiel gesteuerte Gegner richtet sich nach den Daten und darf nicht entfallen. */
const EN = document.documentElement.lang === 'en', WURZEL = EN ? '../' : '', $ = i => document.getElementById(i), neu = (t, k, x) => { const e = document.createElement(t); if (k) e.className = k; if (x != null) e.textContent = x; return e; };
/* Reihenfolge der Köpfe in bild/koepfe.webp, sieben je Zeile */
const KOEPFE = 'h1 h3 h5 h7 m05 u04 e13 m13 f14 h2 h4 h6 h8 m31 m33 m16 m14 mf1 u10 u16 u17 u20 u31 u06 e32 e16 e31 e07 e20 e34 f31 f34 f10 f11 f04 f03 n23 n09 n06 n11 ue2 u13'.split(' ');
const zeig = d => {
  const l = [...d.spieler].sort((a, b) => b.s - a.s), bots = l.filter(x => x.bot).length;
  const [j, m] = d.saison.split('-').map(Number), monat = new Intl.DateTimeFormat(EN ? 'en-US' : 'de-DE', { month: 'long', year: 'numeric' }).format(new Date(j, m - 1, 1));
  $('saison').textContent = EN ? `${monat} season.` : `Saison ${monat}.`;
  $('ehrlich').hidden = !bots;
  $('ehrlich').textContent = bots === l.length
    ? (EN ? 'Right now, everyone on this list is an opponent controlled by the game. Real players will join once online duels start.' : 'Zurzeit stehen hier nur Gegner, die das Spiel steuert. Echte Spieler kommen dazu, sobald die Online-Duelle starten.')
    : (EN ? 'This list also includes opponents controlled by the game.' : 'Diese Liste enthält auch Gegner, die das Spiel steuert.');
  $('plaetze').replaceChildren(...l.map((x, i) => {
    const z = neu('li'), b = neu('i'), w = neu('span', 'wert', x.s), p = Math.max(0, KOEPFE.indexOf(x.a)); b.style.backgroundPosition = `${p % 7 / 6 * 100}% ${(p / 7 | 0) / 5 * 100}%`;
    w.append(neu('small', '', EN ? 'Strength' : 'Stärke')); z.append(neu('b', '', i + 1), b, neu('span', 'name', x.n), w); return z;
  }));
};
fetch(WURZEL + 'rangliste.json').then(r => r.json()).then(zeig).catch(() => { $('leer').hidden = false; });
}
