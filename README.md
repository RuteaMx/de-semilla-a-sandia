# De semilla a sandía — Embarazo semana a semana

En línea: https://de-semilla-a-sandia.contacto-rutea-mx.workers.dev
Correo del proyecto: contacto.desemillaasandia.mx@gmail.com

Sitio estático GitHub + Cloudflare. Todo se calcula en el celular de la
visitante; ningún dato sale de ahí. Diseño por tarjetas/pestañas
(Inicio/Semana/Hitos/Lista/Álbum), sin emojis: ilustraciones SVG propias.
Empieza desde el día en que se enteró, preguntando su última regla.

## Actualizar
Sube los archivos cambiados sobre los mismos nombres en el repositorio
`RuteaMx/de-semilla-a-sandía` (Add file → Upload files → Commit changes).
Cloudflare republica solo. Ojo: la app de Cloudflare en GitHub debe tener
acceso a este repositorio además de `rutea`.

## Regenerar páginas de semana y sitemap
`python3 generar.py` (dominio real ya puesto en la constante `DOMINIO`).

## Pendientes
- Search Console con el correo del proyecto + enviar `sitemap.xml`.
- AdSense después de indexar: bloque en `.ad-slot` de `index.html` (nunca tapa
  la tarjeta), línea real en `ads.txt` y abrir la CSP de `_headers` para los
  dominios de Google.
- Enlaces de afiliado reales en los marcadores `data-afiliado` de la lista.
- Álbum PDF personalizado de pago: fase 2.
