/**
 * Mappa illustrata del centro di Torino (SVG generato in fase di build, nessun servizio esterno).
 *
 * Le posizioni degli appartamenti sono indicative, prese dal prototipo di layout.
 * Un appartamento senza posizione qui non compare sulla mappa, ma resta nell'elenco.
 * Prossimo passo previsto: coordinate esatte nelle schede e mappa interattiva.
 */
export const POS: Record<string, [number, number]> = {
  'the-heritage': [45.0693, 7.6862], 'maison-chic': [45.0640, 7.6740], 'loft-augusta': [45.0715, 7.6880],
  'obelisque-1850': [45.0742, 7.6800], 'cozy-flat-gioberti': [45.0624, 7.6712], 'bright-loft': [45.0662, 7.6812],
  'terrazza-sui-tetti': [45.0682, 7.6928], 'charmant-maison': [45.0731, 7.6815], 'casa-pietro-micca': [45.0702, 7.6815],
  'casetta-in-centro': [45.0661, 7.6760], 'mole-33': [45.0702, 7.6948], 'rifugio-di-charme': [45.0766, 7.6792],
  'torino-bohemienne': [45.0700, 7.6992], 'loft-33': [45.0708, 7.6956], 'casa-quadrilatero': [45.0766, 7.6768],
  'my-home-turin': [45.0660, 7.6900], 'mansarda-porta-nuova': [45.0656, 7.6768],
};

const BOX = { n: 45.08, s: 45.059, w: 7.668, e: 7.706 };
export const MW = 800;
export const MH = Math.round(MW * ((BOX.n - BOX.s) * 111) / ((BOX.e - BOX.w) * 78.7));
export const project = (lat: number, lng: number): [number, number] => [
  ((lng - BOX.w) / (BOX.e - BOX.w)) * MW,
  ((BOX.n - lat) / (BOX.n - BOX.s)) * MH,
];

let base: string | null = null;
/** Isolati, fiume, parchi, vie principali e nomi dei luoghi */
export function mapBase(): string {
  if (base) return base;
  const P = project;
  const xy = (lat: number, lng: number) => P(lat, lng).map((v) => v.toFixed(1)).join(' ');
  const line = (pts: [number, number][], cls: string, w: number) =>
    `<path class="${cls}" stroke-width="${w}" d="M${pts.map(([a, b]) => xy(a, b)).join(' L')}"/>`;
  let blocks = '';
  const ang = -0.06;
  const riverX = P(45.07, 7.7025)[0] - 30;
  for (let i = -6; i < 14; i++) for (let j = -6; j < 12; j++) {
    const x = i * 58, y = j * 52;
    const rx = x * Math.cos(ang) - y * Math.sin(ang) + 20;
    const ry = x * Math.sin(ang) + y * Math.cos(ang) + 10;
    if (rx < -80 || rx > riverX || ry < -80 || ry > MH + 40) continue;
    blocks += `<rect class="blk" x="${rx.toFixed(1)}" y="${ry.toFixed(1)}" width="46" height="40" transform="rotate(${(ang * 57.3).toFixed(2)} ${rx.toFixed(1)} ${ry.toFixed(1)})"/>`;
  }
  const [gx, gy] = P(45.0748, 7.688);
  const lm = (lat: number, lng: number, t: string, dx = 0, dy = 0) => {
    const [x, y] = P(lat, lng);
    return `<text class="lm" x="${(x + dx).toFixed(1)}" y="${(y + dy).toFixed(1)}">${t}</text>`;
  };
  base = `<rect width="${MW}" height="${MH}" class="bg"/>${blocks}
    <ellipse class="park" cx="${gx.toFixed(1)}" cy="${gy.toFixed(1)}" rx="70" ry="34"/>
    <path class="park" d="M${xy(45.0605, 7.6905)} L${xy(45.0598, 7.6975)} L${xy(45.0588, 7.696)} L${xy(45.0588, 7.689)} Z"/>
    ${line([[45.082, 7.706], [45.076, 7.7048], [45.07, 7.7036], [45.065, 7.7032], [45.061, 7.699], [45.0575, 7.693]], 'river', 26)}
    ${line([[45.0628, 7.669], [45.0622, 7.6785], [45.0612, 7.69], [45.0605, 7.699]], 'st-main', 9)}
    ${line([[45.079, 7.669], [45.0785, 7.685], [45.078, 7.699], [45.077, 7.7045]], 'st-main', 9)}
    ${line([[45.0712, 7.6852], [45.068, 7.683], [45.064, 7.68], [45.0622, 7.6785]], 'st-main', 7)}
    ${line([[45.0712, 7.6862], [45.069, 7.692], [45.0665, 7.6985], [45.0652, 7.7012]], 'st-main', 7)}
    ${line([[45.0735, 7.67], [45.0722, 7.678], [45.0712, 7.6852]], 'st', 5)}
    ${line([[45.0712, 7.6852], [45.0697, 7.68], [45.0685, 7.6745]], 'st', 5)}
    ${lm(45.0712, 7.6852, 'Piazza Castello', 14, -14)}${lm(45.069, 7.6932, 'Mole', 14, 24)}${lm(45.0618, 7.677, 'Porta Nuova', -40, 28)}
    ${lm(45.0757, 7.68, 'Quadrilatero', -96, -8)}${lm(45.065, 7.6995, 'Piazza Vittorio', -44, 28)}${lm(45.072, 7.7038, 'Po', 18, 0)}${lm(45.0592, 7.693, 'Valentino', -24, -12)}`;
  return base;
}
