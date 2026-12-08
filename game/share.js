// Nombre(s), ticket de salida y tarjeta para compartir. Todo se queda en este celular.
const $ = (s) => document.querySelector(s);
const NAME_KEY = 'bandaLaUnion.nombres';
const DEFAULT_NAME = 'Pareja del Tianguis';
let cardBlob = null, last = null;
const clean = (v) => String(v || '').replace(/[\u0000-\u001f]/g, '').replace(/\s+/g, ' ').trim().slice(0, 40);
export const playerName = () => clean($('#nombres')?.value) || DEFAULT_NAME;

export function setupShare() {
  const input = $('#nombres');
  try { input.value = clean(localStorage.getItem(NAME_KEY)); } catch (e) {}
  const save = () => { try { localStorage.setItem(NAME_KEY, clean(input.value)); } catch (e) {} };
  input.addEventListener('change', save);
  $('#start').addEventListener('click', save);
  $('#btn-model').onclick = () => { $('#model').hidden = !$('#model').hidden; };
  $('#btn-share').onclick = async () => {
    if (!cardBlob) return;
    const file = new File([cardBlob], 'logro-banda-la-union.png', { type: 'image/png' });
    try { await navigator.share({ files: [file], title: 'La banda de La Unión', text: `¡${playerName()} clasificó ${last.good} cajas en el Tianguis Digital!` }); }
    catch (e) { if (e && e.name !== 'AbortError') $('#share-note').textContent = 'No se pudo compartir; usen «Descargar imagen».'; }
  };
  $('#btn-dl').onclick = () => {
    if (!cardBlob) return;
    const a = document.createElement('a');
    a.href = URL.createObjectURL(cardBlob); a.download = 'logro-banda-la-union.png';
    document.body.appendChild(a); a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  };
}

export async function showEnd(info) {
  last = info;
  $('#model').hidden = true;
  $('#cardimg').hidden = true; $('#share-row').hidden = true;
  cardBlob = await makeCard(info);
  if (!cardBlob) return;
  const img = $('#cardimg');
  if (img.src) URL.revokeObjectURL(img.src);
  img.src = URL.createObjectURL(cardBlob);
  img.hidden = false; $('#share-row').hidden = false;
  const file = new File([cardBlob], 'logro-banda-la-union.png', { type: 'image/png' });
  $('#btn-share').hidden = !(navigator.canShare && navigator.canShare({ files: [file] }));
  document.documentElement.dataset.cardReady = '1';
}

function rr(c, x, y, w, h, r) { c.beginPath(); c.roundRect ? c.roundRect(x, y, w, h, r) : c.rect(x, y, w, h); }
async function makeCard({ good, total, status, best, libre, orders }) {
  const fam = getComputedStyle(document.documentElement).getPropertyValue('--ga-font').trim() || 'system-ui, sans-serif';
  try { await document.fonts.load(`700 40px ${fam}`); } catch (e) {}
  const W = 1080, H = 1350, k = document.createElement('canvas'); k.width = W; k.height = H;
  const c = k.getContext('2d');
  const F = (s) => `700 ${s}px ${fam}`;
  c.fillStyle = '#EAF5FC'; c.fillRect(0, 0, W, H);
  // toldo del tianguis
  const cols = ['#e07a5f', '#ffffff', '#f2b84b', '#ffffff', '#5699ac', '#ffffff', '#81b29a', '#ffffff'];
  cols.forEach((col, i) => { c.fillStyle = col; c.fillRect(i * W / 8, 0, W / 8 + 1, 70); });
  c.fillStyle = '#1F3A5F'; c.fillRect(0, 70, W, 230);
  c.textAlign = 'center'; c.fillStyle = '#ffffff'; c.font = F(78); c.fillText('La banda de La Unión', W / 2, 180);
  c.font = F(38); c.fillStyle = '#cfe3f5'; c.fillText('Tianguis Digital · Software libre', W / 2, 250);
  const nick = playerName();
  let ns = 60; c.font = F(ns);
  while (c.measureText(nick).width > W - 140 && ns > 30) { ns -= 2; c.font = F(ns); }
  c.fillStyle = '#1F3A5F'; c.fillText(nick, W / 2, 400);
  rr(c, 60, 450, W - 120, 200, 36); c.fillStyle = status === 'won' ? '#4f9a6e' : '#1F3A5F'; c.fill();
  c.fillStyle = '#ffffff'; c.font = F(64);
  c.fillText(status === 'won' ? '¡Tianguis Digital listo!' : '¡Buena jornada en la banda!', W / 2, 535);
  c.font = F(44); c.fillText(`${good} de ${total} cajas bien clasificadas`, W / 2, 610);
  const rows = [['🔥 Mejor racha', String(best)], ['🔓 Programas libres', String(libre)], ['🛒 Pedidos de La Unión', String(orders)]];
  rows.forEach(([a, b], i) => {
    const y = 700 + i * 130;
    rr(c, 60, y, W - 120, 110, 28); c.fillStyle = '#ffffff'; c.fill();
    c.lineWidth = 4; c.strokeStyle = '#b9d3e6'; c.stroke();
    c.fillStyle = '#1F3A5F'; c.textAlign = 'left'; c.font = F(46); c.fillText(a, 100, y + 72);
    c.textAlign = 'right'; c.fillText(b, W - 100, y + 72);
  });
  c.textAlign = 'center'; c.fillStyle = '#1F3A5F'; c.font = F(40);
  c.fillText('¿Puedo ver, cambiar y compartir el programa?', W / 2, 1130);
  c.font = F(34); c.fillStyle = '#3b5671';
  c.fillText('Usar · Estudiar · Compartir · Mejorar', W / 2, 1190);
  c.fillText('Cultura Digital I · ' + new Date().toLocaleDateString('es-MX', { day: 'numeric', month: 'long', year: 'numeric' }), W / 2, 1270);
  return new Promise((res) => k.toBlob((b) => res(b), 'image/png'));
}
