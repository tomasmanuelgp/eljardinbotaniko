/* El J4rdín Bot4niko · app del vivero. Datos guardados en este dispositivo. */
(function () {
'use strict';

/* ---------- utilidades ---------- */
var CLAVE = 'jb-app-v1';
var $ = function (s, el) { return (el || document).querySelector(s); };
var $$ = function (s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); };
var uid = function () { return Date.now().toString(36) + Math.random().toString(36).slice(2, 7); };
var ahora = function () { return new Date().toISOString(); };
var dinero = new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 });
var $$m = function (n) { return dinero.format(Math.round(n || 0)).replace(/\s/g, ' '); };
var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); };
var diaClave = function (d) { var x = new Date(d); return x.getFullYear() + '-' + ('0' + (x.getMonth() + 1)).slice(-2) + '-' + ('0' + x.getDate()).slice(-2); };
var hoyClave = function () { return diaClave(new Date()); };
var fecha = function (d) { return new Date(d).toLocaleDateString('es-CO', { day: 'numeric', month: 'short' }); };
var fechaHora = function (d) { return new Date(d).toLocaleString('es-CO', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' }); };
var hora = function (d) { return new Date(d).toLocaleTimeString('es-CO', { hour: 'numeric', minute: '2-digit' }); };
var numero = function (v) { var n = parseFloat(String(v).replace(/[^\d,.-]/g, '').replace(/\./g, '').replace(',', '.')); return isNaN(n) ? 0 : n; };
var iniciales = function (n) { return String(n || '?').trim().split(/\s+/).slice(0, 2).map(function (p) { return p[0]; }).join('').toUpperCase(); };
var telWa = function (t) { var d = String(t || '').replace(/\D/g, ''); if (!d) return ''; if (d.length === 10) d = '57' + d; return d; };
var waLink = function (tel, texto) { var n = telWa(tel); return 'https://wa.me/' + n + (texto ? '?text=' + encodeURIComponent(texto) : ''); };

/* ---------- íconos ---------- */
var P = {
  inicio: 'M3 11.5 12 4l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z',
  caja: 'M3 7h18v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1zM7 7V5a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v2M3 12h18',
  cotiz: 'M7 3h7l5 5v12a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM14 3v5h5M9 13h6M9 17h4',
  clientes: 'M16 19v-1a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v1M9.5 10a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM21 19v-1a4 4 0 0 0-3-3.9M16 3.1a3.5 3.5 0 0 1 0 6.8',
  inventario: 'M21 8 12 3 3 8v8l9 5 9-5zM3 8l9 5 9-5M12 13v8',
  prov: 'M2 7h11v10H2zM13 10h5l4 4v3h-9M6 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM17 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4z',
  ajustes: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z',
  mas: 'M12 5v14M5 12h14',
  menos: 'M5 12h14',
  buscar: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20 20l-4-4',
  x: 'M6 6l12 12M18 6 6 18',
  wa: 'M3 21l1.6-4.8A8.5 8.5 0 1 1 8 19.6zM9 9.5c0 3 2.5 5.5 5.5 5.5l1.5-1.5-2-1-1 1c-1-.5-2-1.5-2.5-2.5l1-1-1-2z',
  salir: 'M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9',
  hoja: 'M11 20A7 7 0 0 1 4 13c0-6 7-10 16-10 0 9-4 16-9 17zM4 21c3-6 6-9 11-12',
  alerta: 'M12 9v4M12 17h.01M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z',
  descarga: 'M12 3v12M7 10l5 5 5-5M5 21h14',
  sube: 'M12 21V9M7 14l5-5 5 5M5 3h14',
  check: 'M5 12l5 5L20 7',
  flecha: 'M9 6l6 6-6 6',
  editar: 'M4 20h4L19 9l-4-4L4 16zM14 6l4 4',
  basura: 'M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3',
  candado: 'M6 11h12v10H6zM8 11V7a4 4 0 0 1 8 0v4',
  instalar: 'M12 3v12M7 10l5 5 5-5M4 19h16'
};
var ico = function (n, extra) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"' + (extra || '') + '><path d="' + P[n] + '"/></svg>'; };
var FLOR = '<svg viewBox="-40 -40 80 80" width="30" height="30" aria-hidden="true"><g fill="#C23A2B"><path d="M0 -2 C -11 -12 -12 -30 0 -37 C 12 -30 11 -12 0 -2Z"/><path d="M0 -2 C -11 -12 -12 -30 0 -37 C 12 -30 11 -12 0 -2Z" transform="rotate(72)"/><path d="M0 -2 C -11 -12 -12 -30 0 -37 C 12 -30 11 -12 0 -2Z" transform="rotate(144)"/><path d="M0 -2 C -11 -12 -12 -30 0 -37 C 12 -30 11 -12 0 -2Z" transform="rotate(216)"/><path d="M0 -2 C -11 -12 -12 -30 0 -37 C 12 -30 11 -12 0 -2Z" transform="rotate(288)"/></g><circle r="8.5" fill="#F2B84B"/></svg>';

/* ---------- datos ---------- */
var CATEGORIAS = ['Plantas de interior', 'Plantas de exterior', 'Suculentas y cactus', 'Orquídeas', 'Flores de temporada', 'Materas', 'Tierra y abono', 'Velas y esencias', 'Artesanías', 'Decoración', 'Mercado de pulgas', 'Servicios'];
var PAGOS = ['Efectivo', 'Nequi', 'Daviplata', 'Transferencia', 'Tarjeta', 'Fiado'];
var COLORES_PAGO = { Efectivo: '#2F7A4F', Nequi: '#7B2C8F', Daviplata: '#C23A2B', Transferencia: '#2D6E95', Tarjeta: '#F2B84B', Fiado: '#8C9A92' };
var ESTADOS = [['nueva', 'Nueva'], ['enviada', 'Enviada'], ['aceptada', 'Aceptada'], ['ganada', 'Vendida'], ['perdida', 'Perdida']];
var ROLES = { dueno: 'Dueño', encargado: 'Encargado', vendedor: 'Vendedor' };

function vacio() {
  return { version: 1, negocio: { nombre: 'El J4rdín Bot4niko', whatsapp: '573125228179' }, usuarios: [], productos: [], movimientos: [], clientes: [], proveedores: [], cotizaciones: [], ventas: [], abonos: [], caja: { abierta: false }, cierres: [], contadores: { venta: 0, cotizacion: 0, producto: 0 } };
}
var D;
function cargar() {
  try { D = JSON.parse(localStorage.getItem(CLAVE)) || vacio(); } catch (e) { D = vacio(); }
  var base = vacio();
  Object.keys(base).forEach(function (k) { if (D[k] == null) D[k] = base[k]; });
}
function guardar() {
  try { localStorage.setItem(CLAVE, JSON.stringify(D)); }
  catch (e) { aviso('No se pudo guardar. El teléfono está sin espacio: descarga una copia y borra datos viejos.'); }
}
var porId = function (col, id) { for (var i = 0; i < D[col].length; i++) if (D[col][i].id === id) return D[col][i]; return null; };

/* ---------- sesión y permisos ---------- */
var yo = null;
function sesion() { var id = localStorage.getItem('jb-yo'); yo = id ? porId('usuarios', id) : null; }
function puede(accion) {
  if (!yo) return false;
  if (yo.rol === 'dueno') return true;
  var enc = ['vender', 'cotizar', 'clientes', 'inventario', 'stock', 'proveedores', 'caja', 'exportar'];
  var ven = ['vender', 'cotizar', 'clientes', 'caja'];
  return (yo.rol === 'encargado' ? enc : ven).indexOf(accion) >= 0;
}
function registrar(tipo, texto) { D.actividad = D.actividad || []; D.actividad.unshift({ id: uid(), tipo: tipo, texto: texto, quien: yo ? yo.nombre : '', fecha: ahora() }); D.actividad = D.actividad.slice(0, 200); }

/* ---------- avisos y modales ---------- */
var tiempoToast;
function aviso(t) { var v = $('.toast'); if (v) v.remove(); var d = document.createElement('div'); d.className = 'toast'; d.setAttribute('role', 'status'); d.textContent = t; document.body.appendChild(d); clearTimeout(tiempoToast); tiempoToast = setTimeout(function () { d.remove(); }, 2600); }
function modal(titulo, contenido, botones, opciones) {
  opciones = opciones || {};
  var dlg = document.createElement('dialog');
  if (opciones.ancho) dlg.className = 'ancho';
  dlg.innerHTML = '<form class="dlg" method="dialog" novalidate><header><h2>' + esc(titulo) + '</h2><button type="button" class="btn fant icono" data-cerrar aria-label="Cerrar">' + ico('x') + '</button></header><div class="contenido">' + contenido + '</div>' + (botones ? '<footer>' + botones + '</footer>' : '') + '</form>';
  document.body.appendChild(dlg);
  dlg.addEventListener('close', function () { dlg.remove(); if (opciones.alCerrar) opciones.alCerrar(); });
  dlg.addEventListener('click', function (e) { if (e.target === dlg || e.target.closest('[data-cerrar]')) dlg.close(); });
  dlg.showModal();
  var primero = dlg.querySelector('.contenido input, .contenido select, .contenido textarea');
  if (primero && !opciones.sinFoco && window.matchMedia('(min-width:700px)').matches) primero.focus();
  return dlg;
}
function confirmar(titulo, texto, boton, alSi, peligro) {
  var d = modal(titulo, '<p>' + texto + '</p>', '<button type="button" class="btn" data-cerrar>Cancelar</button><button type="button" class="btn ' + (peligro ? 'rojo' : 'pri') + '" data-si>' + esc(boton) + '</button>');
  d.querySelector('[data-si]').onclick = function () { d.close(); alSi(); };
}
function datosForm(form) { var o = {}; $$('[name]', form).forEach(function (el) { o[el.name] = el.type === 'checkbox' ? el.checked : el.value.trim(); }); return o; }

/* ---------- arranque, bloqueo ---------- */
var raiz;
function iniciar() {
  raiz = $('#app');
  cargar(); sesion();
  if (!D.usuarios.length) return pantallaBienvenida();
  if (!yo) return pantallaBloqueo();
  if (!location.hash) history.replaceState(null, '', '#/inicio');
  dibujar();
}
function pantallaBienvenida() {
  raiz.innerHTML = '<div class="bloqueo"><div class="caja-b">' + FLOR.replace(/30/g, '56') + '<h1>Bienvenido a la app del vivero</h1><p>Crea la cuenta del dueño. Los datos quedan guardados en este dispositivo.</p>' +
    '<form class="form filas" id="f-bien"><label class="campo">Nombre del dueño<small>Se crea una sola vez y la app queda abierta en este celular</small><input name="nombre" autocomplete="name" required maxlength="40" value="Luis Alfonso"></label><p class="error" id="err"></p><button class="btn pri grande" type="submit">Entrar</button></form></div></div>';
  $('#f-bien').onsubmit = function (e) {
    e.preventDefault(); var f = datosForm(e.target);
    if (!f.nombre) return ($('#err').textContent = 'Escribe el nombre.');
    if (!f.nombre) return ($('#err').textContent = 'Escribe el nombre.');
    var u = { id: uid(), nombre: f.nombre, rol: 'dueno', pin: '', creado: ahora() };
    D.usuarios.push(u); guardar(); localStorage.setItem('jb-yo', u.id); yo = u;
    ir('#/inicio'); aviso('Cuenta creada. Ya puedes usar la app.');
  };
}
function pantallaBloqueo() {
  var elegido = D.usuarios.length === 1 ? D.usuarios[0] : null, pin = '';
  function entrarSinPin(u) { localStorage.setItem('jb-yo', u.id); yo = u; document.removeEventListener('keydown', teclaFisica); if (!location.hash) history.replaceState(null, '', '#/inicio'); dibujar(); }
  if (elegido && !elegido.pin) { yo = elegido; localStorage.setItem('jb-yo', elegido.id); if (!location.hash) history.replaceState(null, '', '#/inicio'); dibujar(); return; }
  function pintar() {
    raiz.innerHTML = '<div class="bloqueo"><div class="caja-b">' + FLOR.replace(/30/g, '48') + '<h1>' + esc(D.negocio.nombre) + '</h1><p>' + (elegido ? 'Hola, ' + esc(elegido.nombre) + '. Escribe tu PIN.' : '¿Quién va a usar la app?') + '</p>' +
      '<div class="usuarios">' + D.usuarios.map(function (u) { return '<button type="button" data-u="' + u.id + '" class="' + (elegido && elegido.id === u.id ? 'on' : '') + '"><span class="avatar">' + esc(iniciales(u.nombre)) + '</span>' + esc(u.nombre.split(' ')[0]) + '</button>'; }).join('') + '</div>' +
      (elegido ? '<div class="puntos" aria-label="PIN">' + [0, 1, 2, 3].map(function (i) { return '<i class="' + (i < pin.length ? 'lleno' : '') + '"></i>'; }).join('') + '</div><p class="error" id="err"></p><div class="teclado">' + [1, 2, 3, 4, 5, 6, 7, 8, 9, '', 0, '⌫'].map(function (k) { return k === '' ? '<span></span>' : '<button type="button" data-k="' + k + '" aria-label="' + (k === '⌫' ? 'Borrar' : k) + '">' + k + '</button>'; }).join('') + '</div>' : '') + '</div></div>';
    $$('[data-u]').forEach(function (b) { b.onclick = function () { elegido = porId('usuarios', b.dataset.u); pin = ''; if (!elegido.pin) return entrarSinPin(elegido); pintar(); }; });
    $$('[data-k]').forEach(function (b) { b.onclick = function () { tecla(b.dataset.k); }; });
  }
  function tecla(k) {
    if (k === '⌫') pin = pin.slice(0, -1); else if (pin.length < 4) pin += k;
    if (pin.length === 4) {
      if (pin === elegido.pin) { localStorage.setItem('jb-yo', elegido.id); yo = elegido; document.removeEventListener('keydown', teclaFisica); if (!location.hash) history.replaceState(null, '', '#/inicio'); dibujar(); return; }
      pin = ''; pintar(); $('#err').textContent = 'PIN incorrecto. Intenta otra vez.'; return;
    }
    pintar();
  }
  function teclaFisica(e) { if (!elegido) return; if (/^\d$/.test(e.key)) tecla(e.key); else if (e.key === 'Backspace') tecla('⌫'); }
  document.addEventListener('keydown', teclaFisica);
  pintar();
}
function salir() { localStorage.removeItem('jb-yo'); yo = null; pantallaBloqueo(); }

/* ---------- estructura y rutas ---------- */
var RUTAS = [
  ['inicio', 'Inicio', 'inicio'], ['caja', 'Caja', 'caja'], ['cotizaciones', 'Cotizaciones', 'cotiz'], ['clientes', 'Clientes', 'clientes'],
  ['inventario', 'Inventario', 'inventario'], ['proveedores', 'Proveedores', 'prov'], ['ajustes', 'Ajustes', 'ajustes']
];
function ir(ruta) { if (location.hash === ruta) dibujar(); else location.hash = ruta; }
function limpiarId(base) { history.replaceState(null, '', base); }
function rutaActual() { var r = (location.hash || '#/inicio').replace(/^#\//, '').split('/'); return { vista: r[0] || 'inicio', id: r[1] }; }
function visible(ruta) {
  if (ruta === 'proveedores') return puede('proveedores');
  if (ruta === 'inventario') return true;
  return true;
}
function stockBajo() { return D.productos.filter(function (p) { return p.tipo !== 'servicio' && p.minimo > 0 && p.stock <= p.minimo; }); }
function dibujar() {
  if (!yo) return pantallaBloqueo();
  var r = rutaActual(), titulo = (RUTAS.filter(function (x) { return x[0] === r.vista; })[0] || RUTAS[0])[1];
  var bajos = stockBajo().length, abiertas = D.cotizaciones.filter(function (c) { return c.estado === 'nueva' || c.estado === 'enviada' || c.estado === 'aceptada'; }).length;
  raiz.innerHTML = '<div class="shell"><aside class="side"><div class="logo">' + FLOR + '<div><b>El J4rdín Bot4niko</b><small>Vivero · Mosquera</small></div></div><nav aria-label="Menú">' +
    RUTAS.filter(function (x) { return visible(x[0]); }).map(function (x) {
      var c = x[0] === 'inventario' && bajos ? '<span class="cuenta">' + bajos + '</span>' : x[0] === 'cotizaciones' && abiertas ? '<span class="cuenta" style="background:#2D6E95">' + abiertas + '</span>' : '';
      return '<a href="#/' + x[0] + '" class="' + (r.vista === x[0] ? 'on' : '') + '">' + ico(x[2]) + x[1] + c + '</a>';
    }).join('') + '</nav><div class="yo"><span class="avatar">' + esc(iniciales(yo.nombre)) + '</span><div><b>' + esc(yo.nombre) + '</b><small>' + ROLES[yo.rol] + '</small></div><button type="button" id="salir" title="Cambiar de usuario" aria-label="Cambiar de usuario">' + ico('salir') + '</button></div></aside>' +
    '<div class="main"><div class="top"><span class="marca">' + FLOR + '</span><h1>' + titulo + '</h1><div class="acciones" id="top-acc"></div></div><div class="cuerpo" id="cuerpo"></div></div>' +
    '<nav class="tabs" aria-label="Menú">' + [['inicio', 'Inicio', 'inicio'], ['caja', 'Caja', 'caja'], ['cotizaciones', 'Cotizar', 'cotiz'], ['inventario', 'Inventario', 'inventario'], ['mas', 'Más', 'ajustes']].map(function (x) {
      var on = x[0] === r.vista || (x[0] === 'mas' && ['clientes', 'proveedores', 'ajustes'].indexOf(r.vista) >= 0);
      return '<a href="#/' + (x[0] === 'mas' ? 'ajustes' : x[0]) + '" class="' + (on ? 'on' : '') + '">' + ico(x[2]) + x[1] + '</a>';
    }).join('') + '</nav></div>';
  $('#salir').onclick = salir;
  var vistas = { inicio: vInicio, caja: vCaja, cotizaciones: vCotizaciones, clientes: vClientes, inventario: vInventario, proveedores: vProveedores, ajustes: vAjustes };
  (vistas[r.vista] || vInicio)($('#cuerpo'), $('#top-acc'), r.id);
  window.scrollTo(0, 0);
}
window.addEventListener('hashchange', function () { if (yo) dibujar(); });

/* ---------- INICIO ---------- */
function vInicio(c, top) {
  top.innerHTML = (puede('vender') ? '<a class="btn pri" href="#/caja">' + ico('mas') + 'Nueva venta</a>' : '');
  var hoy = hoyClave(), vHoy = D.ventas.filter(function (v) { return diaClave(v.fecha) === hoy && !v.anulada; });
  var totalHoy = vHoy.reduce(function (s, v) { return s + v.total; }, 0);
  var abiertas = D.cotizaciones.filter(function (q) { return ['nueva', 'enviada', 'aceptada'].indexOf(q.estado) >= 0; });
  var valorAb = abiertas.reduce(function (s, q) { return s + totalCotiz(q); }, 0);
  var bajos = stockBajo();
  var h = new Date().getHours(), saludo = h < 12 ? 'Buenos días' : h < 19 ? 'Buenas tardes' : 'Buenas noches';
  // 14 días
  var dias = [], max = 0;
  for (var i = 13; i >= 0; i--) { var d = new Date(); d.setDate(d.getDate() - i); var k = diaClave(d); var t = D.ventas.filter(function (v) { return diaClave(v.fecha) === k && !v.anulada; }).reduce(function (s, v) { return s + v.total; }, 0); dias.push({ k: k, t: t, d: d }); if (t > max) max = t; }
  var sum14 = dias.reduce(function (s, x) { return s + x.t; }, 0);
  // pagos del mes
  var mes = hoy.slice(0, 7), porPago = {}, totMes = 0;
  D.ventas.filter(function (v) { return v.fecha.slice(0, 7) === mes && !v.anulada; }).forEach(function (v) { porPago[v.pago] = (porPago[v.pago] || 0) + v.total; totMes += v.total; });
  var deudas = D.clientes.map(function (cl) { return { c: cl, d: deudaCliente(cl.id) }; }).filter(function (x) { return x.d > 0; });
  c.innerHTML = '<div class="saludo"><h2>' + saludo + ', ' + esc(yo.nombre.split(' ')[0]) + '</h2><p>' + new Date().toLocaleDateString('es-CO', { weekday: 'long', day: 'numeric', month: 'long' }) + (D.caja.abierta ? ' · caja abierta desde las ' + hora(D.caja.abiertaEn) : ' · caja cerrada') + '</p></div>' +
    '<div class="kpis"><div class="kpi"><span>Ventas de hoy</span><b class="num">' + $$m(totalHoy) + '</b><small>' + vHoy.length + (vHoy.length === 1 ? ' venta' : ' ventas') + '</small></div>' +
    '<div class="kpi"><span>Venta promedio</span><b class="num">' + $$m(vHoy.length ? totalHoy / vHoy.length : 0) + '</b><small>hoy</small></div>' +
    '<div class="kpi"><span>Cotizaciones abiertas</span><b class="num">' + abiertas.length + '</b><small>' + $$m(valorAb) + ' por cerrar</small></div>' +
    '<div class="kpi"><span>Stock bajo</span><b class="num" style="color:' + (bajos.length ? 'var(--rojo)' : 'inherit') + '">' + bajos.length + '</b><small>productos por pedir</small></div></div>' +
    '<div class="grid dos" style="margin-top:14px"><div class="card"><h2>Ventas de los últimos 14 días <small class="num">' + $$m(sum14) + '</small></h2>' +
    (sum14 ? '<div class="barras" role="img" aria-label="Ventas por día">' + dias.map(function (x, i) { return '<div class="' + (i === 13 ? 'hoy' : '') + '" style="height:' + (max ? Math.max(2, x.t / max * 100) : 2) + '%" title="' + fecha(x.d) + ': ' + $$m(x.t) + '"></div>'; }).join('') + '</div><div class="ejes">' + dias.map(function (x, i) { return '<span>' + (i % 2 === 1 ? '' : x.d.getDate()) + '</span>'; }).join('') + '</div>'
      : vacioHtml('caja', 'Aún no hay ventas', 'Cuando registres ventas en la Caja, aquí ves cómo va cada día.', puede('vender') ? '<a class="btn pri" href="#/caja">Abrir la caja</a>' : '')) + '</div>' +
    '<div class="card"><h2>Cómo pagan este mes <small class="num">' + $$m(totMes) + '</small></h2>' + (totMes ? '<div class="reparto">' + PAGOS.filter(function (p) { return porPago[p]; }).map(function (p) { return '<span style="width:' + (porPago[p] / totMes * 100) + '%;background:' + COLORES_PAGO[p] + '"></span>'; }).join('') + '</div><div class="leyenda">' + PAGOS.filter(function (p) { return porPago[p]; }).map(function (p) { return '<span><i style="background:' + COLORES_PAGO[p] + '"></i>' + p + '</span><b class="num">' + $$m(porPago[p]) + '</b>'; }).join('') + '</div>' : '<p class="suave">Sin ventas este mes todavía.</p>') + '</div></div>' +
    '<div class="grid dos-ig" style="margin-top:14px"><div class="card"><h2>Stock bajo ' + (bajos.length && puede('proveedores') ? '<a class="btn peq" href="#/proveedores">Armar pedido</a>' : '') + '</h2>' +
    (bajos.length ? '<div class="lista">' + bajos.slice(0, 8).map(function (p) { return '<a class="item" href="#/inventario/' + p.id + '"><span class="mini">' + esc(iniciales(p.nombre)) + '</span><span class="crece"><b>' + esc(p.nombre) + '</b><small>Avisar con menos de ' + p.minimo + '</small></span><span class="tag mal num">Quedan ' + p.stock + '</span></a>'; }).join('') + '</div>' : '<p class="suave">Todo con stock suficiente.</p>') + '</div>' +
    '<div class="card"><h2>Para cobrar (fiado)</h2>' + (deudas.length ? '<div class="lista">' + deudas.map(function (x) { return '<a class="item" href="#/clientes/' + x.c.id + '"><span class="avatar">' + esc(iniciales(x.c.nombre)) + '</span><span class="crece"><b>' + esc(x.c.nombre) + '</b><small>' + esc(x.c.telefono || 'sin teléfono') + '</small></span><b class="num">' + $$m(x.d) + '</b></a>'; }).join('') + '</div>' : '<p class="suave">Nadie debe nada.</p>') +
    '<div class="sep"></div><h2>Actividad reciente</h2>' + ((D.actividad || []).length ? '<div class="lista">' + D.actividad.slice(0, 6).map(function (a) { return '<div class="item" style="cursor:default"><span class="crece"><b style="font-weight:500;white-space:normal">' + esc(a.texto) + '</b><small>' + esc(a.quien) + ' · ' + fechaHora(a.fecha) + '</small></span></div>'; }).join('') + '</div>' : '<p class="suave">Aquí aparecen las ventas, cotizaciones y cambios de inventario.</p>') + '</div></div>' +
    (D.productos.length ? '' : '<div class="aviso" style="margin-top:14px">' + ico('hoja') + '<div><b>Empieza por el inventario.</b> Agrega tus plantas y productos uno por uno o súbelos desde una hoja de cálculo (CSV) en Inventario.</div></div>');
}
function vacioHtml(icono, titulo, texto, boton) { return '<div class="vacio">' + ico(icono) + '<b>' + titulo + '</b><p>' + texto + '</p>' + (boton || '') + '</div>'; }

/* ---------- INVENTARIO ---------- */
var filtroInv = { q: '', cat: '' };
function vInventario(c, top, id) {
  top.innerHTML = puede('inventario') ? '<button class="btn pri" id="nuevo-p">' + ico('mas') + 'Agregar</button>' : '';
  var cats = CATEGORIAS.filter(function (k) { return D.productos.some(function (p) { return p.categoria === k; }); });
  var valor = D.productos.reduce(function (s, p) { return s + (p.tipo === 'servicio' ? 0 : p.stock * (p.costo || 0)); }, 0);
  c.innerHTML = '<div class="barra"><label class="buscar">' + ico('buscar') + '<input id="q" type="search" placeholder="Buscar por nombre o código" value="' + esc(filtroInv.q) + '" aria-label="Buscar producto"></label>' +
    (puede('inventario') ? '<button class="btn" id="imp">' + ico('sube') + 'Importar CSV</button>' : '') + (puede('exportar') ? '<button class="btn" id="exp">' + ico('descarga') + 'Exportar</button>' : '') + '</div>' +
    (cats.length > 1 ? '<div class="chipset" style="margin-bottom:12px"><button class="chip ' + (filtroInv.cat ? '' : 'on') + '" data-cat="">Todo</button>' + cats.map(function (k) { return '<button class="chip ' + (filtroInv.cat === k ? 'on' : '') + '" data-cat="' + esc(k) + '">' + esc(k) + '</button>'; }).join('') + '</div>' : '') +
    '<p class="suave" style="margin:0 0 10px;font-size:13px">' + D.productos.length + ' productos' + (puede('inventario') && valor ? ' · valor en bodega al costo ' + $$m(valor) : '') + ' · ' + stockBajo().length + ' con stock bajo</p><div id="res"></div>';
  function pintar() {
    var q = filtroInv.q.toLowerCase();
    var lista = D.productos.filter(function (p) { return (!filtroInv.cat || p.categoria === filtroInv.cat) && (!q || (p.nombre + ' ' + p.codigo + ' ' + (p.cientifico || '') + ' ' + (p.ubicacion || '')).toLowerCase().indexOf(q) >= 0); }).sort(function (a, b) { return a.nombre.localeCompare(b.nombre); });
    if (!D.productos.length) { $('#res').innerHTML = '<div class="card">' + vacioHtml('inventario', 'El inventario está vacío', 'Agrega tu primer producto o importa una lista desde Excel o Google Sheets guardada como CSV.', puede('inventario') ? '<button class="btn pri" data-nuevo>' + ico('mas') + 'Agregar producto</button>' : '') + '</div>'; return; }
    if (!lista.length) { $('#res').innerHTML = '<div class="card">' + vacioHtml('buscar', 'Sin resultados', 'Prueba con otra palabra o quita el filtro.') + '</div>'; return; }
    $('#res').innerHTML = '<div class="marco solo-escritorio"><table class="tabla"><thead><tr><th>Producto</th><th>Categoría</th><th>Ubicación</th><th class="der">Stock</th><th class="der">Precio</th></tr></thead><tbody>' + lista.map(function (p) {
      return '<tr data-p="' + p.id + '" tabindex="0"><td><b>' + esc(p.nombre) + '</b><br><small class="suave num">' + esc(p.codigo) + (p.cientifico ? ' · <i>' + esc(p.cientifico) + '</i>' : '') + '</small></td><td>' + esc(p.categoria) + '</td><td>' + esc(p.ubicacion || '—') + '</td><td class="der">' + etiquetaStock(p) + '</td><td class="der num fuerte">' + $$m(p.precio) + '</td></tr>';
    }).join('') + '</tbody></table></div><div class="card solo-celular" style="padding:4px 12px"><div class="lista">' + lista.map(function (p) {
      return '<button class="item" data-p="' + p.id + '"><span class="mini">' + esc(iniciales(p.nombre)) + '</span><span class="crece"><b>' + esc(p.nombre) + '</b><small>' + esc(p.categoria) + (p.ubicacion ? ' · ' + esc(p.ubicacion) : '') + '</small></span><span class="der"><b class="num">' + $$m(p.precio) + '</b><br>' + etiquetaStock(p) + '</span></button>';
    }).join('') + '</div></div>';
  }
  pintar();
  $('#q').oninput = function (e) { filtroInv.q = e.target.value; pintar(); };
  $$('[data-cat]', c).forEach(function (b) { b.onclick = function () { filtroInv.cat = b.dataset.cat; vInventario(c, top); }; });
  c.addEventListener('click', function (e) { var t = e.target.closest('[data-p]'); if (t) fichaProducto(t.dataset.p); if (e.target.closest('[data-nuevo]')) formProducto(); });
  c.addEventListener('keydown', function (e) { var t = e.target.closest('tr[data-p]'); if (t && e.key === 'Enter') fichaProducto(t.dataset.p); });
  if ($('#nuevo-p')) $('#nuevo-p').onclick = function () { formProducto(); };
  if ($('#exp')) $('#exp').onclick = exportarInventario;
  if ($('#imp')) $('#imp').onclick = importarInventario;
  if (id && porId('productos', id)) { limpiarId('#/inventario'); fichaProducto(id); }
}
function etiquetaStock(p) {
  if (p.tipo === 'servicio') return '<span class="tag azul">Servicio</span>';
  if (p.stock <= 0) return '<span class="tag mal num">Agotado</span>';
  if (p.minimo > 0 && p.stock <= p.minimo) return '<span class="tag aviso num">' + p.stock + ' · bajo</span>';
  return '<span class="tag ok num">' + p.stock + '</span>';
}
function siguienteCodigo() { D.contadores.producto = (D.contadores.producto || 0) + 1; return 'P-' + ('000' + D.contadores.producto).slice(-4); }
function formProducto(p, alGuardar) {
  var nuevo = !p; p = p || { nombre: '', categoria: CATEGORIAS[0], precio: 0, costo: 0, stock: 0, minimo: 0, ubicacion: '', cientifico: '', luz: '', riego: '', proveedorId: '', tipo: 'producto', notas: '' };
  var d = modal(nuevo ? 'Agregar producto' : 'Editar producto',
    '<div class="filas"><label class="campo">Nombre<input name="nombre" required maxlength="80" value="' + esc(p.nombre) + '" placeholder="Ej: Helecho colgante"></label>' +
    '<div class="filas dos-c"><label class="campo">Categoría<select name="categoria">' + CATEGORIAS.map(function (k) { return '<option' + (k === p.categoria ? ' selected' : '') + '>' + k + '</option>'; }).join('') + '</select></label><label class="campo">Tipo<select name="tipo"><option value="producto"' + (p.tipo !== 'servicio' ? ' selected' : '') + '>Producto con stock</option><option value="servicio"' + (p.tipo === 'servicio' ? ' selected' : '') + '>Servicio (sin stock)</option></select></label></div>' +
    '<div class="filas dos-c"><label class="campo">Precio de venta<input name="precio" inputmode="numeric" value="' + (p.precio || '') + '" placeholder="35000"></label><label class="campo">Costo<small>Solo lo ve el dueño y el encargado</small><input name="costo" inputmode="numeric" value="' + (p.costo || '') + '" placeholder="14000"></label></div>' +
    (nuevo ? '<div class="filas dos-c"><label class="campo">Cantidad que hay<input name="stock" inputmode="numeric" value="0"></label><label class="campo">Avisar cuando queden<input name="minimo" inputmode="numeric" value="' + (p.minimo || 0) + '"></label></div>' : '<label class="campo">Avisar cuando queden<input name="minimo" inputmode="numeric" value="' + (p.minimo || 0) + '"></label>') +
    '<div class="filas dos-c"><label class="campo">Ubicación en el vivero<input name="ubicacion" value="' + esc(p.ubicacion) + '" placeholder="Pasillo B"></label><label class="campo">Nombre científico<input name="cientifico" value="' + esc(p.cientifico) + '" placeholder="Opcional"></label></div>' +
    '<div class="filas dos-c"><label class="campo">Luz<select name="luz">' + ['', 'Sol directo', 'Luz indirecta', 'Sombra', 'Semisombra'].map(function (k) { return '<option value="' + k + '"' + (k === p.luz ? ' selected' : '') + '>' + (k || 'Sin definir') + '</option>'; }).join('') + '</select></label><label class="campo">Riego<input name="riego" value="' + esc(p.riego) + '" placeholder="Cada 3 días"></label></div>' +
    '<label class="campo">Proveedor<select name="proveedorId"><option value="">Sin proveedor</option>' + D.proveedores.map(function (v) { return '<option value="' + v.id + '"' + (v.id === p.proveedorId ? ' selected' : '') + '>' + esc(v.nombre) + '</option>'; }).join('') + '</select></label>' +
    '<label class="campo">Notas<textarea name="notas" placeholder="Cuidados, detalles para el cliente">' + esc(p.notas) + '</textarea></label><p class="error" id="err-p"></p></div>',
    '<button type="button" class="btn" data-cerrar>Cancelar</button><button type="submit" class="btn pri">' + (nuevo ? 'Agregar producto' : 'Guardar cambios') + '</button>');
  if (!puede('inventario')) $$('[name=costo]', d).forEach(function (i) { i.closest('label').hidden = true; });
  d.querySelector('form').onsubmit = function (e) {
    e.preventDefault(); var f = datosForm(e.target);
    if (!f.nombre) { $('#err-p', d).textContent = 'Escribe el nombre del producto.'; return; }
    var cambio = { nombre: f.nombre, categoria: f.categoria, tipo: f.tipo, precio: numero(f.precio), costo: numero(f.costo), minimo: numero(f.minimo), ubicacion: f.ubicacion, cientifico: f.cientifico, luz: f.luz, riego: f.riego, proveedorId: f.proveedorId, notas: f.notas };
    if (nuevo) {
      var np = Object.assign({ id: uid(), codigo: siguienteCodigo(), stock: 0, creado: ahora() }, cambio);
      D.productos.push(np); var ini = numero(f.stock);
      if (ini && np.tipo !== 'servicio') moverStock(np, ini, 'Inventario inicial');
      registrar('producto', 'Agregó ' + np.nombre + ' al inventario'); guardar(); d.close(); aviso('Producto agregado'); if (alGuardar) alGuardar(np); else dibujar();
    } else { Object.assign(p, cambio); guardar(); d.close(); aviso('Cambios guardados'); dibujar(); }
  };
}
function moverStock(p, cantidad, motivo, ref) {
  p.stock = (p.stock || 0) + cantidad;
  D.movimientos.unshift({ id: uid(), productoId: p.id, cantidad: cantidad, motivo: motivo, ref: ref || '', quien: yo ? yo.nombre : '', fecha: ahora() });
}
function fichaProducto(id) {
  var p = porId('productos', id); if (!p) return;
  var movs = D.movimientos.filter(function (m) { return m.productoId === id; }).slice(0, 12);
  var prov = p.proveedorId ? porId('proveedores', p.proveedorId) : null;
  var margen = p.precio && p.costo ? Math.round((p.precio - p.costo) / p.precio * 100) : null;
  var d = modal(p.nombre,
    '<p class="suave num" style="margin:0 0 12px">' + esc(p.codigo) + ' · ' + esc(p.categoria) + (p.ubicacion ? ' · ' + esc(p.ubicacion) : '') + (p.cientifico ? ' · <i>' + esc(p.cientifico) + '</i>' : '') + '</p>' +
    '<div class="kpis" style="grid-template-columns:repeat(' + (puede('inventario') ? 3 : 2) + ',1fr)"><div class="kpi"><span>Precio</span><b class="num">' + $$m(p.precio) + '</b></div>' + (puede('inventario') ? '<div class="kpi"><span>Margen</span><b class="num">' + (margen == null ? '—' : margen + '%') + '</b><small>costo ' + $$m(p.costo) + '</small></div>' : '') + '<div class="kpi"><span>Stock</span><b class="num">' + (p.tipo === 'servicio' ? '—' : p.stock) + '</b>' + (p.minimo ? '<small>avisar con ' + p.minimo + '</small>' : '') + '</div></div>' +
    ((p.luz || p.riego || prov || p.notas) ? '<div class="card" style="margin-top:12px"><div class="leyenda">' + (p.luz ? '<span>Luz</span><b>' + esc(p.luz) + '</b>' : '') + (p.riego ? '<span>Riego</span><b>' + esc(p.riego) + '</b>' : '') + (prov ? '<span>Proveedor</span><b>' + esc(prov.nombre) + '</b>' : '') + '</div>' + (p.notas ? '<p style="margin:10px 0 0">' + esc(p.notas) + '</p>' : '') + '</div>' : '') +
    (puede('stock') && p.tipo !== 'servicio' ? '<div class="card" style="margin-top:12px"><h2>Ajustar stock</h2><div class="filas dos-c"><label class="campo">Cantidad<small>Usa − para restar</small><input id="aj-c" inputmode="numeric" placeholder="+12 o -2"></label><label class="campo">Motivo<select id="aj-m"><option>Compra al proveedor</option><option>Conteo físico</option><option>Se dañó o murió</option><option>Regalo o muestra</option><option>Devolución</option></select></label></div><button type="button" class="btn pri" id="aj-b" style="margin-top:10px">Guardar ajuste</button></div>' : '') +
    '<h3 style="font-size:14px;margin:16px 0 6px">Movimientos</h3>' + (movs.length ? '<div class="lista">' + movs.map(function (m) { return '<div class="item" style="cursor:default"><span class="crece"><b style="font-weight:500">' + esc(m.motivo) + (m.ref ? ' · ' + esc(m.ref) : '') + '</b><small>' + esc(m.quien) + ' · ' + fechaHora(m.fecha) + '</small></span><b class="num" style="color:' + (m.cantidad < 0 ? 'var(--rojo)' : 'var(--hoja)') + '">' + (m.cantidad > 0 ? '+' : '') + m.cantidad + '</b></div>'; }).join('') + '</div>' : '<p class="suave">Sin movimientos todavía.</p>'),
    (puede('inventario') ? '<button type="button" class="btn peligro" id="del-p">' + ico('basura') + 'Eliminar</button><button type="button" class="btn" id="ed-p">' + ico('editar') + 'Editar</button>' : '') + '<button type="button" class="btn pri" data-cerrar>Listo</button>', { ancho: true, sinFoco: true });
  if ($('#aj-b', d)) $('#aj-b', d).onclick = function () {
    var n = numero($('#aj-c', d).value); if (!n) { $('#aj-c', d).focus(); return; }
    moverStock(p, n, $('#aj-m', d).value); registrar('stock', (n > 0 ? 'Sumó ' : 'Restó ') + Math.abs(n) + ' a ' + p.nombre); guardar(); d.close(); aviso('Stock actualizado: quedan ' + p.stock); dibujar();
  };
  if ($('#ed-p', d)) $('#ed-p', d).onclick = function () { d.close(); formProducto(p); };
  if ($('#del-p', d)) $('#del-p', d).onclick = function () { d.close(); confirmar('Eliminar producto', '¿Eliminar <b>' + esc(p.nombre) + '</b> del inventario? Las ventas pasadas no cambian.', 'Eliminar', function () { D.productos = D.productos.filter(function (x) { return x.id !== p.id; }); registrar('producto', 'Eliminó ' + p.nombre); guardar(); aviso('Producto eliminado'); ir('#/inventario'); }, true); };
}
function csvCelda(v) { v = String(v == null ? '' : v); return /[",;\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; }
function descargar(nombre, contenido, tipo) { var b = new Blob([contenido], { type: tipo || 'text/csv;charset=utf-8' }); var a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = nombre; document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500); }
function exportarInventario() {
  var filas = [['codigo', 'nombre', 'categoria', 'precio', 'costo', 'stock', 'minimo', 'ubicacion', 'nombre_cientifico', 'luz', 'riego']].concat(D.productos.map(function (p) { return [p.codigo, p.nombre, p.categoria, p.precio, puede('inventario') ? p.costo : '', p.stock, p.minimo, p.ubicacion, p.cientifico, p.luz, p.riego]; }));
  descargar('inventario-' + hoyClave() + '.csv', '\ufeff' + filas.map(function (f) { return f.map(csvCelda).join(','); }).join('\n'));
}
function parseCSV(t) {
  t = t.replace(/^\ufeff/, ''); var sep = (t.split('\n')[0].match(/;/g) || []).length > (t.split('\n')[0].match(/,/g) || []).length ? ';' : ',';
  var filas = [], fila = [], celda = '', q = false;
  for (var i = 0; i < t.length; i++) { var ch = t[i];
    if (q) { if (ch === '"') { if (t[i + 1] === '"') { celda += '"'; i++; } else q = false; } else celda += ch; }
    else if (ch === '"') q = true; else if (ch === sep) { fila.push(celda); celda = ''; } else if (ch === '\n' || ch === '\r') { if (ch === '\r' && t[i + 1] === '\n') i++; fila.push(celda); filas.push(fila); fila = []; celda = ''; } else celda += ch; }
  if (celda || fila.length) { fila.push(celda); filas.push(fila); }
  return filas.filter(function (f) { return f.some(function (x) { return x.trim(); }); });
}
function importarInventario() {
  var d = modal('Importar inventario', '<p>Sube un archivo CSV (en Excel o Google Sheets: Archivo, Descargar, CSV). La primera fila debe tener los títulos. Columnas que reconoce:</p><p class="num" style="background:var(--bg);padding:10px;border-radius:8px;font-size:13px">nombre, categoria, precio, costo, stock, minimo, ubicacion, nombre_cientifico, luz, riego</p><p class="suave" style="font-size:13px">Solo <b>nombre</b> es obligatoria. Si el nombre ya existe, se actualiza ese producto en vez de duplicarlo.</p><label class="campo">Archivo CSV<input type="file" id="arch" accept=".csv,text/csv"></label><p class="error" id="err-i"></p>',
    '<button type="button" class="btn" data-cerrar>Cancelar</button><button type="button" class="btn pri" id="go">Importar</button>');
  $('#go', d).onclick = function () {
    var f = $('#arch', d).files[0]; if (!f) { $('#err-i', d).textContent = 'Escoge un archivo.'; return; }
    var r = new FileReader(); r.onload = function () {
      var filas = parseCSV(String(r.result)); if (filas.length < 2) { $('#err-i', d).textContent = 'El archivo está vacío.'; return; }
      var tit = filas[0].map(function (x) { return x.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, '_'); });
      var col = function (n) { return tit.indexOf(n); };
      if (col('nombre') < 0) { $('#err-i', d).textContent = 'Falta la columna "nombre" en la primera fila.'; return; }
      var nuevos = 0, act = 0;
      filas.slice(1).forEach(function (fl) {
        var v = function (n) { var i = col(n); return i >= 0 ? (fl[i] || '').trim() : ''; };
        var nombre = v('nombre'); if (!nombre) return;
        var cat = v('categoria'); var catOk = CATEGORIAS.filter(function (k) { return k.toLowerCase() === cat.toLowerCase(); })[0] || (cat ? cat : 'Plantas de interior');
        if (CATEGORIAS.indexOf(catOk) < 0) CATEGORIAS.push(catOk);
        var ex = D.productos.filter(function (p) { return p.nombre.toLowerCase() === nombre.toLowerCase(); })[0];
        var datos = { nombre: nombre, categoria: catOk };
        ['precio', 'costo', 'minimo'].forEach(function (k) { if (v(k)) datos[k] = numero(v(k)); });
        if (v('ubicacion')) datos.ubicacion = v('ubicacion'); if (v('nombre_cientifico')) datos.cientifico = v('nombre_cientifico'); if (v('luz')) datos.luz = v('luz'); if (v('riego')) datos.riego = v('riego');
        if (ex) { Object.assign(ex, datos); if (v('stock') !== '') { var dif = numero(v('stock')) - ex.stock; if (dif) moverStock(ex, dif, 'Importación (conteo)'); } act++; }
        else { var np = Object.assign({ id: uid(), codigo: siguienteCodigo(), stock: 0, precio: 0, costo: 0, minimo: 0, tipo: 'producto', creado: ahora() }, datos); D.productos.push(np); if (numero(v('stock'))) moverStock(np, numero(v('stock')), 'Inventario inicial'); nuevos++; }
      });
      registrar('producto', 'Importó ' + nuevos + ' productos y actualizó ' + act); guardar(); d.close(); aviso(nuevos + ' nuevos, ' + act + ' actualizados'); dibujar();
    }; r.readAsText(f, 'utf-8');
  };
}

/* ---------- CLIENTES ---------- */
function deudaCliente(id) {
  var fiado = D.ventas.filter(function (v) { return v.clienteId === id && v.pago === 'Fiado' && !v.anulada; }).reduce(function (s, v) { return s + v.total; }, 0);
  var abonos = D.abonos.filter(function (a) { return a.clienteId === id; }).reduce(function (s, a) { return s + a.valor; }, 0);
  return Math.max(0, fiado - abonos);
}
function vClientes(c, top, id) {
  top.innerHTML = '<button class="btn pri" id="nuevo-c">' + ico('mas') + 'Cliente</button>';
  c.innerHTML = '<div class="barra"><label class="buscar">' + ico('buscar') + '<input id="qc" type="search" placeholder="Buscar por nombre o teléfono" aria-label="Buscar cliente"></label></div><div id="resc"></div>';
  function pintar(q) {
    q = (q || '').toLowerCase();
    var l = D.clientes.filter(function (x) { return !q || (x.nombre + ' ' + x.telefono).toLowerCase().indexOf(q) >= 0; }).sort(function (a, b) { return a.nombre.localeCompare(b.nombre); });
    if (!D.clientes.length) { $('#resc').innerHTML = '<div class="card">' + vacioHtml('clientes', 'Aún no hay clientes', 'Guarda a quien te compra para ver su historial, cobrar el fiado y escribirle por WhatsApp.', '<button class="btn pri" data-nc>' + ico('mas') + 'Agregar cliente</button>') + '</div>'; return; }
    $('#resc').innerHTML = '<div class="card" style="padding:4px 12px"><div class="lista">' + (l.length ? l.map(function (x) {
      var compras = D.ventas.filter(function (v) { return v.clienteId === x.id && !v.anulada; }); var tot = compras.reduce(function (s, v) { return s + v.total; }, 0); var deuda = deudaCliente(x.id);
      return '<button class="item" data-c="' + x.id + '"><span class="avatar">' + esc(iniciales(x.nombre)) + '</span><span class="crece"><b>' + esc(x.nombre) + '</b><small>' + esc(x.telefono || 'sin teléfono') + ' · ' + compras.length + (compras.length === 1 ? ' compra' : ' compras') + '</small></span><span class="der"><b class="num">' + $$m(tot) + '</b>' + (deuda ? '<br><span class="tag mal num">Debe ' + $$m(deuda) + '</span>' : '') + '</span></button>';
    }).join('') : '<p class="vacio">Nadie con ese nombre.</p>') + '</div></div>';
  }
  pintar();
  $('#qc').oninput = function (e) { pintar(e.target.value); };
  c.addEventListener('click', function (e) { var t = e.target.closest('[data-c]'); if (t) fichaCliente(t.dataset.c); if (e.target.closest('[data-nc]')) formCliente(); });
  $('#nuevo-c').onclick = function () { formCliente(); };
  if (id && porId('clientes', id)) { limpiarId('#/clientes'); fichaCliente(id); }
}
function formCliente(cl, alGuardar) {
  var nuevo = !cl; cl = cl || { nombre: '', telefono: '', notas: '' };
  var d = modal(nuevo ? 'Agregar cliente' : 'Editar cliente', '<div class="filas"><label class="campo">Nombre<input name="nombre" required maxlength="60" value="' + esc(cl.nombre) + '" autocomplete="off"></label><label class="campo">Celular<small>Para escribirle por WhatsApp</small><input name="telefono" inputmode="tel" value="' + esc(cl.telefono) + '" placeholder="300 123 4567" autocomplete="off"></label><label class="campo">Notas<textarea name="notas" placeholder="Le gustan las orquídeas, vive en el centro">' + esc(cl.notas) + '</textarea></label><p class="error" id="err-c"></p></div>',
    '<button type="button" class="btn" data-cerrar>Cancelar</button><button type="submit" class="btn pri">' + (nuevo ? 'Agregar cliente' : 'Guardar') + '</button>');
  d.querySelector('form').onsubmit = function (e) {
    e.preventDefault(); var f = datosForm(e.target); if (!f.nombre) { $('#err-c', d).textContent = 'Escribe el nombre.'; return; }
    if (nuevo) { var n = { id: uid(), nombre: f.nombre, telefono: f.telefono, notas: f.notas, creado: ahora() }; D.clientes.push(n); guardar(); d.close(); aviso('Cliente agregado'); if (alGuardar) alGuardar(n); else dibujar(); }
    else { Object.assign(cl, f); guardar(); d.close(); aviso('Cliente guardado'); dibujar(); }
  };
}
function fichaCliente(id) {
  var cl = porId('clientes', id); if (!cl) return;
  var compras = D.ventas.filter(function (v) { return v.clienteId === id && !v.anulada; });
  var tot = compras.reduce(function (s, v) { return s + v.total; }, 0), deuda = deudaCliente(id);
  var d = modal(cl.nombre, '<p class="suave" style="margin:0 0 12px">' + esc(cl.telefono || 'Sin teléfono') + (cl.notas ? ' · ' + esc(cl.notas) : '') + '</p>' +
    '<div class="kpis" style="grid-template-columns:repeat(3,1fr)"><div class="kpi"><span>Compras</span><b class="num">' + compras.length + '</b></div><div class="kpi"><span>Total</span><b class="num">' + $$m(tot) + '</b></div><div class="kpi"><span>Debe</span><b class="num" style="color:' + (deuda ? 'var(--rojo)' : 'inherit') + '">' + $$m(deuda) + '</b></div></div>' +
    (deuda ? '<div class="card" style="margin-top:12px"><h2>Registrar pago del fiado</h2><div class="filas dos-c"><label class="campo">Valor<input id="ab-v" inputmode="numeric" value="' + deuda + '"></label><label class="campo">Cómo paga<select id="ab-m">' + PAGOS.filter(function (p) { return p !== 'Fiado'; }).map(function (p) { return '<option>' + p + '</option>'; }).join('') + '</select></label></div><button type="button" class="btn pri" id="ab-b" style="margin-top:10px">Registrar pago</button></div>' : '') +
    '<h3 style="font-size:14px;margin:16px 0 6px">Historial</h3>' + (compras.length ? '<div class="lista">' + compras.slice().reverse().slice(0, 15).map(function (v) { return '<div class="item" style="cursor:default"><span class="crece"><b style="font-weight:500">Venta #' + v.numero + ' · ' + v.items.map(function (i) { return i.cant + ' ' + i.nombre; }).join(', ') + '</b><small>' + fechaHora(v.fecha) + ' · ' + v.pago + '</small></span><b class="num">' + $$m(v.total) + '</b></div>'; }).join('') + '</div>' : '<p class="suave">Todavía no tiene compras.</p>'),
    (puede('inventario') ? '<button type="button" class="btn peligro" id="del-c">' + ico('basura') + 'Eliminar</button>' : '') + '<button type="button" class="btn" id="ed-c">' + ico('editar') + 'Editar</button>' + (cl.telefono ? '<a class="btn wa" target="_blank" rel="noopener" href="' + waLink(cl.telefono, 'Hola ' + cl.nombre.split(' ')[0] + ', te escribimos de ' + D.negocio.nombre + '.') + '">' + ico('wa') + 'WhatsApp</a>' : ''), { ancho: true, sinFoco: true });
  $('#ed-c', d).onclick = function () { d.close(); formCliente(cl); };
  if ($('#ab-b', d)) $('#ab-b', d).onclick = function () {
    var v = numero($('#ab-v', d).value); if (v <= 0) return;
    D.abonos.push({ id: uid(), clienteId: id, valor: Math.min(v, deuda), metodo: $('#ab-m', d).value, quien: yo.nombre, fecha: ahora(), cajaId: D.caja.abierta ? D.caja.id : '' });
    registrar('abono', cl.nombre + ' pagó ' + $$m(v) + ' del fiado'); guardar(); d.close(); aviso('Pago registrado'); dibujar();
  };
  if ($('#del-c', d)) $('#del-c', d).onclick = function () { d.close(); confirmar('Eliminar cliente', '¿Eliminar a <b>' + esc(cl.nombre) + '</b>? Sus ventas quedan guardadas sin nombre.', 'Eliminar', function () { D.clientes = D.clientes.filter(function (x) { return x.id !== id; }); guardar(); ir('#/clientes'); }, true); };
}
function elegirCliente(actual, alElegir) {
  var d = modal('Cliente', '<label class="buscar" style="display:block;margin-bottom:10px">' + ico('buscar') + '<input id="qq" type="search" placeholder="Buscar cliente" aria-label="Buscar cliente"></label><div class="lista" id="lc"></div>', '<button type="button" class="btn" id="sin">Sin cliente</button><button type="button" class="btn pri" id="nc">' + ico('mas') + 'Nuevo cliente</button>');
  function pintar(q) { q = (q || '').toLowerCase(); $('#lc', d).innerHTML = D.clientes.filter(function (x) { return !q || (x.nombre + ' ' + x.telefono).toLowerCase().indexOf(q) >= 0; }).slice(0, 30).map(function (x) { return '<button type="button" class="item" data-e="' + x.id + '"><span class="avatar">' + esc(iniciales(x.nombre)) + '</span><span class="crece"><b>' + esc(x.nombre) + '</b><small>' + esc(x.telefono || '') + '</small></span>' + (x.id === actual ? ico('check', ' width="18"') : '') + '</button>'; }).join('') || '<p class="suave">Sin clientes guardados.</p>'; }
  pintar(); $('#qq', d).oninput = function (e) { pintar(e.target.value); };
  $('#lc', d).onclick = function (e) { var t = e.target.closest('[data-e]'); if (t) { d.close(); alElegir(t.dataset.e); } };
  $('#sin', d).onclick = function () { d.close(); alElegir(''); };
  $('#nc', d).onclick = function () { d.close(); formCliente(null, function (n) { alElegir(n.id); }); };
}
function elegirProducto(alElegir, soloConStock) {
  var d = modal('Agregar producto', '<label class="buscar" style="display:block;margin-bottom:10px">' + ico('buscar') + '<input id="qp" type="search" placeholder="Buscar producto o código" aria-label="Buscar producto"></label><div class="lista" id="lp"></div>', '<button type="button" class="btn" id="libre">Producto libre</button>' + (puede('inventario') ? '<button type="button" class="btn pri" id="np">' + ico('mas') + 'Crear producto</button>' : ''));
  function pintar(q) { q = (q || '').toLowerCase(); var l = D.productos.filter(function (p) { return !q || (p.nombre + ' ' + p.codigo).toLowerCase().indexOf(q) >= 0; }).slice(0, 40); $('#lp', d).innerHTML = l.map(function (p) { return '<button type="button" class="item" data-e="' + p.id + '"><span class="mini">' + esc(iniciales(p.nombre)) + '</span><span class="crece"><b>' + esc(p.nombre) + '</b><small>' + esc(p.codigo) + ' · ' + (p.tipo === 'servicio' ? 'servicio' : 'quedan ' + p.stock) + '</small></span><b class="num">' + $$m(p.precio) + '</b></button>'; }).join('') || '<p class="suave">No hay productos con ese nombre.</p>'; }
  pintar(); $('#qp', d).oninput = function (e) { pintar(e.target.value); };
  $('#lp', d).onclick = function (e) { var t = e.target.closest('[data-e]'); if (t) { d.close(); var p = porId('productos', t.dataset.e); alElegir({ productoId: p.id, nombre: p.nombre, precio: p.precio, cant: 1 }); } };
  $('#libre', d).onclick = function () { d.close(); var x = modal('Producto libre', '<div class="filas"><label class="campo">Descripción<input name="n" required placeholder="Arreglo especial, envío a domicilio"></label><label class="campo">Precio<input name="p" inputmode="numeric" required></label></div>', '<button type="button" class="btn" data-cerrar>Cancelar</button><button type="submit" class="btn pri">Agregar</button>'); x.querySelector('form').onsubmit = function (e) { e.preventDefault(); var f = datosForm(e.target); if (!f.n) return; x.close(); alElegir({ productoId: '', nombre: f.n, precio: numero(f.p), cant: 1 }); }; };
  if ($('#np', d)) $('#np', d).onclick = function () { d.close(); formProducto(null, function (p) { alElegir({ productoId: p.id, nombre: p.nombre, precio: p.precio, cant: 1 }); }); };
}

/* ---------- CAJA ---------- */
var carrito = { items: [], clienteId: '', descuento: 0, pago: 'Efectivo', recibido: '', cotizacionId: '' };
function totalCarrito() { var sub = carrito.items.reduce(function (s, i) { return s + i.precio * i.cant; }, 0); return { sub: sub, total: Math.max(0, sub - (carrito.descuento || 0)) }; }
function vCaja(c, top) {
  if (!D.caja.abierta) {
    top.innerHTML = '';
    var ult = D.cierres[D.cierres.length - 1];
    c.innerHTML = '<div class="card" style="max-width:520px;margin:20px auto;text-align:center"><div class="vacio" style="padding-bottom:6px">' + ico('caja') + '<b>La caja está cerrada</b><p>Escribe con cuánto efectivo empiezas el día para poder cuadrar al cerrar.</p></div><form id="f-abrir" class="filas" style="text-align:left"><label class="campo">Base en efectivo<input name="base" inputmode="numeric" placeholder="200000" value="' + (ult ? ult.contado || '' : '') + '"></label><button class="btn pri grande" type="submit">Abrir caja</button></form>' + (ult ? '<p class="suave" style="font-size:13px;margin-top:12px">Último cierre: ' + fechaHora(ult.fecha) + ' por ' + esc(ult.quien) + ', ' + $$m(ult.total) + ' en ventas.</p>' : '') + '</div>' + historialCierres();
    $('#f-abrir').onsubmit = function (e) { e.preventDefault(); D.caja = { abierta: true, id: uid(), base: numero(datosForm(e.target).base), abiertaEn: ahora(), quien: yo.nombre }; registrar('caja', 'Abrió la caja con base de ' + $$m(D.caja.base)); guardar(); aviso('Caja abierta'); dibujar(); };
    return;
  }
  top.innerHTML = '<button class="btn" id="cerrar-caja">' + ico('candado') + 'Cerrar caja</button>';
  $('#cerrar-caja').onclick = cerrarCaja;
  c.innerHTML = '<div class="caja"><div><div class="barra"><label class="buscar">' + ico('buscar') + '<input id="qcaja" type="search" placeholder="Buscar producto o código" aria-label="Buscar producto"></label><button class="btn" id="libre-c">Producto libre</button></div><div class="productos" id="prods"></div></div><div class="card ticket" id="ticket"></div></div><button type="button" class="btn pri grande ir-ticket" id="ir-ticket" hidden></button>';
  function pintarProds(q) {
    q = (q || '').toLowerCase();
    var l = D.productos.filter(function (p) { return !q || (p.nombre + ' ' + p.codigo).toLowerCase().indexOf(q) >= 0; });
    var vendidos = {}; D.ventas.slice(-300).forEach(function (v) { v.items.forEach(function (i) { if (i.productoId) vendidos[i.productoId] = (vendidos[i.productoId] || 0) + i.cant; }); });
    l.sort(function (a, b) { return (vendidos[b.id] || 0) - (vendidos[a.id] || 0) || a.nombre.localeCompare(b.nombre); });
    $('#prods').innerHTML = l.length ? l.slice(0, 60).map(function (p) { var ag = p.tipo !== 'servicio' && p.stock <= 0; return '<button class="prod' + (ag ? ' agotado' : '') + '" data-add="' + p.id + '"><b>' + esc(p.nombre) + '</b><small>' + (p.tipo === 'servicio' ? 'Servicio' : ag ? 'Agotado' : 'Quedan ' + p.stock) + '</small><span class="precio num">' + $$m(p.precio) + '</span></button>'; }).join('') : '<div class="card" style="grid-column:1/-1">' + (D.productos.length ? vacioHtml('buscar', 'Sin resultados', 'Prueba con otra palabra o usa “Producto libre”.') : vacioHtml('inventario', 'No hay productos todavía', 'Agrega productos en Inventario o vende con “Producto libre”.', puede('inventario') ? '<a class="btn pri" href="#/inventario">Ir al inventario</a>' : '')) + '</div>';
  }
  pintarProds();
  $('#qcaja').oninput = function (e) { pintarProds(e.target.value); };
  $('#prods').onclick = function (e) { var t = e.target.closest('[data-add]'); if (!t) return; var p = porId('productos', t.dataset.add); agregarAlCarrito({ productoId: p.id, nombre: p.nombre, precio: p.precio, cant: 1 }); };
  $('#libre-c').onclick = function () { elegirProducto(agregarAlCarrito); };
  pintarTicket();
}
function agregarAlCarrito(it) {
  var ex = it.productoId && carrito.items.filter(function (i) { return i.productoId === it.productoId; })[0];
  if (ex) ex.cant += it.cant; else carrito.items.push(it);
  pintarTicket();
}
function pintarTicket() {
  var t = $('#ticket'); if (!t) return;
  var tot = totalCarrito(), cl = carrito.clienteId ? porId('clientes', carrito.clienteId) : null;
  var cambio = carrito.pago === 'Efectivo' && numero(carrito.recibido) > tot.total ? numero(carrito.recibido) - tot.total : 0;
  t.innerHTML = '<h2>Venta nueva <small>' + (carrito.items.length ? carrito.items.reduce(function (s, i) { return s + i.cant; }, 0) + ' unidades' : '') + '</small></h2>' +
    '<button type="button" class="item" id="t-cli" style="border:1px dashed var(--linea2);border-radius:10px;padding:10px"><span class="avatar">' + (cl ? esc(iniciales(cl.nombre)) : '+') + '</span><span class="crece"><b>' + (cl ? esc(cl.nombre) : 'Agregar cliente') + '</b><small>' + (cl ? esc(cl.telefono || '') : 'Opcional, necesario para fiado') + '</small></span>' + ico('flecha', ' width="18"') + '</button>' +
    (carrito.items.length ? carrito.items.map(function (i, k) { return '<div class="linea"><b>' + esc(i.nombre) + '</b><b class="num der">' + $$m(i.precio * i.cant) + '</b><div class="cant"><button type="button" data-menos="' + k + '" aria-label="Quitar uno">−</button><span class="num" style="min-width:22px;text-align:center">' + i.cant + '</span><button type="button" data-mas="' + k + '" aria-label="Sumar uno">+</button></div><input class="num" data-precio="' + k + '" inputmode="numeric" value="' + i.precio + '" aria-label="Precio unitario de ' + esc(i.nombre) + '"></div>'; }).join('') : '<p class="vacio" style="padding:22px 6px">Toca un producto para agregarlo.</p>') +
    '<div class="totales"><span>Subtotal</span><span class="num der">' + $$m(tot.sub) + '</span><label for="desc" class="suave">Descuento</label><input id="desc" class="num" inputmode="numeric" value="' + (carrito.descuento || '') + '" placeholder="0" style="width:120px;min-height:32px;text-align:right;justify-self:end"><span class="fuerte">Total</span><span class="total num der">' + $$m(tot.total) + '</span></div>' +
    '<div class="suave" style="font-size:13px;font-weight:600">Cómo paga</div><div class="pagos">' + PAGOS.map(function (p) { return '<button type="button" data-pago="' + p + '" class="' + (carrito.pago === p ? 'on' : '') + '">' + p + '</button>'; }).join('') + '</div>' +
    (carrito.pago === 'Efectivo' ? '<div class="filas dos-c" style="align-items:end;margin-bottom:12px"><label class="campo">Recibe<input id="recibe" class="num" inputmode="numeric" value="' + esc(carrito.recibido) + '" placeholder="' + tot.total + '"></label><div class="der"><span class="suave" style="font-size:13px">Cambio</span><br><b class="num" style="font-size:20px">' + $$m(cambio) + '</b></div></div>' : '') +
    (carrito.pago === 'Fiado' && !cl ? '<p class="error" style="margin:0 0 10px">Para fiar, agrega el cliente.</p>' : '') +
    '<div class="acciones"><button type="button" class="btn" id="vaciar"' + (carrito.items.length ? '' : ' disabled') + '>Vaciar</button><button type="button" class="btn pri grande" id="cobrar" style="flex:1"' + (carrito.items.length && !(carrito.pago === 'Fiado' && !cl) ? '' : ' disabled') + '>Cobrar ' + $$m(tot.total) + '</button></div>';
  var irT = $('#ir-ticket'); if (irT) { var und = carrito.items.reduce(function (s, i) { return s + i.cant; }, 0); irT.hidden = !und; irT.textContent = 'Ver venta · ' + und + (und === 1 ? ' unidad · ' : ' unidades · ') + $$m(tot.total); irT.onclick = function () { t.scrollIntoView({ behavior: 'smooth', block: 'start' }); }; }
  $('#t-cli').onclick = function () { elegirCliente(carrito.clienteId, function (id) { carrito.clienteId = id; pintarTicket(); }); };
  $$('[data-mas]', t).forEach(function (b) { b.onclick = function () { carrito.items[b.dataset.mas].cant++; pintarTicket(); }; });
  $$('[data-menos]', t).forEach(function (b) { b.onclick = function () { var i = carrito.items[b.dataset.menos]; i.cant--; if (i.cant <= 0) carrito.items.splice(b.dataset.menos, 1); pintarTicket(); }; });
  $$('[data-precio]', t).forEach(function (inp) { inp.onchange = function () { carrito.items[inp.dataset.precio].precio = numero(inp.value); pintarTicket(); }; });
  $$('[data-pago]', t).forEach(function (b) { b.onclick = function () { carrito.pago = b.dataset.pago; pintarTicket(); }; });
  $('#desc').onchange = function (e) { carrito.descuento = numero(e.target.value); pintarTicket(); };
  if ($('#recibe')) $('#recibe').onchange = function (e) { carrito.recibido = e.target.value; pintarTicket(); };
  $('#vaciar').onclick = function () { carrito = { items: [], clienteId: '', descuento: 0, pago: 'Efectivo', recibido: '', cotizacionId: '' }; pintarTicket(); };
  $('#cobrar').onclick = cobrar;
}
function cobrar() {
  var tot = totalCarrito();
  var faltan = carrito.items.filter(function (i) { var p = i.productoId && porId('productos', i.productoId); return p && p.tipo !== 'servicio' && p.stock < i.cant; });
  function hacer() {
    D.contadores.venta = (D.contadores.venta || 0) + 1;
    var v = { id: uid(), numero: D.contadores.venta, items: carrito.items.map(function (i) { return { productoId: i.productoId, nombre: i.nombre, precio: i.precio, cant: i.cant }; }), subtotal: tot.sub, descuento: carrito.descuento || 0, total: tot.total, pago: carrito.pago, clienteId: carrito.clienteId, quien: yo.nombre, fecha: ahora(), cajaId: D.caja.id };
    v.items.forEach(function (i) { var p = i.productoId && porId('productos', i.productoId); if (p && p.tipo !== 'servicio') moverStock(p, -i.cant, 'Venta', '#' + v.numero); });
    D.ventas.push(v);
    if (carrito.cotizacionId) { var q = porId('cotizaciones', carrito.cotizacionId); if (q) { q.estado = 'ganada'; q.ventaId = v.id; } }
    var cl = v.clienteId ? porId('clientes', v.clienteId) : null;
    registrar('venta', 'Venta #' + v.numero + ' por ' + $$m(v.total) + ' (' + v.pago + ')' + (cl ? ' a ' + cl.nombre : ''));
    guardar();
    carrito = { items: [], clienteId: '', descuento: 0, pago: 'Efectivo', recibido: '', cotizacionId: '' };
    var recibo = 'Hola' + (cl ? ' ' + cl.nombre.split(' ')[0] : '') + ', gracias por tu compra en ' + D.negocio.nombre + ' 🌿\n\n' + v.items.map(function (i) { return i.cant + ' × ' + i.nombre + ': ' + $$m(i.precio * i.cant); }).join('\n') + (v.descuento ? '\nDescuento: −' + $$m(v.descuento) : '') + '\nTotal: ' + $$m(v.total) + ' (' + v.pago + ')\n\nCualquier duda con tus plantas, escríbenos por aquí.';
    var d = modal('Venta #' + v.numero + ' registrada', '<div class="vacio" style="padding:8px">' + ico('check', ' style="color:var(--hoja)"') + '<b class="num" style="font-size:26px">' + $$m(v.total) + '</b><p>' + v.pago + (cl ? ' · ' + esc(cl.nombre) : '') + '. El inventario ya se descontó.</p></div>', (cl && cl.telefono ? '<a class="btn wa" target="_blank" rel="noopener" href="' + waLink(cl.telefono, recibo) + '">' + ico('wa') + 'Enviar recibo</a>' : '') + '<button type="button" class="btn pri" data-cerrar>Nueva venta</button>', { alCerrar: function () { dibujar(); } });
  }
  if (faltan.length) confirmar('Stock insuficiente', 'Según el inventario no alcanza: ' + faltan.map(function (i) { return '<b>' + esc(i.nombre) + '</b>'; }).join(', ') + '. ¿Registrar la venta igual? El stock quedará en negativo hasta que lo ajustes.', 'Registrar venta', hacer);
  else hacer();
}
function resumenCaja() {
  var vs = D.ventas.filter(function (v) { return v.cajaId === D.caja.id && !v.anulada; }), por = {};
  vs.forEach(function (v) { por[v.pago] = (por[v.pago] || 0) + v.total; });
  var abonos = D.abonos.filter(function (a) { return a.cajaId === D.caja.id; }), abEf = 0;
  abonos.forEach(function (a) { if (a.metodo === 'Efectivo') abEf += a.valor; else por[a.metodo + ' (pago fiado)'] = (por[a.metodo + ' (pago fiado)'] || 0) + a.valor; });
  if (abEf) por['Efectivo (pago fiado)'] = abEf;
  return { ventas: vs, por: por, total: vs.reduce(function (s, v) { return s + v.total; }, 0), esperado: (D.caja.base || 0) + (por.Efectivo || 0) + abEf };
}
function cerrarCaja() {
  var r = resumenCaja();
  var d = modal('Cerrar caja', '<p class="suave" style="margin-top:0">Abierta a las ' + hora(D.caja.abiertaEn) + ' por ' + esc(D.caja.quien) + ' · ' + r.ventas.length + ' ventas</p><div class="leyenda" style="margin-bottom:14px"><span>Base</span><b class="num">' + $$m(D.caja.base) + '</b>' + Object.keys(r.por).map(function (k) { return '<span>' + esc(k) + '</span><b class="num">' + $$m(r.por[k]) + '</b>'; }).join('') + '<span class="fuerte">Efectivo que debe haber</span><b class="num" style="font-size:18px">' + $$m(r.esperado) + '</b></div><label class="campo">Efectivo contado<input id="contado" inputmode="numeric" placeholder="' + r.esperado + '"></label><p id="dif" class="fuerte" style="margin-top:8px"></p><label class="campo" style="margin-top:8px">Nota<textarea id="nota-c" placeholder="Opcional"></textarea></label>',
    '<button type="button" class="btn" data-cerrar>Cancelar</button><button type="button" class="btn pri" id="ok-c">Cerrar caja</button>');
  $('#contado', d).oninput = function (e) { var dif = numero(e.target.value) - r.esperado; $('#dif', d).textContent = e.target.value ? (dif === 0 ? 'La caja cuadra exacto.' : dif > 0 ? 'Sobran ' + $$m(dif) : 'Faltan ' + $$m(-dif)) : ''; $('#dif', d).style.color = dif < 0 ? 'var(--rojo)' : 'var(--hoja)'; };
  $('#ok-c', d).onclick = function () {
    var contado = $('#contado', d).value === '' ? r.esperado : numero($('#contado', d).value);
    D.cierres.push({ id: D.caja.id, abiertaEn: D.caja.abiertaEn, fecha: ahora(), quien: yo.nombre, base: D.caja.base, por: r.por, total: r.total, esperado: r.esperado, contado: contado, diferencia: contado - r.esperado, nota: $('#nota-c', d).value, ventas: r.ventas.length });
    registrar('caja', 'Cerró la caja: ' + $$m(r.total) + ' en ventas' + (contado !== r.esperado ? ', diferencia ' + $$m(contado - r.esperado) : ''));
    D.caja = { abierta: false }; guardar(); d.close(); aviso('Caja cerrada'); dibujar();
  };
}
function historialCierres() {
  if (!D.cierres.length) return '';
  return '<div class="card" style="max-width:760px;margin:0 auto"><h2>Cierres anteriores</h2><div class="lista">' + D.cierres.slice().reverse().slice(0, 15).map(function (k) { return '<div class="item" style="cursor:default"><span class="crece"><b>' + fechaHora(k.fecha) + '</b><small>' + esc(k.quien) + ' · ' + k.ventas + ' ventas</small></span><span class="der"><b class="num">' + $$m(k.total) + '</b><br>' + (k.diferencia ? '<span class="tag ' + (k.diferencia < 0 ? 'mal' : 'aviso') + ' num">' + (k.diferencia < 0 ? 'Faltó ' : 'Sobró ') + $$m(Math.abs(k.diferencia)) + '</span>' : '<span class="tag ok">Cuadró</span>') + '</span></div>'; }).join('') + '</div></div>';
}

/* ---------- COTIZACIONES ---------- */
var tabCotiz = 'nueva';
function totalCotiz(q) { return Math.max(0, q.items.reduce(function (s, i) { return s + i.precio * i.cant; }, 0) - (q.descuento || 0)); }
function vCotizaciones(c, top, id) {
  top.innerHTML = '<button class="btn pri" id="nueva-q">' + ico('mas') + 'Cotización</button>';
  $('#nueva-q').onclick = function () { formCotizacion(); };
  var abiertas = D.cotizaciones.filter(function (q) { return ['nueva', 'enviada', 'aceptada'].indexOf(q.estado) >= 0; });
  var mes = hoyClave().slice(0, 7), delMes = D.cotizaciones.filter(function (q) { return q.fecha.slice(0, 7) === mes && (q.estado === 'ganada' || q.estado === 'perdida'); });
  var ganadas = delMes.filter(function (q) { return q.estado === 'ganada'; }).length;
  if (!D.cotizaciones.length) { c.innerHTML = '<div class="card">' + vacioHtml('cotiz', 'Sin cotizaciones', 'Cuando alguien pregunte precios por WhatsApp, arma aquí la cotización y envíala con un toque.', '<button class="btn pri" data-nq>' + ico('mas') + 'Nueva cotización</button>') + '</div>'; $('[data-nq]', c).onclick = function () { formCotizacion(); }; return; }
  c.innerHTML = '<div class="kpis" style="margin-bottom:14px;grid-template-columns:repeat(3,1fr)"><div class="kpi"><span>Abiertas</span><b class="num">' + abiertas.length + '</b></div><div class="kpi"><span>Por cerrar</span><b class="num">' + $$m(abiertas.reduce(function (s, q) { return s + totalCotiz(q); }, 0)) + '</b></div><div class="kpi"><span>Cierre del mes</span><b class="num">' + (delMes.length ? Math.round(ganadas / delMes.length * 100) + '%' : '—') + '</b></div></div>' +
    '<div class="chipset solo-celular" style="margin-bottom:12px">' + ESTADOS.map(function (e) { var n = D.cotizaciones.filter(function (q) { return q.estado === e[0]; }).length; return '<button class="chip ' + (tabCotiz === e[0] ? 'on' : '') + '" data-tab="' + e[0] + '">' + e[1] + ' · ' + n + '</button>'; }).join('') + '</div>' +
    '<div class="tablero solo-escritorio">' + ESTADOS.map(function (e) { var l = D.cotizaciones.filter(function (q) { return q.estado === e[0]; }).slice().reverse(); return '<div class="columna"><h3><span class="punto" style="color:' + colorEstado(e[0]) + '"></span>' + e[1] + '<small>' + l.length + '</small></h3>' + l.map(tarjetaCotiz).join('') + '</div>'; }).join('') + '</div>' +
    '<div class="solo-celular">' + (D.cotizaciones.filter(function (q) { return q.estado === tabCotiz; }).slice().reverse().map(tarjetaCotiz).join('') || '<p class="vacio">Nada en esta columna.</p>') + '</div>';
  $$('[data-tab]', c).forEach(function (b) { b.onclick = function () { tabCotiz = b.dataset.tab; vCotizaciones(c, top); }; });
  c.addEventListener('click', function (e) { var t = e.target.closest('[data-q]'); if (t) fichaCotiz(t.dataset.q); });
  if (id && porId('cotizaciones', id)) { limpiarId('#/cotizaciones'); fichaCotiz(id); }
}
function colorEstado(e) { return { nueva: '#6B7A73', enviada: '#2D6E95', aceptada: '#C88A12', ganada: '#2F7A4F', perdida: '#C23A2B' }[e]; }
function tarjetaCotiz(q) { var cl = q.clienteId ? porId('clientes', q.clienteId) : null; return '<button class="cotiz" data-q="' + q.id + '"><b>' + esc(cl ? cl.nombre : q.nombreCliente || 'Sin cliente') + '</b><small class="suave">' + esc(q.items.map(function (i) { return i.cant + ' ' + i.nombre; }).join(', ')) + '</small><span class="fila"><span>#' + q.numero + ' · ' + fecha(q.fecha) + '</span><b class="num" style="color:var(--texto)">' + $$m(totalCotiz(q)) + '</b></span></button>'; }
function textoCotiz(q) { var cl = q.clienteId ? porId('clientes', q.clienteId) : null; return 'Hola' + (cl ? ' ' + cl.nombre.split(' ')[0] : '') + ', te comparto la cotización de ' + D.negocio.nombre + ' 🌿\n\n' + q.items.map(function (i) { return '• ' + i.cant + ' × ' + i.nombre + ': ' + $$m(i.precio * i.cant); }).join('\n') + (q.descuento ? '\nDescuento: −' + $$m(q.descuento) : '') + '\n\n*Total: ' + $$m(totalCotiz(q)) + '*' + (q.nota ? '\n\n' + q.nota : '') + '\n\nTe lo separamos y lo puedes recoger en el vivero (Calle 14 # 3-19, Bremen) o te lo enviamos a domicilio en Mosquera.'; }
function formCotizacion(q) {
  var nuevo = !q; q = q || { items: [], clienteId: '', descuento: 0, nota: '' };
  var borr = JSON.parse(JSON.stringify(q));
  var d = modal(nuevo ? 'Nueva cotización' : 'Editar cotización #' + q.numero, '<div id="qcont"></div>', '<button type="button" class="btn" data-cerrar>Cancelar</button><button type="submit" class="btn pri">' + (nuevo ? 'Guardar cotización' : 'Guardar cambios') + '</button>', { ancho: true, sinFoco: true });
  function pintar() {
    var cl = borr.clienteId ? porId('clientes', borr.clienteId) : null, tot = totalCotiz(borr);
    $('#qcont', d).innerHTML = '<button type="button" class="item" id="q-cli" style="border:1px dashed var(--linea2);border-radius:10px;padding:10px;margin-bottom:10px"><span class="avatar">' + (cl ? esc(iniciales(cl.nombre)) : '+') + '</span><span class="crece"><b>' + (cl ? esc(cl.nombre) : 'Escoger cliente') + '</b><small>' + (cl ? esc(cl.telefono || 'sin teléfono') : 'Con su celular puedes enviarla por WhatsApp') + '</small></span></button>' +
      '<div class="lista">' + borr.items.map(function (i, k) { return '<div class="item" style="cursor:default;flex-wrap:wrap"><span class="crece"><b>' + esc(i.nombre) + '</b></span><span class="cant" style="display:flex;gap:6px;align-items:center"><button type="button" class="btn peq" data-m="' + k + '" aria-label="Quitar uno">−</button><span class="num">' + i.cant + '</span><button type="button" class="btn peq" data-s="' + k + '" aria-label="Sumar uno">+</button><input data-p="' + k + '" class="num" inputmode="numeric" value="' + i.precio + '" style="width:110px;min-height:32px;text-align:right" aria-label="Precio de ' + esc(i.nombre) + '"></span></div>'; }).join('') + '</div>' +
      '<button type="button" class="btn" id="q-add" style="margin:10px 0">' + ico('mas') + 'Agregar producto</button>' +
      '<div class="filas dos-c"><label class="campo">Descuento<input id="q-desc" inputmode="numeric" value="' + (borr.descuento || '') + '" placeholder="0"></label><div class="der" style="align-self:end"><span class="suave">Total</span><br><b class="num" style="font-size:24px">' + $$m(tot) + '</b></div></div><label class="campo" style="margin-top:10px">Nota para el cliente<textarea id="q-nota" placeholder="Precio válido por 8 días. Incluye matera y moño.">' + esc(borr.nota) + '</textarea></label><p class="error" id="err-q"></p>';
    $('#q-cli', d).onclick = function () { elegirCliente(borr.clienteId, function (id) { borr.clienteId = id; pintar(); }); };
    $('#q-add', d).onclick = function () { elegirProducto(function (it) { var ex = it.productoId && borr.items.filter(function (x) { return x.productoId === it.productoId; })[0]; if (ex) ex.cant++; else borr.items.push(it); pintar(); }); };
    $$('[data-s]', d).forEach(function (b) { b.onclick = function () { borr.items[b.dataset.s].cant++; pintar(); }; });
    $$('[data-m]', d).forEach(function (b) { b.onclick = function () { var i = borr.items[b.dataset.m]; i.cant--; if (i.cant <= 0) borr.items.splice(b.dataset.m, 1); pintar(); }; });
    $$('[data-p]', d).forEach(function (inp) { inp.onchange = function () { borr.items[inp.dataset.p].precio = numero(inp.value); pintar(); }; });
    $('#q-desc', d).onchange = function (e) { borr.descuento = numero(e.target.value); pintar(); };
    $('#q-nota', d).oninput = function (e) { borr.nota = e.target.value; };
  }
  pintar();
  d.querySelector('form').onsubmit = function (e) {
    e.preventDefault(); if (!borr.items.length) { $('#err-q', d).textContent = 'Agrega al menos un producto.'; return; }
    if (nuevo) { D.contadores.cotizacion = (D.contadores.cotizacion || 0) + 1; var n = Object.assign({ id: uid(), numero: D.contadores.cotizacion, estado: 'nueva', fecha: ahora(), quien: yo.nombre }, borr); D.cotizaciones.push(n); registrar('cotizacion', 'Cotización #' + n.numero + ' por ' + $$m(totalCotiz(n))); guardar(); d.close(); aviso('Cotización guardada'); tabCotiz = 'nueva'; ir('#/cotizaciones/' + n.id); }
    else { Object.assign(q, { items: borr.items, clienteId: borr.clienteId, descuento: borr.descuento, nota: borr.nota }); guardar(); d.close(); aviso('Cambios guardados'); dibujar(); }
  };
}
function fichaCotiz(id) {
  var q = porId('cotizaciones', id); if (!q) return;
  var cl = q.clienteId ? porId('clientes', q.clienteId) : null;
  var d = modal('Cotización #' + q.numero, '<p style="margin:0 0 10px"><span class="tag" style="background:' + colorEstado(q.estado) + '22;color:' + colorEstado(q.estado) + '">' + ESTADOS.filter(function (e) { return e[0] === q.estado; })[0][1] + '</span> <span class="suave">' + fechaHora(q.fecha) + ' · ' + esc(q.quien) + '</span></p><p class="fuerte" style="margin:0 0 6px">' + esc(cl ? cl.nombre + (cl.telefono ? ' · ' + cl.telefono : '') : 'Sin cliente') + '</p>' +
    '<div class="lista">' + q.items.map(function (i) { return '<div class="item" style="cursor:default"><span class="crece"><b style="font-weight:500">' + i.cant + ' × ' + esc(i.nombre) + '</b><small class="num">' + $$m(i.precio) + ' c/u</small></span><b class="num">' + $$m(i.precio * i.cant) + '</b></div>'; }).join('') + '</div>' + (q.descuento ? '<p class="der suave num">Descuento −' + $$m(q.descuento) + '</p>' : '') + '<p class="der" style="font-size:22px;font-weight:800;margin:8px 0" class="num">' + $$m(totalCotiz(q)) + '</p>' + (q.nota ? '<p class="suave">' + esc(q.nota) + '</p>' : '') +
    (q.estado === 'perdida' && q.razon ? '<p class="tag mal">Razón: ' + esc(q.razon) + '</p>' : '') +
    '<div class="sep"></div><div class="suave" style="font-size:13px;font-weight:600;margin-bottom:6px">Mover a</div><div class="chipset">' + ESTADOS.filter(function (e) { return e[0] !== q.estado && e[0] !== 'ganada'; }).map(function (e) { return '<button type="button" class="chip" data-est="' + e[0] + '">' + e[1] + '</button>'; }).join('') + '</div>',
    (q.estado !== 'ganada' ? '<button type="button" class="btn" id="ed-q">' + ico('editar') + 'Editar</button>' : '') + (cl && cl.telefono ? '<a class="btn wa" id="wa-q" target="_blank" rel="noopener" href="' + waLink(cl.telefono, textoCotiz(q)) + '">' + ico('wa') + 'Enviar por WhatsApp</a>' : '<button type="button" class="btn" id="cp-q">Copiar texto</button>') + (q.estado !== 'ganada' && q.estado !== 'perdida' && puede('vender') ? '<button type="button" class="btn pri" id="vender-q">Convertir en venta</button>' : ''), { ancho: true, sinFoco: true });
  if ($('#ed-q', d)) $('#ed-q', d).onclick = function () { d.close(); formCotizacion(q); };
  if ($('#wa-q', d)) $('#wa-q', d).addEventListener('click', function () { if (q.estado === 'nueva') { q.estado = 'enviada'; q.enviada = ahora(); guardar(); setTimeout(function () { d.close(); dibujar(); }, 300); } });
  if ($('#cp-q', d)) $('#cp-q', d).onclick = function () { (navigator.clipboard ? navigator.clipboard.writeText(textoCotiz(q)) : Promise.reject()).then(function () { aviso('Texto copiado. Pégalo en el chat del cliente.'); }, function () { aviso('No se pudo copiar en este navegador.'); }); };
  $$('[data-est]', d).forEach(function (b) { b.onclick = function () {
    var est = b.dataset.est;
    if (est === 'perdida') { d.close(); var x = modal('¿Por qué se perdió?', '<div class="chipset" style="flex-wrap:wrap">' + ['Precio', 'No respondió', 'Compró en otro lado', 'No teníamos el producto', 'Otra'].map(function (r) { return '<button type="button" class="chip" data-r="' + r + '">' + r + '</button>'; }).join('') + '</div>', ''); $$('[data-r]', x).forEach(function (rb) { rb.onclick = function () { q.estado = 'perdida'; q.razon = rb.dataset.r; guardar(); x.close(); aviso('Marcada como perdida'); dibujar(); }; }); return; }
    q.estado = est; guardar(); d.close(); aviso('Movida a ' + ESTADOS.filter(function (e) { return e[0] === est; })[0][1]); dibujar();
  }; });
  if ($('#vender-q', d)) $('#vender-q', d).onclick = function () {
    d.close();
    carrito = { items: q.items.map(function (i) { return Object.assign({}, i); }), clienteId: q.clienteId, descuento: q.descuento || 0, pago: 'Efectivo', recibido: '', cotizacionId: q.id };
    if (!D.caja.abierta) aviso('Abre la caja para cobrar esta cotización'); ir('#/caja');
  };
}

/* ---------- PROVEEDORES ---------- */
function vProveedores(c, top) {
  if (!puede('proveedores')) { c.innerHTML = '<div class="card">' + vacioHtml('candado', 'Sin acceso', 'Esta sección es para el dueño y el encargado.') + '</div>'; return; }
  top.innerHTML = '<button class="btn pri" id="nuevo-v">' + ico('mas') + 'Proveedor</button>';
  $('#nuevo-v').onclick = function () { formProveedor(); };
  var bajos = stockBajo();
  var sinProv = bajos.filter(function (p) { return !p.proveedorId; });
  c.innerHTML = (D.proveedores.length ? '<div class="grid dos-ig">' + D.proveedores.map(function (v) {
    var suyos = D.productos.filter(function (p) { return p.proveedorId === v.id; }), pedir = suyos.filter(function (p) { return bajos.indexOf(p) >= 0; });
    return '<div class="card"><h2>' + esc(v.nombre) + ' <small>' + suyos.length + ' productos</small></h2><p class="suave" style="margin:0 0 10px">' + esc(v.telefono || 'Sin teléfono') + (v.notas ? ' · ' + esc(v.notas) : '') + '</p>' + (pedir.length ? '<div class="lista">' + pedir.map(function (p) { return '<div class="item" style="cursor:default"><span class="crece"><b>' + esc(p.nombre) + '</b><small>Quedan ' + p.stock + '</small></span><span class="tag aviso num">Pedir ' + cantidadPedir(p) + '</span></div>'; }).join('') + '</div>' : '<p class="suave">Nada por pedir.</p>') +
      '<div class="acciones" style="margin-top:12px"><button class="btn peq" data-ev="' + v.id + '">' + ico('editar') + 'Editar</button>' + (pedir.length && v.telefono ? '<a class="btn peq wa" target="_blank" rel="noopener" href="' + waLink(v.telefono, 'Hola ' + v.nombre + ', les escribimos de ' + D.negocio.nombre + '. Quisiéramos pedir:\n\n' + pedir.map(function (p) { return '• ' + cantidadPedir(p) + ' × ' + p.nombre; }).join('\n') + '\n\n¿Nos confirman disponibilidad y precio? Gracias.') + '">' + ico('wa') + 'Enviar pedido</a>' : '') + '</div></div>';
  }).join('') + '</div>' : '<div class="card">' + vacioHtml('prov', 'Sin proveedores', 'Guarda a quién le compras. La app arma el pedido con lo que esté por acabarse.', '<button class="btn pri" data-nv>' + ico('mas') + 'Agregar proveedor</button>') + '</div>') +
    (sinProv.length ? '<div class="card" style="margin-top:14px"><h2>Stock bajo sin proveedor asignado</h2><div class="lista">' + sinProv.map(function (p) { return '<a class="item" href="#/inventario/' + p.id + '"><span class="crece"><b>' + esc(p.nombre) + '</b><small>Quedan ' + p.stock + '. Asigna un proveedor en Editar.</small></span>' + ico('flecha', ' width="18"') + '</a>'; }).join('') + '</div></div>' : '');
  c.addEventListener('click', function (e) { var t = e.target.closest('[data-ev]'); if (t) formProveedor(porId('proveedores', t.dataset.ev)); if (e.target.closest('[data-nv]')) formProveedor(); });
}
function cantidadPedir(p) { return Math.max(1, (p.minimo || 1) * 2 - p.stock); }
function formProveedor(v) {
  var nuevo = !v; v = v || { nombre: '', telefono: '', notas: '' };
  var d = modal(nuevo ? 'Agregar proveedor' : 'Editar proveedor', '<div class="filas"><label class="campo">Nombre<input name="nombre" required value="' + esc(v.nombre) + '"></label><label class="campo">Celular o WhatsApp<input name="telefono" inputmode="tel" value="' + esc(v.telefono) + '"></label><label class="campo">Notas<textarea name="notas" placeholder="Qué le compras, cada cuánto pasa">' + esc(v.notas) + '</textarea></label><p class="error" id="err-v"></p></div>',
    (nuevo ? '' : '<button type="button" class="btn peligro" id="del-v">Eliminar</button>') + '<button type="button" class="btn" data-cerrar>Cancelar</button><button type="submit" class="btn pri">Guardar</button>');
  d.querySelector('form').onsubmit = function (e) { e.preventDefault(); var f = datosForm(e.target); if (!f.nombre) { $('#err-v', d).textContent = 'Escribe el nombre.'; return; } if (nuevo) D.proveedores.push(Object.assign({ id: uid(), creado: ahora() }, f)); else Object.assign(v, f); guardar(); d.close(); aviso('Proveedor guardado'); dibujar(); };
  if ($('#del-v', d)) $('#del-v', d).onclick = function () { d.close(); confirmar('Eliminar proveedor', '¿Eliminar a <b>' + esc(v.nombre) + '</b>? Sus productos quedan sin proveedor.', 'Eliminar', function () { D.proveedores = D.proveedores.filter(function (x) { return x.id !== v.id; }); D.productos.forEach(function (p) { if (p.proveedorId === v.id) p.proveedorId = ''; }); guardar(); dibujar(); }, true); };
}

/* ---------- AJUSTES ---------- */
var avisoInstalar = null;
window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); avisoInstalar = e; var b = $('#instalar'); if (b) b.hidden = false; });
function vAjustes(c, top) {
  top.innerHTML = '';
  var esIOS = /iphone|ipad|ipod/i.test(navigator.userAgent), instalada = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  var usados = 0; try { usados = new Blob([localStorage.getItem(CLAVE) || '']).size; } catch (e) {}
  var ultCopia = localStorage.getItem('jb-ultima-copia');
  c.innerHTML = '<div class="grid dos-ig">' +
    '<div class="card solo-celular"><h2>Más secciones</h2><div class="lista"><a class="item" href="#/clientes"><span class="mini">' + ico('clientes', ' width="20"') + '</span><span class="crece"><b>Clientes</b><small>Historial, fiado y WhatsApp</small></span>' + ico('flecha', ' width="18"') + '</a>' + (puede('proveedores') ? '<a class="item" href="#/proveedores"><span class="mini">' + ico('prov', ' width="20"') + '</span><span class="crece"><b>Proveedores</b><small>Pedidos con lo que se acaba</small></span>' + ico('flecha', ' width="18"') + '</a>' : '') + '</div></div>' +
    '<div class="card"><h2>Tu cuenta</h2><div class="item" style="cursor:default"><span class="avatar">' + esc(iniciales(yo.nombre)) + '</span><span class="crece"><b>' + esc(yo.nombre) + '</b><small>' + ROLES[yo.rol] + '</small></span><button class="btn peq" id="cambiar-pin">Cambiar PIN</button></div><button class="btn" id="salir2" style="margin-top:10px">' + ico('salir') + 'Cambiar de usuario</button></div>' +
    '<div class="card"><h2>Instalar en el celular</h2>' + (instalada ? '<p class="suave">La app ya está instalada en este dispositivo.</p>' : esIOS ? '<p>En iPhone: toca el botón <b>Compartir</b> de Safari y luego <b>Agregar a pantalla de inicio</b>.</p>' : '<p>Queda con su ícono, como cualquier app, y funciona sin internet.</p><button class="btn pri" id="instalar"' + (avisoInstalar ? '' : ' hidden') + '>' + ico('instalar') + 'Instalar app</button><p class="suave" style="font-size:13px">Si no ves el botón: abre el menú ⋮ de Chrome y toca <b>Instalar app</b> o <b>Agregar a la pantalla principal</b>.</p>') + '</div>' +
    (yo.rol === 'dueno' ? '<div class="card"><h2>Equipo</h2><div class="lista">' + D.usuarios.map(function (u) { return '<div class="item" style="cursor:default"><span class="avatar">' + esc(iniciales(u.nombre)) + '</span><span class="crece"><b>' + esc(u.nombre) + '</b><small>' + ROLES[u.rol] + '</small></span>' + (u.id !== yo.id ? '<button class="btn peq peligro" data-del-u="' + u.id + '" aria-label="Quitar a ' + esc(u.nombre) + '">' + ico('basura') + '</button>' : '') + '</div>'; }).join('') + '</div><button class="btn" id="nuevo-u" style="margin-top:10px">' + ico('mas') + 'Agregar persona</button><p class="suave" style="font-size:13px;margin-bottom:0">El encargado ve todo menos el equipo y los ajustes. El vendedor solo usa caja, cotizaciones y clientes.</p></div>' : '') +
    (puede('exportar') ? '<div class="card"><h2>Copia de seguridad</h2><div class="aviso" style="margin-bottom:12px">' + ico('alerta') + '<div>Los datos viven en este dispositivo. Descarga una copia cada semana y guárdala en Drive o en el correo.' + (ultCopia ? ' Última copia: ' + fechaHora(ultCopia) + '.' : ' Aún no has hecho ninguna.') + '</div></div><div class="acciones"><button class="btn pri" id="copia">' + ico('descarga') + 'Descargar copia</button>' + (yo.rol === 'dueno' ? '<button class="btn" id="restaurar">' + ico('sube') + 'Restaurar copia</button>' : '') + '<button class="btn" id="exp-v">' + ico('descarga') + 'Ventas en CSV</button></div><p class="suave" style="font-size:13px;margin-bottom:0">Espacio usado: ' + (usados / 1024).toFixed(0) + ' KB.</p></div>' : '') +
    (yo.rol === 'dueno' ? '<div class="card"><h2>Datos del negocio</h2><form id="f-neg" class="filas"><label class="campo">Nombre<input name="nombre" value="' + esc(D.negocio.nombre) + '"></label><label class="campo">WhatsApp del vivero<input name="whatsapp" inputmode="tel" value="' + esc(D.negocio.whatsapp) + '"></label><button class="btn" type="submit">Guardar</button></form><div class="sep"></div><button class="btn peligro" id="borrar-todo">' + ico('basura') + 'Borrar todos los datos</button></div>' : '') +
    '</div><p class="suave" style="text-align:center;font-size:12px;margin-top:20px">El J4rdín Bot4niko · app del vivero · v1</p>';
  $('#salir2').onclick = salir;
  $('#cambiar-pin').onclick = function () { var d = modal('Cambiar PIN', '<div class="filas"><label class="campo">PIN actual<input name="a" type="password" inputmode="numeric" maxlength="4"></label><label class="campo">PIN nuevo<input name="n" type="password" inputmode="numeric" maxlength="4"></label><p class="error" id="err-pin"></p></div>', '<button type="button" class="btn" data-cerrar>Cancelar</button><button type="submit" class="btn pri">Cambiar</button>'); d.querySelector('form').onsubmit = function (e) { e.preventDefault(); var f = datosForm(e.target); if (yo.pin && f.a !== yo.pin) { $('#err-pin', d).textContent = 'El PIN actual no es ese.'; return; } if (!/^\d{4}$/.test(f.n)) { $('#err-pin', d).textContent = 'El PIN nuevo debe tener 4 números.'; return; } yo.pin = f.n; guardar(); d.close(); aviso('PIN cambiado'); }; };
  if ($('#instalar')) $('#instalar').onclick = function () { if (!avisoInstalar) return; avisoInstalar.prompt(); avisoInstalar.userChoice.then(function () { avisoInstalar = null; dibujar(); }); };
  if ($('#nuevo-u')) $('#nuevo-u').onclick = function () {
    var d = modal('Agregar persona', '<div class="filas"><label class="campo">Nombre<input name="nombre" required maxlength="40"></label><label class="campo">Rol<select name="rol"><option value="vendedor">Vendedor: caja, cotizaciones y clientes</option><option value="encargado">Encargado: todo menos equipo y ajustes</option><option value="dueno">Dueño: acceso total</option></select></label><label class="campo">PIN de 4 números<input name="pin" type="password" inputmode="numeric" maxlength="4"></label><p class="error" id="err-u"></p></div>', '<button type="button" class="btn" data-cerrar>Cancelar</button><button type="submit" class="btn pri">Agregar</button>');
    d.querySelector('form').onsubmit = function (e) { e.preventDefault(); var f = datosForm(e.target); if (!f.nombre) { $('#err-u', d).textContent = 'Escribe el nombre.'; return; } if (!/^\d{4}$/.test(f.pin)) { $('#err-u', d).textContent = 'El PIN debe tener 4 números.'; return; } D.usuarios.push({ id: uid(), nombre: f.nombre, rol: f.rol, pin: f.pin, creado: ahora() }); registrar('equipo', 'Agregó a ' + f.nombre + ' como ' + ROLES[f.rol]); guardar(); d.close(); aviso(f.nombre + ' ya puede entrar con su PIN'); dibujar(); };
  };
  $$('[data-del-u]', c).forEach(function (b) { b.onclick = function () { var u = porId('usuarios', b.dataset.delU); confirmar('Quitar persona', '¿Quitar a <b>' + esc(u.nombre) + '</b> del equipo? Ya no podrá entrar.', 'Quitar', function () { D.usuarios = D.usuarios.filter(function (x) { return x.id !== u.id; }); guardar(); dibujar(); }, true); }; });
  if ($('#copia')) $('#copia').onclick = function () { descargar('copia-vivero-' + hoyClave() + '.json', JSON.stringify(D), 'application/json'); localStorage.setItem('jb-ultima-copia', ahora()); aviso('Copia descargada'); setTimeout(dibujar, 400); };
  if ($('#exp-v')) $('#exp-v').onclick = function () {
    var filas = [['numero', 'fecha', 'cliente', 'productos', 'subtotal', 'descuento', 'total', 'pago', 'atendio']].concat(D.ventas.filter(function (v) { return !v.anulada; }).map(function (v) { var cl = v.clienteId ? porId('clientes', v.clienteId) : null; return [v.numero, fechaHora(v.fecha), cl ? cl.nombre : '', v.items.map(function (i) { return i.cant + ' ' + i.nombre; }).join(' | '), v.subtotal, v.descuento, v.total, v.pago, v.quien]; }));
    descargar('ventas-' + hoyClave() + '.csv', '\ufeff' + filas.map(function (f) { return f.map(csvCelda).join(','); }).join('\n'));
  };
  if ($('#restaurar')) $('#restaurar').onclick = function () {
    var d = modal('Restaurar copia', '<div class="aviso" style="margin-bottom:12px">' + ico('alerta') + '<div>Esto reemplaza todos los datos de este dispositivo por los de la copia.</div></div><label class="campo">Archivo de copia (.json)<input type="file" id="arch-r" accept=".json,application/json"></label><p class="error" id="err-r"></p>', '<button type="button" class="btn" data-cerrar>Cancelar</button><button type="button" class="btn rojo" id="go-r">Restaurar</button>');
    $('#go-r', d).onclick = function () { var f = $('#arch-r', d).files[0]; if (!f) { $('#err-r', d).textContent = 'Escoge el archivo.'; return; } var r = new FileReader(); r.onload = function () { try { var x = JSON.parse(r.result); if (!x || !Array.isArray(x.productos) || !Array.isArray(x.usuarios)) throw 0; D = x; cargarFaltantes(); guardar(); d.close(); aviso('Copia restaurada'); salir(); } catch (e) { $('#err-r', d).textContent = 'Ese archivo no es una copia de esta app.'; } }; r.readAsText(f); };
  };
  if ($('#f-neg')) $('#f-neg').onsubmit = function (e) { e.preventDefault(); var f = datosForm(e.target); D.negocio.nombre = f.nombre || D.negocio.nombre; D.negocio.whatsapp = f.whatsapp; guardar(); aviso('Datos guardados'); };
  if ($('#borrar-todo')) $('#borrar-todo').onclick = function () {
    var d = modal('Borrar todos los datos', '<p>Se borran productos, ventas, clientes, cotizaciones y el equipo de este dispositivo. No se puede deshacer.</p><p>Escribe <b>BORRAR</b> para confirmar.</p><input id="conf-b" autocomplete="off">', '<button type="button" class="btn" data-cerrar>Cancelar</button><button type="button" class="btn rojo" id="go-b">Borrar todo</button>');
    $('#go-b', d).onclick = function () { if ($('#conf-b', d).value.trim().toUpperCase() !== 'BORRAR') { $('#conf-b', d).focus(); return; } localStorage.removeItem(CLAVE); localStorage.removeItem('jb-yo'); sessionStorage.clear(); d.close(); cargar(); pantallaBienvenida(); };
  };
}
function cargarFaltantes() { var base = vacio(); Object.keys(base).forEach(function (k) { if (D[k] == null) D[k] = base[k]; }); }

/* ---------- inicio ---------- */
if (navigator.storage && navigator.storage.persist) { navigator.storage.persist().catch(function () {}); }
if ('serviceWorker' in navigator && location.protocol === 'https:') { window.addEventListener('load', function () { navigator.serviceWorker.register('/app/sw.js', { scope: '/app/' }).catch(function () {}); }); }
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
window.__jb = { datos: function () { return D; } };
})();
