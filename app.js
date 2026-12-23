// De semilla a sandía — todo se calcula en el navegador. Ningún dato sale del celular.
'use strict';

var DIA = 24 * 60 * 60 * 1000;
var CLAVE_DATOS = 'semilla-sandia-datos';
var CLAVE_COMPRAS = 'semilla-sandia-compras';

function aFechaLocal(iso) { var p = iso.split('-').map(Number); return new Date(p[0], p[1] - 1, p[2]); }
function soloDia(d) { return new Date(d.getFullYear(), d.getMonth(), d.getDate()); }
function sumarDias(d, n) { return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n); }
function diasEntre(a, b) { return Math.round((soloDia(b) - soloDia(a)) / DIA); }
function desdeRegla(fum, hoy) {
  var dias = diasEntre(fum, hoy);
  return { fum: soloDia(fum), probable: sumarDias(fum, 280), dias: dias,
           semana: Math.floor(dias / 7), faltan: 280 - dias };
}
function desdeSemana(semana, hoy) { return desdeRegla(sumarDias(hoy, -semana * 7), hoy); }
function desdeProbable(probable, hoy) { return desdeRegla(sumarDias(probable, -280), hoy); }
function semanaValida(s) { return s >= 4 && s <= 40; }
function limitarSemana(s) { return Math.min(40, Math.max(4, s)); }

var MESES = ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
function fechaBonita(d) { return d.getDate() + ' de ' + MESES[d.getMonth()] + ' de ' + d.getFullYear(); }
function fechaCorta(d) { return d.getDate() + ' de ' + MESES[d.getMonth()]; }
function cmBonito(cm) { return String(cm).replace('.', ',') + ' cm'; }

// Ilustraciones propias (SVG, sin emojis): forma + colores por fruta.
var ARTE = {
  semilla:{forma:'semilla',c:'#92400e',c2:'#f59e0b'}, lenteja:{forma:'semilla',c:'#b45309',c2:'#fbbf24'},
  arandano:{forma:'baya',c:'#3730a3',c2:'#818cf8'}, frambuesa:{forma:'baya',c:'#be123c',c2:'#fb7185'},
  cereza:{forma:'cereza',c:'#be123c',c2:'#fb7185'}, fresa:{forma:'fresa',c:'#e11d48',c2:'#fb7185'},
  higo:{forma:'pera',c:'#6d28d9',c2:'#a78bfa'}, limon:{forma:'redonda',c:'#65a30d',c2:'#bef264'},
  durazno:{forma:'redonda',c:'#fb923c',c2:'#fda4af'}, manzana:{forma:'redonda',c:'#dc2626',c2:'#f87171'},
  aguacate:{forma:'aguacate',c:'#166534',c2:'#bbf7d0'}, pera:{forma:'pera',c:'#65a30d',c2:'#bef264'},
  pimiento:{forma:'pimiento',c:'#16a34a',c2:'#86efac'}, mango:{forma:'redonda',c:'#f59e0b',c2:'#fda4af'},
  platano:{forma:'platano',c:'#eab308',c2:'#fde047'}, zanahoria:{forma:'zanahoria',c:'#ea580c',c2:'#fdba74'},
  papaya:{forma:'papaya',c:'#f97316',c2:'#fed7aa'}, toronja:{forma:'redonda',c:'#f97316',c2:'#fda4af'},
  elote:{forma:'elote',c:'#eab308',c2:'#fef08a'}, coliflor:{forma:'col',c:'#fef3c7',c2:'#ffffff'},
  lechuga:{forma:'col',c:'#65a30d',c2:'#bef264'}, col:{forma:'col',c:'#4d7c0f',c2:'#d9f99d'},
  berenjena:{forma:'berenjena',c:'#6d28d9',c2:'#a78bfa'}, calabaza:{forma:'calabaza',c:'#ea580c',c2:'#fdba74'},
  coco:{forma:'redonda',c:'#92400e',c2:'#d6a05a'}, pina:{forma:'pina',c:'#ca8a04',c2:'#fde047'},
  jicama:{forma:'redonda',c:'#d6a05a',c2:'#f5e0bd'}, melon:{forma:'melon',c:'#f59e0b',c2:'#fde68a'},
  acelga:{forma:'hojas',c:'#15803d',c2:'#86efac'}, sandia:{forma:'sandia',c:'#166534',c2:'#f43f5e'}
};
function arteSVG(nombre) {
  var a = ARTE[nombre] || ARTE.sandia, c = a.c, c2 = a.c2, cuerpo = '';
  var hoja = '<path d="M60 24c2-10 12-16 22-15-1 11-9 18-20 18z" fill="#22c55e"/><path d="M60 27c0-6 1-10 4-14" stroke="#166534" stroke-width="5" fill="none" stroke-linecap="round"/>';
  if (a.forma === 'sandia') cuerpo = '<path d="M14 38a46 46 0 0 0 92 0z" fill="#166534"/><path d="M22 38a38 38 0 0 0 76 0z" fill="#dcfce7"/><path d="M28 38a32 32 0 0 0 64 0z" fill="#f43f5e"/><circle cx="45" cy="55" r="3.4" fill="#431407"/><circle cx="62" cy="66" r="3.4" fill="#431407"/><circle cx="76" cy="51" r="3.4" fill="#431407"/>';
  else if (a.forma === 'semilla') cuerpo = '<ellipse cx="60" cy="66" rx="17" ry="27" fill="' + c + '" transform="rotate(24 60 66)"/><ellipse cx="53" cy="55" rx="6" ry="12" fill="' + c2 + '" opacity=".75" transform="rotate(24 53 55)"/><path d="M60 38c0-12 8-20 20-22-1 13-8 21-20 22z" fill="#22c55e"/>';
  else if (a.forma === 'platano') cuerpo = '<path d="M28 28c4 42 30 66 70 70-34 12-76-18-82-62z" fill="' + c + '"/><path d="M35 35c6 34 28 52 58 57" stroke="' + c2 + '" stroke-width="9" fill="none" stroke-linecap="round"/>';
  else if (a.forma === 'zanahoria') cuerpo = '<path d="M60 38c17 0 24 10 18 24L64 102c-2 6-10 6-12 0L38 62c-6-14 5-24 22-24z" fill="' + c + '"/><path d="M60 38c-2-14-10-22-22-25 4 12 12 20 22 25zm0 0c2-15 10-23 23-26-4 13-12 21-23 26z" fill="#22c55e"/><path d="M48 62h18M52 79h14" stroke="' + c2 + '" stroke-width="5" stroke-linecap="round"/>';
  else if (a.forma === 'elote') cuerpo = '<ellipse cx="60" cy="58" rx="24" ry="42" fill="' + c + '"/><path d="M45 28v62M60 20v76M75 28v62M38 46h44M38 66h44" stroke="' + c2 + '" stroke-width="5"/><path d="M38 76c-14 8-18 22-14 34 12-4 20-14 22-28zm44 0c14 8 18 22 14 34-12-4-20-14-22-28z" fill="#22c55e"/>';
  else if (a.forma === 'pina') cuerpo = '<ellipse cx="60" cy="70" rx="30" ry="38" fill="' + c + '"/><path d="M38 48l44 44M82 48L38 92M60 34v72M34 70h52" stroke="' + c2 + '" stroke-width="4"/><path d="M60 36C54 22 44 14 32 12c4 13 14 21 28 24zm0 0c1-16 8-26 20-31 1 14-6 25-20 31zm0 0c-1-15-7-25-18-30 0 14 6 24 18 30z" fill="#16a34a"/>';
  else if (a.forma === 'aguacate') cuerpo = '<path d="M60 18c15 0 19 14 24 27 6 15 10 25 10 37a34 30 0 1 1-68 0c0-12 4-22 10-37 5-13 9-27 24-27z" fill="' + c + '"/><path d="M60 30c10 0 13 11 17 21 5 12 8 20 8 31a25 24 0 1 1-50 0c0-11 3-19 8-31 4-10 7-21 17-21z" fill="' + c2 + '"/><circle cx="60" cy="82" r="13" fill="#92400e"/>';
  else if (a.forma === 'fresa') cuerpo = '<path d="M60 108C38 88 28 70 30 52c2-15 16-22 30-22s28 7 30 22c2 18-8 36-30 56z" fill="' + c + '"/><path d="M34 38c10-12 20-8 26-18 6 10 16 6 26 18-9 3-17 1-26-4-9 5-17 7-26 4z" fill="#16a34a"/><circle cx="47" cy="58" r="3" fill="#ffe4e6"/><circle cx="66" cy="66" r="3" fill="#ffe4e6"/><circle cx="56" cy="82" r="3" fill="#ffe4e6"/>';
  else if (a.forma === 'cereza') cuerpo = '<path d="M62 18C52 34 44 44 36 56M62 18c8 14 14 24 20 36" stroke="#166534" stroke-width="5" fill="none"/><path d="M62 18c4-9 14-13 23-11-2 10-11 16-21 15z" fill="#22c55e"/><circle cx="36" cy="76" r="24" fill="' + c + '"/><circle cx="84" cy="76" r="24" fill="' + c + '"/><circle cx="28" cy="67" r="7" fill="' + c2 + '"/><circle cx="76" cy="67" r="7" fill="' + c2 + '"/>';
  else if (a.forma === 'col' || a.forma === 'hojas') cuerpo = '<circle cx="60" cy="68" r="38" fill="' + c + '"/><path d="M30 58c14-18 46-18 60 0M34 84c13 14 39 14 52 0M60 32v72" stroke="' + c2 + '" stroke-width="6" fill="none" stroke-linecap="round"/>' + hoja;
  else if (a.forma === 'calabaza' || a.forma === 'melon' || a.forma === 'papaya') cuerpo = '<ellipse cx="60" cy="68" rx="42" ry="36" fill="' + c + '"/><path d="M42 38c-8 18-8 42 0 60M78 38c8 18 8 42 0 60M60 32v72" stroke="' + c2 + '" stroke-width="5" fill="none"/>' + hoja;
  else if (a.forma === 'berenjena') cuerpo = '<path d="M78 34c18 16 16 44-2 62-16 16-42 14-52-2C15 79 24 58 42 46c12-8 24-18 36-12z" fill="' + c + '"/><path d="M72 28c10-8 24-6 30 2-8 8-20 10-30 6z" fill="#16a34a"/><ellipse cx="48" cy="68" rx="9" ry="18" fill="' + c2 + '" opacity=".55" transform="rotate(28 48 68)"/>';
  else if (a.forma === 'pimiento') cuerpo = '<path d="M38 42c-12 8-14 42-4 58 6 10 18 8 26 4 8 4 20 6 26-4 10-16 8-50-4-58-7-5-15 0-22 0s-15-5-22 0z" fill="' + c + '"/><path d="M44 42c2-12 10-18 16-18s14 6 16 18c-10 5-22 5-32 0z" fill="#15803d"/><path d="M60 48v50" stroke="' + c2 + '" stroke-width="6" stroke-linecap="round"/>';
  else if (a.forma === 'pera') cuerpo = '<path d="M60 30c10 0 13 10 18 20 7 13 14 22 14 34a32 28 0 1 1-64 0c0-12 7-21 14-34 5-10 8-20 18-20z" fill="' + c + '"/><ellipse cx="47" cy="72" rx="9" ry="17" fill="' + c2 + '" opacity=".65"/>' + hoja;
  else cuerpo = '<circle cx="60" cy="68" r="39" fill="' + c + '"/><ellipse cx="45" cy="52" rx="13" ry="19" fill="' + c2 + '" opacity=".7"/>' + hoja;
  return '<svg viewBox="0 0 120 120" role="img" aria-hidden="true">' + cuerpo + '</svg>';
}

var HITOS = [
  [4,'Empieza el camino: de semilla a sandía'],
  [11,'Ecografía del primer trimestre (orientativa, semanas 11 a 13)'],
  [14,'Segundo trimestre: suele bajar el cansancio'],
  [18,'Ecografía morfológica (orientativa, semanas 18 a 22)'],
  [20,'Mitad del camino'],
  [24,'Estudio de glucosa (orientativo, semanas 24 a 28)'],
  [28,'Tercer trimestre: ya falta menos'],
  [34,'Maleta del hospital lista'],
  [37,'Ya se considera a término temprano'],
  [40,'Fecha probable de parto']
];
function hitosConFecha(fum) {
  return HITOS.map(function (h) { return { semana: h[0], texto: h[1], fecha: sumarDias(fum, h[0] * 7) }; });
}

var COMPRAS = [
  { trimestre:'Primer trimestre', esencial:[['Cita de control y estudios indicados',null],['Ropa cómoda que no apriete','ropa-comoda'],['Botella de agua para llevar','botella-agua']],
    opcional:[['Almohada para dormir de lado','almohada-embarazo'],['Crema para la piel reseca','crema-piel']] },
  { trimestre:'Segundo trimestre', esencial:[['Cuna o colecho seguro','cuna'],['Carriola','carriola'],['Ropita del bebé (pocas piezas, crece rápido)','ropa-bebe'],['Pañales etapa recién nacido','panales']],
    opcional:[['Fular o cargador ergonómico','fular'],['Silla para el carro','silla-carro'],['Mecedora o bouncer','mecedora']] },
  { trimestre:'Tercer trimestre', esencial:[['Maleta del hospital (mamá y bebé)','maleta-hospital'],['Documentos y estudios a la mano',null],['Toallas sanitarias grandes y ropa interior cómoda','posparto'],['Pañales y toallitas para los primeros días','panales']],
    opcional:[['Extractor de leche','extractor'],['Cojín de lactancia','cojin-lactancia'],['Monitor para el bebé','monitor']] }
];

if (typeof module !== 'undefined') {
  module.exports = { desdeRegla, desdeSemana, desdeProbable, semanaValida, limitarSemana,
    fechaBonita, cmBonito, hitosConFecha, aFechaLocal, sumarDias, arteSVG, COMPRAS, HITOS, ARTE };
}

if (typeof document !== 'undefined') {
  var $ = function (id) { return document.getElementById(id); };
  var estado = null, semanaVista = null, albumArmado = false;

  function mostrarPanel(nombre) {
    document.querySelectorAll('.pestanas button').forEach(function (b) {
      b.setAttribute('aria-selected', b.dataset.panel === nombre ? 'true' : 'false');
    });
    ['inicio','semana','hitos','lista','album'].forEach(function (p) {
      $('panel-' + p).hidden = p !== nombre;
    });
    if (nombre === 'album') armarAlbum();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  document.querySelectorAll('.pestanas button').forEach(function (b) {
    b.addEventListener('click', function () { mostrarPanel(b.dataset.panel); });
  });
  document.querySelectorAll('[data-ir]').forEach(function (b) {
    b.addEventListener('click', function () { mostrarPanel(b.dataset.ir); });
  });
  $('btn-ir-semana').addEventListener('click', function () { mostrarPanel('semana'); });

  function guardar() {
    if (!$('guardar-datos').checked || !estado) return;
    localStorage.setItem(CLAVE_DATOS, JSON.stringify({ fum: estado.fum.toISOString() }));
  }
  function mostrarError(msg) { var e = $('error-entrada'); e.textContent = msg; e.hidden = !msg; }

  function pintarCamino() {
    if (!estado) return;
    var enterada = sumarDias(estado.fum, 28);
    var pasos = [
      ['Tu última regla', fechaBonita(estado.fum) + ' · aquí empieza la cuenta', ''],
      ['Te enteraste', 'Alrededor del ' + fechaBonita(enterada) + ' · semana 4, como una semillita', ''],
      ['Hoy', 'Semana ' + estado.semana + ' · ' + (estado.faltan > 0 ? 'faltan ' + estado.faltan + ' días' : 'ya estás en tu fecha probable'), 'ahora'],
      ['Fecha probable', fechaBonita(estado.probable) + ' · conocerás a tu bebé', '']
    ];
    $('lista-camino').innerHTML = pasos.map(function (p) {
      return '<li class="' + p[2] + '"><strong>' + p[0] + '</strong><span class="cuando">' + p[1] + '</span></li>';
    }).join('');
    $('camino').hidden = false;

    var recs;
    if (estado.semana <= 8) {
      $('rec-titulo').textContent = 'Para estos primeros días';
      recs = [['Agenda tu cita','Tu primer control confirma todo.'],
              ['Ácido fólico','Pregunta a tu doctor cuál tomar.'],
              ['Descansa','El cansancio de ahora es normal.'],
              ['Sin alcohol','Y evita fumar desde hoy.']];
    } else {
      var w = SEMANAS.find(function (x) { return x.semana === estado.semana; });
      $('rec-titulo').textContent = 'Para tu semana ' + estado.semana;
      recs = w.consejos.map(function (c, i) { return [i === 0 ? 'Para ti' : 'Con calma', c]; })
        .concat([['Tu próxima cita','Lleva tus dudas anotadas.'],['Tu tarjeta','Compártela con quien quieras.']]);
    }
    $('rec-grid').innerHTML = recs.map(function (r) {
      return '<div class="rec"><b>' + r[0] + '</b>' + r[1] + '</div>';
    }).join('');
    $('recomendaciones').hidden = false;
  }

  function pintarTarjeta() {
    var w = SEMANAS.find(function (x) { return x.semana === semanaVista; });
    if (!w) return;
    $('t-semana').textContent = w.semana;
    $('t-ilustracion').innerHTML = arteSVG(w.arte);
    $('t-fruta').textContent = w.fruta;
    $('t-medidas').textContent = cmBonito(w.cm) + (w.gramos ? ' · ' + w.gramos + ' g aprox.' : ' aprox.');
    $('t-progreso').style.width = Math.round(w.semana / 40 * 100) + '%';
    if (estado) {
      $('t-faltan-label').textContent = estado.faltan >= 0 ? 'Faltan' : 'Fecha probable';
      $('t-faltan').textContent = estado.faltan > 0 ? estado.faltan + ' días'
        : (estado.faltan === 0 ? '¡Hoy es el día!' : 'Pasó hace ' + (-estado.faltan) + ' días');
      $('t-fecha').textContent = fechaCorta(estado.probable) + ' de ' + estado.probable.getFullYear();
    }
    $('t-cosas').innerHTML = w.cosas.map(function (c) { return '<li>' + c + '</li>'; }).join('');
    $('t-consejos').innerHTML = w.consejos.map(function (c) { return '<li>' + c + '</li>'; }).join('');
    $('ver-anterior').disabled = semanaVista <= 4;
    $('ver-siguiente').disabled = semanaVista >= 40;
    $('nota-medicion').hidden = !(semanaVista === 19 || semanaVista === 20);
    $('semana-vacio').hidden = true;
    $('resultado').hidden = false;
  }

  function pintarHitos() {
    if (!estado) return;
    var hoy = new Date();
    $('hitos-vacio').hidden = true;
    $('lista-hitos').innerHTML = hitosConFecha(estado.fum).map(function (h) {
      var hecho = h.fecha <= hoy;
      return '<li class="' + (hecho ? 'hecho' : '') + '">' + (hecho ? '<span class="hito-check">✓</span> ' : '') +
        '<strong>' + h.texto + '</strong><span class="hito-fecha">Semana ' + h.semana + ' · ' + fechaBonita(h.fecha) + '</span></li>';
    }).join('');
  }

  function activar(resultado) {
    if (!semanaValida(resultado.semana)) {
      mostrarError(resultado.semana < 4
        ? 'Todavía es muy tempranito: tu camino empieza en la semana 4. Revisa la fecha o vuelve en unos días, aquí te esperamos.'
        : 'Esa fecha da más de 40 semanas. Revisa la fecha; si tu bebé ya nació, ¡felicidades!');
      return false;
    }
    mostrarError('');
    estado = resultado; semanaVista = resultado.semana;
    pintarCamino(); pintarTarjeta(); pintarHitos(); guardar();
    $('camino').scrollIntoView({ behavior: 'smooth', block: 'start' });
    return true;
  }

  document.querySelectorAll('.alternativas button').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var abrir = $('form-' + btn.dataset.camino).hidden;
      ['semana','fecha'].forEach(function (c) { $('form-' + c).hidden = true; });
      document.querySelectorAll('.alternativas button').forEach(function (b) { b.classList.remove('activo'); });
      if (abrir) { $('form-' + btn.dataset.camino).hidden = false; btn.classList.add('activo'); }
      mostrarError('');
    });
  });
  $('form-regla').addEventListener('submit', function (ev) {
    ev.preventDefault(); var v = $('fecha-regla').value;
    if (v) activar(desdeRegla(aFechaLocal(v), new Date()));
  });
  $('form-fecha').addEventListener('submit', function (ev) {
    ev.preventDefault(); var v = $('fecha-probable').value;
    if (v) activar(desdeProbable(aFechaLocal(v), new Date()));
  });
  var picker = 20;
  $('semana-menos').addEventListener('click', function () { picker = limitarSemana(picker - 1); $('num-semana').textContent = picker; });
  $('semana-mas').addEventListener('click', function () { picker = limitarSemana(picker + 1); $('num-semana').textContent = picker; });
  $('form-semana').addEventListener('submit', function (ev) { ev.preventDefault(); activar(desdeSemana(picker, new Date())); });
  $('ver-anterior').addEventListener('click', function () { semanaVista = limitarSemana(semanaVista - 1); pintarTarjeta(); });
  $('ver-siguiente').addEventListener('click', function () { semanaVista = limitarSemana(semanaVista + 1); pintarTarjeta(); });

  // Imagen compartida 1080x1350: ilustración dibujada con canvas, sin emojis.
  function dibujarArte(x, nombre, cx, cy, r) {
    var a = ARTE[nombre] || ARTE.sandia;
    x.save(); x.translate(cx, cy);
    x.fillStyle = '#ffe4e6'; x.beginPath(); x.arc(0, 0, r * 1.18, 0, 7); x.fill();
    if (a.forma === 'sandia') {
      x.fillStyle = '#166534'; x.beginPath(); x.arc(0, -r * .35, r, 0, Math.PI); x.fill();
      x.fillStyle = '#dcfce7'; x.beginPath(); x.arc(0, -r * .35, r * .86, 0, Math.PI); x.fill();
      x.fillStyle = '#f43f5e'; x.beginPath(); x.arc(0, -r * .35, r * .72, 0, Math.PI); x.fill();
      x.fillStyle = '#431407';
      [[-.35,.05],[0,.28],[.35,.02]].forEach(function (p) { x.beginPath(); x.ellipse(p[0]*r, p[1]*r, r*.055, r*.09, 0, 0, 7); x.fill(); });
    } else if (a.forma === 'platano') {
      x.strokeStyle = a.c; x.lineWidth = r * .42; x.lineCap = 'round';
      x.beginPath(); x.arc(-r * .15, -r * .45, r * .95, Math.PI * .18, Math.PI * .82); x.stroke();
      x.strokeStyle = a.c2; x.lineWidth = r * .16;
      x.beginPath(); x.arc(-r * .15, -r * .45, r * .95, Math.PI * .25, Math.PI * .75); x.stroke();
    } else if (a.forma === 'zanahoria' || a.forma === 'berenjena') {
      x.fillStyle = '#22c55e';
      x.beginPath(); x.ellipse(-r*.25, -r*.72, r*.38, r*.16, -.7, 0, 7); x.fill();
      x.beginPath(); x.ellipse(r*.25, -r*.72, r*.38, r*.16, .7, 0, 7); x.fill();
      x.fillStyle = a.c; x.beginPath();
      x.moveTo(-r*.42, -r*.45); x.quadraticCurveTo(0, -r*.72, r*.42, -r*.45);
      x.quadraticCurveTo(r*.3, r*.25, 0, r*.92); x.quadraticCurveTo(-r*.3, r*.25, -r*.42, -r*.45); x.fill();
    } else if (a.forma === 'semilla') {
      x.fillStyle = '#22c55e'; x.beginPath(); x.ellipse(r*.28, -r*.62, r*.42, r*.2, -.6, 0, 7); x.fill();
      x.fillStyle = a.c; x.beginPath(); x.ellipse(0, r*.12, r*.38, r*.68, .35, 0, 7); x.fill();
      x.fillStyle = a.c2; x.beginPath(); x.ellipse(-r*.13, -r*.08, r*.14, r*.34, .35, 0, 7); x.fill();
    } else {
      x.fillStyle = '#22c55e'; x.beginPath(); x.ellipse(r*.3, -r*.78, r*.42, r*.2, -.55, 0, 7); x.fill();
      x.strokeStyle = '#166534'; x.lineWidth = r*.09; x.beginPath(); x.moveTo(0, -r*.55); x.quadraticCurveTo(r*.05, -r*.8, r*.18, -r*.92); x.stroke();
      x.fillStyle = a.c; x.beginPath();
      x.ellipse(0, r*.08, r*(a.forma==='elote'||a.forma==='pina' ? .58 : .82), r*.82, 0, 0, 7); x.fill();
      x.fillStyle = a.c2; x.globalAlpha = .65;
      x.beginPath(); x.ellipse(-r*.3, -r*.18, r*.24, r*.42, -.25, 0, 7); x.fill();
      x.globalAlpha = 1;
      if (a.forma === 'aguacate') { x.fillStyle = '#92400e'; x.beginPath(); x.arc(0, r*.38, r*.3, 0, 7); x.fill(); }
      if (a.forma === 'fresa') { x.fillStyle = '#ffe4e6'; [[-.3,-.05],[.25,.12],[0,.42]].forEach(function(p){x.beginPath();x.arc(p[0]*r,p[1]*r,r*.06,0,7);x.fill();}); }
    }
    x.restore();
  }
  function dibujarTarjeta() {
    if (!semanaVista) return null;
    var w = SEMANAS.find(function (x) { return x.semana === semanaVista; });
    var c = $('lienzo'), x = c.getContext('2d');
    var fondo = x.createLinearGradient(0, 0, 1080, 1350);
    fondo.addColorStop(0, '#fff7ed'); fondo.addColorStop(.62, '#ffe4e6'); fondo.addColorStop(1, '#ecfccb');
    x.fillStyle = fondo; x.fillRect(0, 0, 1080, 1350);
    x.strokeStyle = '#e11d48'; x.lineWidth = 14;
    x.beginPath(); x.roundRect(36, 36, 1008, 1278, 52); x.stroke();
    x.textAlign = 'center';
    x.fillStyle = '#166534'; x.font = 'bold 52px system-ui, sans-serif';
    x.fillText('ESTOY EN LA SEMANA', 540, 145);
    x.fillStyle = '#be123c'; x.font = '900 190px system-ui, sans-serif';
    x.fillText(String(w.semana), 540, 325);
    dibujarArte(x, w.arte, 540, 545, 165);
    x.fillStyle = '#4a1f2b'; x.font = 'bold 60px system-ui, sans-serif';
    x.fillText('Mi bebé es como', 540, 805);
    x.fillStyle = '#be123c'; x.font = '900 74px system-ui, sans-serif';
    x.fillText(w.fruta, 540, 890);
    x.fillStyle = '#7c4a57'; x.font = 'bold 50px system-ui, sans-serif';
    x.fillText(cmBonito(w.cm) + (w.gramos ? ' · ' + w.gramos + ' g aprox.' : ' aprox.'), 540, 962);
    if (estado) {
      x.fillStyle = '#4a1f2b'; x.font = 'bold 50px system-ui, sans-serif';
      x.fillText(estado.faltan > 0 ? 'Faltan ' + estado.faltan + ' días' : '¡Ya casi llega!', 540, 1048);
      x.fillStyle = '#7c4a57'; x.font = '44px system-ui, sans-serif';
      x.fillText('Fecha probable: ' + fechaBonita(estado.probable), 540, 1112);
    }
    x.fillStyle = '#166534'; x.font = 'bold 48px system-ui, sans-serif';
    x.fillText('De semilla a sandía', 540, 1222);
    x.fillStyle = '#7c4a57'; x.font = '37px system-ui, sans-serif';
    x.fillText(location.host || 'Embarazo semana a semana', 540, 1278);
    return c;
  }
  function imagenBlob() {
    return new Promise(function (res) { var c = dibujarTarjeta(); if (c) c.toBlob(res, 'image/png'); else res(null); });
  }
  $('btn-descargar').addEventListener('click', function () {
    imagenBlob().then(function (blob) {
      if (!blob) return;
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'semana-' + semanaVista + '-de-semilla-a-sandia.png';
      a.click();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
    });
  });
  $('btn-compartir').addEventListener('click', function () {
    imagenBlob().then(function (blob) {
      if (!blob) return;
      var archivo = new File([blob], 'semana-' + semanaVista + '.png', { type: 'image/png' });
      if (navigator.canShare && navigator.canShare({ files: [archivo] })) {
        navigator.share({ files: [archivo], title: 'De semilla a sandía',
          text: 'Mi bebé esta semana es como ' + SEMANAS.find(function (w) { return w.semana === semanaVista; }).fruta })
          .catch(function () {});
      } else { $('btn-descargar').click(); }
    });
  });

  function armarAlbum() {
    if (albumArmado) return;
    $('album-tarjetas').innerHTML = SEMANAS.map(function (w) {
      return '<article class="mini-tarjeta"><p class="mini-semana">Semana ' + w.semana + '</p>' +
        '<div class="mini-arte">' + arteSVG(w.arte) + '</div>' +
        '<p><strong>Como ' + w.fruta + '</strong></p>' +
        '<p>' + cmBonito(w.cm) + (w.gramos ? ' · ' + w.gramos + ' g aprox.' : ' aprox.') + '</p>' +
        '<ul>' + w.cosas.map(function (c) { return '<li>' + c + '</li>'; }).join('') + '</ul></article>';
    }).join('');
    albumArmado = true;
  }
  $('btn-imprimir').addEventListener('click', function () { armarAlbum(); window.print(); });

  function comprasGuardadas() {
    try { return JSON.parse(localStorage.getItem(CLAVE_COMPRAS) || '{}'); } catch (e) { return {}; }
  }
  function pintarCompras() {
    var tachadas = comprasGuardadas();
    $('lista-compras').innerHTML = COMPRAS.map(function (t) {
      function grupo(nombre, items) {
        return '<p class="compras-grupo">' + nombre + '</p>' + items.map(function (it) {
          var id = 'compra-' + it[0].toLowerCase().replace(/[^a-záéíóúñ0-9]+/gi, '-');
          var enlace = it[1] ? '<span class="enlace-afiliado" data-afiliado="' + it[1] + '" title="Aquí va tu enlace de afiliado">Enlace pendiente</span>' : '';
          return '<div class="item-compra' + (tachadas[id] ? ' tachado' : '') + '">' +
            '<input type="checkbox" id="' + id + '"' + (tachadas[id] ? ' checked' : '') + '>' +
            '<label for="' + id + '">' + it[0] + '</label>' + enlace + '</div>';
        }).join('');
      }
      return '<div class="compras-trimestre"><h3>' + t.trimestre + '</h3>' + grupo('Esencial', t.esencial) + grupo('Opcional', t.opcional) + '</div>';
    }).join('');
    document.querySelectorAll('.item-compra input').forEach(function (chk) {
      chk.addEventListener('change', function () {
        var t = comprasGuardadas();
        if (chk.checked) t[chk.id] = true; else delete t[chk.id];
        localStorage.setItem(CLAVE_COMPRAS, JSON.stringify(t));
        chk.closest('.item-compra').classList.toggle('tachado', chk.checked);
      });
    });
  }
  pintarCompras();

  $('btn-borrar').addEventListener('click', function () {
    localStorage.removeItem(CLAVE_DATOS);
    localStorage.removeItem(CLAVE_COMPRAS);
    estado = null; semanaVista = null;
    $('camino').hidden = true;
    $('recomendaciones').hidden = true;
    $('resultado').hidden = true;
    $('semana-vacio').hidden = false;
    $('lista-hitos').innerHTML = '';
    $('hitos-vacio').hidden = false;
    pintarCompras();
    $('borrado-ok').hidden = false;
  });

  try {
    var guardado = JSON.parse(localStorage.getItem(CLAVE_DATOS) || 'null');
    if (guardado && guardado.fum) {
      var r = desdeRegla(new Date(guardado.fum), new Date());
      if (semanaValida(r.semana)) {
        estado = r; semanaVista = r.semana;
        pintarCamino(); pintarTarjeta(); pintarHitos();
      }
    }
  } catch (e) {}
}
