# De semilla a sandía — Embarazo semana a semana

Segunda página monetizable de E. Estructura aprobada casilla por casilla el 2026-12-22
(`estructura-de-semilla-a-sandia.md`). Sitio estático sin servidor: todo se calcula en
el celular de la visitante y ningún dato sale de ahí.

## Publicar (igual que Rutea, gratis)
1. Crea un correo solo para este proyecto y reemplaza `[correo del proyecto]` en
   `privacidad.html`, `terminos.html` y `acerca-de.html`.
2. Sube los archivos a un repositorio nuevo de GitHub y conéctalo a Cloudflare
   (Workers, assets estáticos; ya trae `wrangler.jsonc`).
3. Cuando tengas la dirección real, reemplaza el marcador
   `https://TU-DOMINIO-AQUI.workers.dev` en: `index.html` (canonical y Open Graph),
   `robots.txt`, y la constante `DOMINIO` en `generar.py`; luego corre
   `python3 generar.py` para regenerar `sitemap.xml` y las páginas `semana-N.html`,
   y vuelve a subir.
4. Registra el sitio en Search Console y manda `sitemap.xml`.
5. AdSense cuando indexe: pega tu bloque en el hueco `.ad-slot` de `index.html`
   (nunca tapa la tarjeta) y pon tu línea real en `ads.txt`. Ojo: al activar
   AdSense hay que abrir la política de seguridad de `_headers` para los dominios
   de Google, igual que se hizo en Rutea.

## Pendientes de dinero (sin activar)
- Enlaces de afiliado: en la lista de compras se ven como «Enlace pendiente»
  (`data-afiliado="..."` en `app.js`, lista `COMPRAS`). Reemplaza cada marcador
  por tu enlace real de Amazon Afiliados / Mercado Libre cuando tengas las cuentas.
- Álbum PDF personalizado de pago: fase 2. Hoy el álbum se imprime/guarda gratis
  desde el navegador.

## Editar contenido
Los datos de las semanas 4–40 viven en `generar.py` (una sola fuente). Edita ahí y
corre `python3 generar.py`: regenera `data.js`, las 37 páginas `semana-N.html` y
`sitemap.xml`. No edites `data.js` a mano.

## Reglas que no se rompen
- Sin cuenta, sin servidor: fecha y lista solo en el celular (localStorage), con
  botón de borrar todo.
- Consejos generales y cortos; sin diagnóstico ni interpretar síntomas; alarma
  solo como «ve con tu doctor». Aviso visible de que no sustituye a su doctor.
- Medidas promedio, frutas con términos de México, casi sin leer, botones grandes.
- Luna y eclipses y Diseños de uñas quedan guardadas para después.
