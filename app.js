// De semilla a sandía — todo se calcula en el navegador. Ningún dato sale del celular.
'use strict';

var DIA = 24 * 60 * 60 * 1000;
var CLAVE_DATOS = 'semilla-sandia-datos';
var CLAVE_COMPRAS = 'semilla-sandia-compras';

// ---------- Lógica pura (probable en Node) ----------
function aFechaLocal(iso) { // 'AAAA-MM-DD' -> Date local sin desfase de zona
  var p = iso.split('-').map(Number);
  return new Date(p[0], p[1] - 1, p[2]);
}
function soloDia(d) { return new Date(d.getFullYear(), d.getMonth(), d.getDate()); }
function sumarDias(d, n) { return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n); }
function diasEntre(a, b) { return Math.round((soloDia(b) - soloDia(a)) / DIA); }

// Desde la última regla: fecha probable = +280 días; semana = semanas cumplidas
// (a las 20 semanas exactas sale la tarjeta 20, como lo dice el doctor).
function desdeRegla(fum, hoy) {
  var dias = diasEntre(fum, hoy);
  return { fum: soloDia(fum), probable: sumarDias(fum, 280), dias: dias,
           semana: Math.floor(dias / 7), faltan: 280 - dias };
}
// Desde la semana actual: se asume que hoy cumple esa semana.
function desdeSemana(semana, hoy) {
  var fum = sumarDias(hoy, -semana * 7);
  return desdeRegla(fum, hoy);
}
// Desde la fecha probable: última regla = probable - 280 días.
function desdeProbable(probable, hoy) {
  return desdeRegla(sumarDias(probable, -280), hoy);
}
function semanaValida(s) { return s >= 4 && s <= 40; }
function limitarSemana(s) { return Math.min(40, Math.max(4, s)); }

var MESES = ['enero','febrero','marzo','abril','mayo','junio','julio','agosto',
             'septiembre','octubre','noviembre','diciembre'];
function fechaBonita(d) { return d.getDate() + ' de ' + MESES[d.getMonth()] + ' de ' + d.getFullYear(); }
function cmBonito(cm) { return String(cm).replace('.', ',') + ' cm'; }

// Hitos: [semana, texto] — ecografías orientativas, su doctor decide.
var HITOS = [
  [4,  '🌱 Empieza el camino: de semilla a sandía'],
  [11, '🩺 Ecografía del primer trimestre (orientativa, semanas 11 a 13)'],
  [14, '🌸 Segundo trimestre: suele bajar el cansancio'],
  [18, '🩺 Ecografía morfológica (orientativa, semanas 18 a 22)'],
  [20, '🍌 ¡Mitad del camino!'],
  [24, '🩺 Estudio de glucosa (orientativo, semanas 24 a 28)'],
  [28, '🍆 Tercer trimestre: ya falta menos'],
  [34, '🧳 Maleta del hospital lista'],
  [37, '🍉 Ya se considera a término temprano'],
  [40, '🎉 Fecha probable de parto']
];
function hitosConFecha(fum) {
  return HITOS.map(function (h) {
    return { semana: h[0], texto: h[1], fecha: sumarDias(fum, h[0] * 7) };
  });
}

// Casilla 6: compras por trimestre. afiliado = marcador pendiente de su enlace real.
var COMPRAS = [
  { trimestre: 'Primer trimestre 🌱', esencial: [
      ['Cita de control y estudios indicados', null],
      ['Ropa cómoda que no apriete', 'ropa-comoda'],
      ['Botella de agua para llevar', 'botella-agua']],
    opcional: [
      ['Almohada para dormir de lado', 'almohada-embarazo'],
      ['Crema para la piel reseca', 'crema-piel']] },
  { trimestre: 'Segundo trimestre 🌸', esencial: [
      ['Cuna o colecho seguro', 'cuna'],
      ['Carriola', 'carriola'],
      ['Ropita del bebé (pocas piezas, crece rápido)', 'ropa-bebe'],
      ['Pañales etapa recién nacido', 'panales']],
    opcional: [
      ['Fular o cargador ergonómico', 'fular'],
      ['Silla para el carro', 'silla-carro'],
      ['Mecedora o bouncer', 'mecedora']] },
  { trimestre: 'Tercer trimestre 🍉', esencial: [
      ['Maleta del hospital (mamá y bebé)', 'maleta-hospital'],
      ['Documentos y estudios a la mano', null],
      ['Toallas sanitarias grandes y ropa interior cómoda', 'posparto'],
      ['Pañales y toallitas para los primeros días', 'panales']],
    opcional: [
      ['Extractor de leche', 'extractor'],
      ['Cojín de lactancia', 'cojin-lactancia'],
      ['Monitor para el bebé', 'monitor']] }
];

if (typeof module !== 'undefined') {
  module.exports = { desdeRegla, desdeSemana, desdeProbable, semanaValida, limitarSemana,
                     fechaBonita, cmBonito, hitosConFecha, aFechaLocal, sumarDias, COMPRAS, HITOS };
}

// ---------- Interfaz (solo navegador) ----------
if (typeof document !== 'undefined') {
  var $ = function (id) { return document.getElementById(id); };
  var estado = null;      // {fum, probable, semana, faltan}
  var semanaVista = null; // semana que se está mirando (puede diferir de la actual)

  function guardar() {
    if (!$('guardar-datos').checked || !estado) return;
    localStorage.setItem(CLAVE_DATOS, JSON.stringify({ fum: estado.fum.toISOString() }));
  }
  function mostrarError(msg) {
    var e = $('error-entrada');
    e.textContent = msg; e.hidden = !msg;
  }

  function pintarTarjeta() {
    var w = SEMANAS.find(function (x) { return x.semana === semanaVista; });
    if (!w) return;
    $('t-semana').textContent = w.semana;
    $('t-emoji').textContent = w.emoji;
    $('t-fruta').textContent = w.fruta;
    $('t-medidas').textContent = cmBonito(w.cm) + (w.gramos ? ' · ' + w.gramos + ' g aprox.' : ' aprox.');
    $('t-progreso').style.width = Math.round(w.semana / 40 * 100) + '%';
    if (estado) {
      $('t-faltan').textContent = estado.faltan > 0
        ? 'Faltan ' + estado.faltan + ' días para tu fecha probable'
        : (estado.faltan === 0 ? '¡Hoy es tu fecha probable! 🎉'
           : 'Tu fecha probable ya pasó hace ' + (-estado.faltan) + ' días: sigue en contacto con tu doctor');
      $('t-fecha').textContent = 'Fecha probable: ' + fechaBonita(estado.probable);
    }
    $('t-cosas').innerHTML = w.cosas.map(function (c) { return '<li>' + c + '</li>'; }).join('');
    $('t-consejos').innerHTML = w.consejos.map(function (c) { return '<li>' + c + '</li>'; }).join('');
    $('ver-anterior').disabled = semanaVista <= 4;
    $('ver-siguiente').disabled = semanaVista >= 40;
    $('nota-medicion').hidden = !(semanaVista === 19 || semanaVista === 20);
    $('resultado').hidden = false;
  }

  function pintarHitos() {
    if (!estado) return;
    var hoy = new Date();
    $('lista-hitos').innerHTML = hitosConFecha(estado.fum).map(function (h) {
      var hecho = h.fecha <= hoy;
      return '<li class="' + (hecho ? 'hecho' : '') + '">' +
        (hecho ? '<span class="hito-check">✓</span> ' : '') + h.texto +
        '<span class="hito-fecha">Semana ' + h.semana + ' · ' + fechaBonita(h.fecha) + '</span></li>';
    }).join('');
    $('hitos').hidden = false;
  }

  function activar(resultado) {
    if (!semanaValida(resultado.semana)) {
      mostrarError(resultado.semana < 4
        ? 'Todavía es muy tempranito: las tarjetas empiezan en la semana 4. Revisa la fecha o vuelve en unos días. 🌱'
        : 'Esa fecha da más de 40 semanas. Revisa la fecha; si tu bebé ya nació, ¡felicidades! 🎉');
      return false;
    }
    mostrarError('');
    estado = resultado;
    semanaVista = resultado.semana;
    pintarTarjeta();
    pintarHitos();
    guardar();
    $('resultado').scrollIntoView({ behavior: 'smooth', block: 'start' });
    return true;
  }

  // Tres caminos
  document.querySelectorAll('.camino').forEach(function (btn) {
    btn.addEventListener('click', function () {
      document.querySelectorAll('.camino').forEach(function (b) {
        b.setAttribute('aria-selected', b === btn ? 'true' : 'false');
      });
      ['regla', 'semana', 'fecha'].forEach(function (c) {
        $('form-' + c).hidden = c !== btn.dataset.camino;
      });
      mostrarError('');
    });
  });
  $('form-regla').addEventListener('submit', function (ev) {
    ev.preventDefault();
    var v = $('fecha-regla').value;
    if (v) activar(desdeRegla(aFechaLocal(v), new Date()));
  });
  $('form-fecha').addEventListener('submit', function (ev) {
    ev.preventDefault();
    var v = $('fecha-probable').value;
    if (v) activar(desdeProbable(aFechaLocal(v), new Date()));
  });
  var picker = 20;
  function pintarPicker() { $('num-semana').textContent = picker; }
  $('semana-menos').addEventListener('click', function () { picker = limitarSemana(picker - 1); pintarPicker(); });
  $('semana-mas').addEventListener('click', function () { picker = limitarSemana(picker + 1); pintarPicker(); });
  $('form-semana').addEventListener('submit', function (ev) {
    ev.preventDefault();
    activar(desdeSemana(picker, new Date()));
  });

  $('ver-anterior').addEventListener('click', function () { semanaVista = limitarSemana(semanaVista - 1); pintarTarjeta(); });
  $('ver-siguiente').addEventListener('click', function () { semanaVista = limitarSemana(semanaVista + 1); pintarTarjeta(); });

  // Compartir: imagen en canvas 1080x1350 (estado de WhatsApp)
  function dibujarTarjeta() {
    if (!semanaVista) return null;
    var w = SEMANAS.find(function (x) { return x.semana === semanaVista; });
    var c = $('lienzo'), x = c.getContext('2d');
    x.fillStyle = '#fff7ed'; x.fillRect(0, 0, 1080, 1350);
    x.strokeStyle = '#e63950'; x.lineWidth = 14;
    x.beginPath(); x.roundRect(36, 36, 1008, 1278, 48); x.stroke();
    x.textAlign = 'center';
    x.fillStyle = '#2e933c'; x.font = 'bold 54px system-ui, sans-serif';
    x.fillText('SEMANA', 540, 150);
    x.fillStyle = '#c2253d'; x.font = '900 210px system-ui, sans-serif';
    x.fillText(String(w.semana), 540, 350);
    x.font = '300px system-ui, sans-serif';
    x.fillText(w.emoji, 540, 660);
    x.fillStyle = '#3d2c29'; x.font = 'bold 62px system-ui, sans-serif';
    x.fillText('Mi bebé es como', 540, 770);
    x.fillStyle = '#c2253d'; x.font = '900 76px system-ui, sans-serif';
    x.fillText(w.fruta, 540, 860);
    x.fillStyle = '#8a6d64'; x.font = 'bold 50px system-ui, sans-serif';
    x.fillText(cmBonito(w.cm) + (w.gramos ? ' · ' + w.gramos + ' g aprox.' : ' aprox.'), 540, 940);
    if (estado) {
      x.fillStyle = '#3d2c29'; x.font = 'bold 48px system-ui, sans-serif';
      x.fillText(estado.faltan > 0 ? 'Faltan ' + estado.faltan + ' días' : '¡Ya casi llega! 🎉', 540, 1030);
      x.fillStyle = '#8a6d64'; x.font = '44px system-ui, sans-serif';
      x.fillText('Fecha probable: ' + fechaBonita(estado.probable), 540, 1095);
    }
    x.fillStyle = '#2e933c'; x.font = 'bold 46px system-ui, sans-serif';
    x.fillText('🌱🍉 De semilla a sandía', 540, 1210);
    x.fillStyle = '#8a6d64'; x.font = '38px system-ui, sans-serif';
    x.fillText(location.host || 'Embarazo semana a semana', 540, 1270);
    return c;
  }
  function imagenBlob() {
    return new Promise(function (res) {
      var c = dibujarTarjeta();
      if (c) c.toBlob(res, 'image/png'); else res(null);
    });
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
          text: 'Mi bebé esta semana es como ' + SEMANAS.find(function (w) { return w.semana === semanaVista; }).fruta + ' 🍉' })
          .catch(function () { /* la usuaria canceló */ });
      } else {
        $('btn-descargar').click();
      }
    });
  });

  // Álbum imprimible
  var albumArmado = false;
  $('btn-album').addEventListener('click', function () {
    if (!albumArmado) {
      $('album-tarjetas').innerHTML = SEMANAS.map(function (w) {
        return '<article class="mini-tarjeta"><p class="mini-semana">Semana ' + w.semana + '</p>' +
          '<div class="mini-emoji">' + w.emoji + '</div>' +
          '<p><strong>Como ' + w.fruta + '</strong></p>' +
          '<p>' + cmBonito(w.cm) + (w.gramos ? ' · ' + w.gramos + ' g aprox.' : ' aprox.') + '</p>' +
          '<ul>' + w.cosas.map(function (c) { return '<li>' + c + '</li>'; }).join('') + '</ul></article>';
      }).join('');
      albumArmado = true;
    }
    $('album').hidden = false;
    $('album').scrollIntoView({ behavior: 'smooth' });
  });
  $('btn-imprimir').addEventListener('click', function () { window.print(); });

  // Compras tachables (localStorage)
  function comprasGuardadas() {
    try { return JSON.parse(localStorage.getItem(CLAVE_COMPRAS) || '{}'); } catch (e) { return {}; }
  }
  function pintarCompras() {
    var tachadas = comprasGuardadas();
    $('lista-compras').innerHTML = COMPRAS.map(function (t) {
      function grupo(nombre, items) {
        return '<p class="compras-grupo">' + nombre + '</p>' + items.map(function (it) {
          var id = 'compra-' + it[0].toLowerCase().replace(/[^a-záéíóúñ0-9]+/gi, '-');
          var enlace = it[1]
            ? '<span class="enlace-afiliado" data-afiliado="' + it[1] + '" title="Aquí va tu enlace de afiliado">Enlace pendiente</span>'
            : '';
          return '<div class="item-compra' + (tachadas[id] ? ' tachado' : '') + '">' +
            '<input type="checkbox" id="' + id + '"' + (tachadas[id] ? ' checked' : '') + '>' +
            '<label for="' + id + '">' + it[0] + '</label>' + enlace + '</div>';
        }).join('');
      }
      return '<div class="compras-trimestre"><h3>' + t.trimestre + '</h3>' +
        grupo('Esencial ✅', t.esencial) + grupo('Opcional 💛', t.opcional) + '</div>';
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

  // Borrar todo
  $('btn-borrar').addEventListener('click', function () {
    localStorage.removeItem(CLAVE_DATOS);
    localStorage.removeItem(CLAVE_COMPRAS);
    estado = null; semanaVista = null;
    $('resultado').hidden = true;
    $('hitos').hidden = true;
    $('album').hidden = true;
    pintarCompras();
    $('borrado-ok').hidden = false;
  });

  // Regreso: si guardó su fecha, su tarjeta ya está al abrir
  try {
    var guardado = JSON.parse(localStorage.getItem(CLAVE_DATOS) || 'null');
    if (guardado && guardado.fum) {
      var r = desdeRegla(new Date(guardado.fum), new Date());
      if (semanaValida(r.semana)) {
        estado = r; semanaVista = r.semana;
        pintarTarjeta(); pintarHitos();
      }
    }
  } catch (e) { /* sin datos guardados */ }
}
