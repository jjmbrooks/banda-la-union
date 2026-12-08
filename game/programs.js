// Cajas de programa de «La banda de La Unión». El número es el id que viaja por la banda
// (la plantilla clasifica por número: <100 LIBRE, 100–199 GRATIS NO LIBRE, ≥200 DE PAGO PRIVATIVO).
export const PROGRAMS = {
  1: { name: 'LibreOffice Writer', short: 'LibreOffice\nWriter', price: 'GRATIS', open: true },
  2: { name: 'LibreOffice Calc', short: 'LibreOffice\nCalc', price: 'GRATIS', open: true },
  3: { name: 'Firefox', short: 'Firefox', price: 'GRATIS', open: true },
  4: { name: 'GNU/Linux', short: 'GNU/Linux', price: 'GRATIS', open: true },
  5: { name: 'GIMP', short: 'GIMP', price: 'GRATIS', open: true },
  6: { name: 'VLC', short: 'VLC', price: 'GRATIS', open: true },
  10: { name: 'Punto de venta libre · Edición Pro', short: 'Punto de venta\nlibre · Pro', price: 'DE PAGO', open: true, sold: true },
  11: { name: 'Editor de mapas libre', short: 'Editor de\nmapas libre', price: 'GRATIS', open: true, accent: 'Software libre: la libertad de las personas' },
  12: { name: 'Navegador de código abierto', short: 'Navegador de\ncódigo abierto', price: 'GRATIS', open: true, accent: 'Código abierto: calidad y colaboración' },
  13: { name: 'LibreOffice Calc', short: 'LibreOffice\nCalc', price: 'GRATIS', open: true, order: 'Pedido de la fonda', done: '¡La fonda ya lleva sus cuentas en Calc sin pagar licencia!' },
  14: { name: 'LibreOffice Writer', short: 'LibreOffice\nWriter', price: 'GRATIS', open: true, order: 'Pedido de la radio comunitaria', done: '¡La radio escribe sus avisos en Writer y los exporta a PDF!' },
  15: { name: 'LibreOffice Calc', short: 'LibreOffice\nCalc', price: 'GRATIS', open: true, order: 'Pedido del puesto del mercado', done: '¡El puesto del mercado lleva su inventario en Calc!' },
  101: { name: 'App de mensajes', short: 'App de\nmensajes', price: 'GRATIS', open: false },
  102: { name: 'Red social de fotos', short: 'Red social\nde fotos', price: 'GRATIS', open: false },
  103: { name: 'Juego gratis del celular', short: 'Juego gratis\ndel celular', price: 'GRATIS', open: false },
  104: { name: 'Red social de videos', short: 'Red social\nde videos', price: 'GRATIS', open: false },
  105: { name: 'Antivirus gratis', short: 'Antivirus\ngratis', price: 'GRATIS', open: false },
  201: { name: 'Suite de oficina de pago', short: 'Suite de\noficina de pago', price: 'DE PAGO', open: false },
  202: { name: 'Editor de fotos de pago', short: 'Editor de\nfotos de pago', price: 'DE PAGO', open: false },
  203: { name: 'Editor de video de pago', short: 'Editor de\nvideo de pago', price: 'DE PAGO', open: false },
  204: { name: 'Programa de facturas de pago', short: 'Programa de\nfacturas de pago', price: 'DE PAGO', open: false },
};
export const binOf = (id) => id >= 200 ? 2 : id >= 100 ? 1 : 0;
export const BINS = ['LIBRE', 'GRATIS, NO LIBRE', 'DE PAGO, PRIVATIVO'];

// Frase de retroalimentación: id de la caja, contenedor elegido (-1 = se cayó), ¿tarde?
export function feedback(id, routed, ok, late) {
  const p = PROGRAMS[id] ?? {};
  const want = binOf(id);
  if (ok) {
    if (p.done) return p.done;
    if (p.accent) return '¡Va en LIBRE! Libre y código abierto comparten casi todo; cambia el acento: ' + p.accent + '.';
    if (p.sold) return '¡Bien! Se vende y sigue siendo libre: puedes ver, cambiar y compartir su código.';
    if (want === 0) return '¡Libre! Puedes usarlo, estudiarlo, compartirlo y mejorarlo.';
    if (want === 1) return '¡Bien! Gratis, pero con el código cerrado.';
    return '¡Bien! Se paga y su código está cerrado: privativo.';
  }
  if (routed < 0) return late ? 'Muy tarde: la compuerta ya no se movió. Elige antes de la raya.' : '¡Se cayó! Elige un contenedor antes de la raya.';
  if (want === 0 && p.sold) return 'Lo libre también se puede vender: lo que importa es que puedes ver, cambiar y compartir su código.';
  if (want === 0 && p.order) return 'Los negocios sí pueden usar software libre. Este va en LIBRE.';
  if (want === 0) return 'Su código se puede ver, cambiar y compartir: es LIBRE.';
  if (want === 1 && routed === 0) return 'Es gratis, pero su código está cerrado: no puedes verlo, cambiarlo ni compartirlo. Gratis no es lo mismo que libre.';
  if (want === 1) return 'No cuesta nada, pero tampoco es libre: va en GRATIS, NO LIBRE.';
  if (routed === 0) return 'Se paga y su código está cerrado: no es libre, es privativo.';
  return 'Cuesta dinero y su código está cerrado: va en DE PAGO, PRIVATIVO.';
}
