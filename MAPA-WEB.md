# MAPA DE LA WEB · aficioya.com

**Léelo antes de tocar cualquier página o anuncio.** Dice qué página es cada cosa, en qué archivo está, qué campaña le manda gente y a dónde van los datos.
Última revisión: 17/12/2026.

---

## 1. Dónde está cada cosa

| Qué | Dónde |
|---|---|
| Código de toda la web | Este repo: `andresalgora9-hue/vitejs-vite-z6kjweca1`, rama `main`. Cada commit lo publica Vercel solo, en 1-2 minutos. |
| Landings y páginas sueltas | `public/<nombre>.html` → se ven en `aficioya.com/<nombre>.html` (y sin `.html` si tienen regla en `vercel.json`). |
| App (portada, clientes, profesionales, admin) | `src/` (React). Admin: `src/admin/AdminPanel.tsx` y `src/admin/ap*.tsx`. |
| Web propia de cada profesional | `aficioya.com/pro/<slug>` → `api/pro.js`. |
| Subdominio de CreceYa | `creceya.aficioya.com` → `/agencia` (general), `/abogados`, `/agenda` (Agenda llena: anuncios + redes, Sevilla), `/clinicas`, `/legal`. Reglas en `vercel.json`. |
| Imágenes de CreceYa abogados | `public/cy-abogados/` |
| Scripts comunes de las landings | `public/oy-consent.js` (cookies y píxeles), `oy-contacto.js` (llamar o WhatsApp solo tras dejar datos), `oy-sesion.js`, `oy-geo.js` (Córdoba: ciudad según dónde está quien hace clic), `oy-guia.js` (guías), `oy-ab.js` y `oy-ab-fondo.js` (tests antiguos). |
| Base de datos y funciones | Supabase `rjwojxwrsbvwwshwwpvq`. Código de funciones en `supabase/functions/`. |
| Píxeles | Meta OficioYa `2460836967768276` · Meta CreceYa `2204646790140842` · GA4 `G-S6F18YG34M` |

### Navegadores de Andrés (comprobado el 16/12/2026; el número puede cambiar, mirarlo al entrar)

| Navegador | Sesión |
|---|---|
| **Browser 1** | Meta Ads de **Expediente 360** (cuenta `1084855051204526`). No tocar para OficioYa ni CreceYa. |
| **Browser 2** | **GitHub** como `andresalgora9-hue` (desde aquí se suben los cambios). Sin sesión de Meta. |
| **Browser 3** | Meta Ads de **Algora Compound** (OficioYa y CreceYa, cuenta `3879367672371830`). |

---

## 2. Páginas que reciben anuncios ahora mismo

Lo primero que hay que mirar: **qué anuncio manda a qué página**. Datos sacados de las cuentas el 16/12/2026.

### Meta · CreceYa — Abogados Sevilla · Clientes potenciales (Browser 3) · ACTIVA, 10 €/día, sin fecha de fin

- Página: `aficioya.com/creceya-abogados` = `creceya.aficioya.com/abogados` → **`public/creceya-abogados.html`**
- URL del anuncio: `https://www.aficioya.com/creceya-abogados?utm_source=meta&utm_medium=paid&utm_campaign=creceya_abogados&utm_content={{ad.name}}`
- Los leads van a `creceya_solicitar` → CRM de CreceYa en el admin (filtro Abogados), con aviso al móvil y por email.
- **El nombre del anuncio decide qué ve la persona en la página:**
  - `A1`…`A5` al principio del nombre elige la portada (A1 Te buscan, A2 +60 reuniones, A3 Dos planes, A4 CRM, A5 Entre juicios).
  - `-N1`…`-N6` en el nombre cambia además el titular y la foto por los del anuncio nuevo.
  - Para verlo sin anuncio: `?a=1…5` y `?n=1…6` (por ejemplo `aficioya.com/creceya-abogados?a=1&n=4`).

| Anuncio en Meta | Estado | Portada | Titular que ve en la página | Foto |
|---|---|---|---|---|
| A2 +60 reuniones | activo | A2 | +60 reuniones al mes con potenciales clientes… | agenda de noviembre |
| A1-N1 Invisible | activo | A1 | Buen abogado. En redes, *invisible.* | `cy-abogados/n1-sillones.webp` |
| A2-N2 Boca a boca | activo | A2 | El boca a boca no llena *la agenda.* | `cy-abogados/n2-agenda.webp` |
| A5-N3 Sin tiempo | activo | A5 | No tienes tiempo para *redes.* | `cy-abogados/n3-toga.webp` |
| A1-N4 Otro despacho | activo | A1 | Buscaba abogado. Entró en *otro despacho.* | `cy-abogados/n4-portal.webp` |
| A2-N5 Y la tuya | activo | A2 | Su agenda, llena. ¿Y *la tuya?* | agenda de noviembre |
| A1-N6 Aqui te verian | activo | A1 | Abogado: aquí podrían verte *a ti.* | `cy-abogados/n6-movil.webp` |
| A1 Te buscan, A3 Dos planes, A4 CRM, A5 Entre juicios | pausados | | | |

**Regla para anuncios nuevos de CreceYa:** el nombre empieza por la portada que les toca (`A1`…`A5`); si el creativo es nuevo, se añade `-N7`, `-N8`… y su titular y foto en el bloque «Anuncios nuevos» de `creceya-abogados.html`.

### Meta · CreceYa — Agenda llena · Negocios con cita Sevilla (Browser 3) · PREPARADA, SIN PUBLICAR (17/12/2026)

- Página: `aficioya.com/creceya-agenda` = `creceya.aficioya.com/agenda` → **`public/creceya-agenda.html`**
- Oferta: anuncios + redes para cualquier negocio con cita de Sevilla. Alta y primer mes 980 € + IVA, después 800 € + IVA/mes, sin permanencia; inversión en anuncios aparte, del cliente, mínimo 400 €/mes; CRM completo para el cliente si se queda 3 meses (si se va antes, vista de solo lectura). **La página no enseña el precio**: todo a llamada.
- URL del anuncio: `https://www.aficioya.com/creceya-agenda?utm_source=meta&utm_medium=paid&utm_campaign=creceya_agenda&utm_content={{ad.name}}`
- Los leads van a `creceya_solicitar` → CRM de CreceYa con `origen.variante = agenda-sevilla-v1-a1…a5`, `especialidad` = tipo de negocio, `presupuesto` = inversión en anuncios (`menos_200` · `200_400` · `400_700` · `mas_700`) y `mensaje` empezando por «Agenda llena».
- **El nombre del anuncio elige la portada** (`A1`…`A5` al principio): A1 Huecos libres · A2 Anuncios y redes · A3 Preguntan y no reservan · A4 Sin tiempo · A5 Caso real. Para verlo sin anuncio: `?a=1…5`.
- Imágenes de los anuncios: `CreceYa-Agenda-A1-Huecos-libres.jpg` … `A5-Caso-real.jpg` (1080×1350), enviadas por Claude en el chat del 17/12/2026 (el proyecto de Claude está lleno).

### Google Ads · Clientes_Valencia_Pintura · ACTIVA

| Grupo de anuncios | Página (`public/…html`) |
|---|---|
| Pintores Valencia | `pintores-valencia` (y `?utm_content=calidad`) |
| Empresa de pintores | `empresa-pintores-valencia` |
| Quitar gotelé | `quitar-gotele-valencia` (y `?utm_content=calidad`) |
| Pintores alrededores | `pintores-alrededores-valencia` |
| Fachadas | `pintar-fachada-valencia` |
| Precio pintar piso | `precio-pintar-piso-valencia` |
| Busco pintor | `busco-pintor-valencia` |
| Pintura antihumedad | `pintura-antihumedad-valencia` |
| Pintar habitación | `pintar-habitacion-valencia` |
| Quitar moho | `quitar-moho-paredes-valencia` |
| Pintor cerca de mí | `pintor-cerca-de-mi-valencia` |
| Escaleras comunidad | `pintar-escalera-comunidad-valencia` |
| Locales | `pintar-local-valencia` |
| Pintar piso | `pintar-piso-valencia` |
| _En pausa:_ Alisar paredes · Pintores de confianza | `alisar-paredes-valencia` · `pintores-valencia?utm_content=confianza` |

### Google Ads · Clientes_Cordoba_Pintura · ACTIVA (las páginas ponen la ciudad según dónde está quien hace clic, `oy-geo.js`)

| Grupo de anuncios | Página (`public/…html`) |
|---|---|
| Pintores Córdoba | `pintores-cordoba` (y `?utm_content=calidad`) |
| Empresa de pintores | `empresa-pintores-cordoba` |
| Quitar gotelé | `quitar-gotele-cordoba` |
| Pintar piso | `pintores-cordoba?utm_content=pintar_piso` |
| _En pausa:_ Precio pintar piso · Pintar habitación · Alisar paredes · Pintores de confianza | `precio-pintar-piso-cordoba` · `pintar-habitacion-cordoba` · `alisar-paredes-cordoba` · `pintores-cordoba?utm_content=confianza` |

Las `-b` y `-c` de Córdoba (`pintores-cordoba-b`, `quitar-gotele-cordoba-c`…) son de un test cerrado: ya no les llega tráfico.

### Google Ads · Clientes_Madrid_Pintura · EN PAUSA desde el 01/12

`pintores-madrid` y `quitar-gotele-madrid` reparten las visitas en A/B/C hacia sus `-b` y `-c`. Resto de grupos: `alisar-paredes-madrid`, `pintores-barrios-madrid`, `empresa-pintores-madrid`, `pintar-fachada-madrid`, `busco-pintor-madrid`, `pintar-escalera-comunidad-madrid`, `quitar-moho-paredes-madrid`, `pintura-antihumedad-madrid`, `pintor-cerca-de-mi-madrid`, `pintar-local-madrid`, `pintar-piso-madrid`, `pintar-oficina-madrid`, `pintor-urgente-madrid`.

### Google Ads · rofesionales_Sevilla_Busqueda/ Fontanero · EN PAUSA desde el 15/12

| Grupo | Página |
|---|---|
| Fontanero Sevilla · general | `fontanero-sevilla` |
| Desatascos | `desatascos-sevilla` |
| Cerca de mí | `fontanero-cerca-de-mi-sevilla` |
| Dos Hermanas | `fontanero-dos-hermanas` |
| Fontanero barato (pausado) | `fontanero-barato-sevilla` |

### Parados

- **Meta · captación de profesionales** (parada desde principios de diciembre): `plazas-form` y `plazas-mapa` (test A/B), `plazas-fontaneros`, `plazas-pintores`. Los registros van a la tabla `captacion_leads` y se trabajan en `captacion.html` (CRM de captación).
- **Meta · clientes de OficioYa**: parados desde el 17/11.
- **Google Ads · LANZER_Comerciales_España_Busqueda** (pausada): manda a `empleo.lanzer.agency`, que **no** está en este repo.

---

## 3. Reglas para no liarse

1. **GitHub manda.** Lo que hay en `main` es lo que está publicado. Los borradores de Claude en el proyecto (`claude/…`) pueden no estar subidos: antes de cambiar una página, partir siempre del archivo de GitHub. _Ejemplo: el 16/12 la garantía de 30 consultas seguía en vivo en `creceya-abogados` porque su retirada del 10/12 nunca se subió._
2. **Nombre de anuncio = etiqueta en la página.** En Meta el nombre del anuncio llega como `utm_content`: ponerle siempre el prefijo de la versión de landing (`A1`…, `-N1`…).
3. **Página nueva → una línea aquí.** Al crear o cambiar una landing, apuntar en la sección 2 qué campaña y grupo la usan, y regenerar el índice de abajo con `python3 scripts/mapa-web.py`.
4. **Ruta sin `.html`** solo si tiene su regla en `vercel.json`; si no, enlazar siempre con `.html`.
5. **Cómo subir cambios:** Chrome de GitHub (Browser 2) → carpeta del archivo → *Add file → Upload files* para archivos enteros, o el lápiz para cambios pequeños. Commit directo a `main`.

---

## 4. Índice completo de páginas

<!-- INDICE:INICIO -->
_Generado con `python3 scripts/mapa-web.py`: 497 páginas en `public/`. Ruta = lo que va detrás de aficioya.com; archivo = `public/` + nombre + `.html`._

### CreceYa (agencia de redes) (7)

- `/creceya-abogados` · CreceYa Abogados Sevilla · → creceya_solicitar
- `/creceya-agencia` · CreceYa Agencia · → creceya_huecos, creceya_solicitar
- `/creceya-agenda` · CreceYa · Te llenamos la agenda · Sevilla · → creceya_solicitar
- `/creceya-firmar` · CreceYa · Firma tu contrato · → función creceya-contrato · _noindex_
- `/creceya-legal` · CreceYa Textos legales
- `/creceya` · CreceYa · Redes sociales para clínicas estéticas en Sevilla · → creceya_solicitar
- `/demo-clinica-roma.html` · Clínica ROMA Triana · Vista previa por OficioYa · _noindex_

### Herramientas internas y páginas de la app (no se anuncian) (7)

- `/captacion.html` · Captación · → captacion_actualizar, captacion_alta_profesional, captacion_asignar, captacion_datos · _noindex_
- `/cliente.html` · Encuentra profesionales de confianza en Sevilla · → tabla client_leads, función auth-handler, función send-push
- `/elite-gratis` · 1 mes Élite gratis — OficioYa Sevilla · → tabla leads_landing, función auth-handler, función dynamic-handler
- `/firmar.html` · Firma tu contrato · → función firma-contrato · _noindex_
- `/registro-cliente` · Encuentra profesionales en Sevilla · → función auth-handler
- `/registro.html` · OficioYa · Plazas para profesionales · _noindex_
- `/restablecer.html` · Nueva contraseña · → función auth-handler · _noindex_

### Captación de profesionales (9)

- `/conseguir-clientes-profesional-sevilla` · Cómo Conseguir Clientes como Profesional Autónomo en Sevilla
- `/plazas-fontaneros.html` · ¿Eres fontanero? Te traemos clientes en tu ciudad · → tabla captacion_leads, tabla plazas_ciudad, tabla precios_ciudad · _noindex_
- `/plazas-form.html` · ¿Eres fontanero o pintor? Te traemos clientes en tu ciudad · → tabla captacion_leads, tabla plazas_ciudad, tabla precios_ciudad · _noindex_
- `/plazas-mapa.html` · ¿Eres fontanero o pintor? Mira si queda plaza en tu ciudad · → tabla captacion_leads, tabla plazas_ciudad, tabla precios_ciudad · _noindex_
- `/plazas-pintores.html` · ¿Eres pintor? Te traemos clientes en tu ciudad · → tabla captacion_leads, tabla plazas_ciudad, tabla precios_ciudad · _noindex_
- `/trabajo-cerrajero-sevilla` · Trabajo para Cerrajero en Sevilla — Clientes urgentes sin comisión
- `/trabajo-electricista-sevilla` · Trabajo para Electricista en Sevilla — Clientes sin comisiones
- `/trabajo-fontanero-sevilla` · Trabajo para Fontanero en Sevilla — Consigue clientes sin comisiones
- `/trabajo-pintor-sevilla` · Trabajo para Pintor en Sevilla — Llena tu agenda sin comisiones

### Pintura Madrid (26)

- `/alisar-paredes-madrid.html` · Alisar paredes en Madrid: precio orientativo · → oy_lead_contacto
- `/busco-pintor-madrid.html` · ¿Buscas pintor en Madrid? Te llama uno de tu zona · → oy_lead_contacto
- `/empresa-pintores-madrid.html` · Empresa de pintores en Madrid: pide presupuesto gratis · → oy_lead_contacto
- `/lacar-puertas-madrid.html` · Lacar puertas en Madrid: precio por puerta y calculadora 2026 · → oy_lead_contacto
- `/pintar-escalera-comunidad-madrid.html` · Pintar escalera, portal y garaje de comunidad en Madrid · → oy_lead_contacto
- `/pintar-fachada-madrid.html` · Pintar fachada en Madrid: precio orientativo y presupuesto · → oy_lead_contacto
- `/pintar-habitacion-madrid.html` · Pintar habitaciones en Madrid: precio orientativo · → oy_lead_contacto
- `/pintar-local-madrid.html` · Pintar local comercial o nave en Madrid: precio orientativo · → oy_lead_contacto
- `/pintar-oficina-madrid.html` · Pintar oficina en Madrid: sin parar el trabajo · → oy_lead_contacto
- `/pintar-piso-alquilar-madrid.html` · Pintar piso para alquilar en Madrid: rápido y neutro · → oy_lead_contacto
- `/pintar-piso-madrid.html` · Pintar piso en Madrid: precio orientativo al momento · → oy_lead_contacto
- `/pintor-cerca-de-mi-madrid.html` · Pintor cerca de ti en Madrid: presupuesto gratis · → oy_lead_contacto
- `/pintor-urgente-madrid.html` · Pintor urgente en Madrid: te llama enseguida · → oy_lead_contacto
- `/pintores-barrios-madrid-b.html` · Pintores en tu barrio de Madrid: presupuesto gratis · → oy_lead_contacto · _noindex, variante de test_
- `/pintores-barrios-madrid-c.html` · Pintores en tu barrio de Madrid: presupuesto gratis · → oy_lead_contacto · _noindex, variante de test_
- `/pintores-barrios-madrid.html` · Pintores en tu barrio de Madrid: presupuesto gratis · → oy_lead_contacto
- `/pintores-madrid-b.html` · Pintores en Madrid: precio orientativo y presupuesto gratis · → oy_lead_contacto · _noindex, variante de test_
- `/pintores-madrid-c.html` · Pintores en Madrid: precio orientativo y presupuesto gratis · → oy_lead_contacto · _noindex, variante de test_
- `/pintores-madrid.html` · Pintores en Madrid: precio orientativo y presupuesto gratis · → oy_lead_contacto
- `/pintores-particulares-madrid.html` · Pintores particulares en Madrid: trato directo · → oy_lead_contacto
- `/pintura-antihumedad-madrid.html` · Pintura antihumedad en Madrid: paredes sin manchas · → oy_lead_contacto
- `/precio-pintar-piso-madrid.html` · ¿Cuánto cuesta pintar un piso en Madrid? Calcula tu precio · → oy_lead_contacto
- `/quitar-gotele-madrid-b.html` · Quitar gotelé en Madrid: precio orientativo y presupuesto · → oy_lead_contacto · _noindex, variante de test_
- `/quitar-gotele-madrid-c.html` · Quitar gotelé en Madrid: precio orientativo y presupuesto · → oy_lead_contacto · _noindex, variante de test_
- `/quitar-gotele-madrid.html` · Quitar gotelé en Madrid: precio orientativo y presupuesto · → oy_lead_contacto
- `/quitar-moho-paredes-madrid.html` · Quitar moho de paredes y techos en Madrid · → oy_lead_contacto

### Pintura Valencia y alrededores (50)

- `/alisar-paredes-valencia` · Alisar paredes en Valencia: precio orientativo · → oy_lead_contacto
- `/busco-pintor-valencia` · ¿Buscas pintor en Valencia? Te llama uno de tu zona · → oy_lead_contacto
- `/cuanto-se-tarda-en-pintar-un-piso-valencia.html` · ¿Cuánto se tarda en pintar un piso? Días y precio en Valencia · → oy_lead_contacto
- `/empresa-pintores-valencia` · Empresa de pintores en Valencia: pide presupuesto gratis · → oy_lead_contacto
- `/lacar-puertas-valencia.html` · Lacar puertas en Valencia: precio por puerta y calculadora 2026 · → oy_lead_contacto
- `/permiso-pintar-fachada-valencia.html` · Permiso para pintar la fachada en Valencia: trámite, tasa e ICIO · → oy_lead_contacto
- `/pintar-escalera-comunidad-valencia` · Pintar escalera de comunidad en Valencia: presupuesto · → oy_lead_contacto
- `/pintar-fachada-valencia` · Pintar fachada en Valencia: precio orientativo y presupuesto · → oy_lead_contacto
- `/pintar-habitacion-valencia` · Pintar habitaciones en Valencia: precio orientativo · → oy_lead_contacto
- `/pintar-local-valencia` · Pintar local comercial en Valencia: precio orientativo · → oy_lead_contacto
- `/pintar-oficina-valencia` · Pintar oficina en Valencia: sin parar el trabajo · → oy_lead_contacto
- `/pintar-piso-al-dejar-alquiler-valencia.html` · ¿Hay que pintar al dejar el alquiler? Fianza y precio en Valencia · → oy_lead_contacto
- `/pintar-piso-alquilar-valencia` · Pintar piso para alquilar en Valencia: rápido y neutro · → oy_lead_contacto
- `/pintar-piso-para-vender-valencia.html` · Pintar el piso para venderlo en Valencia: qué pintar y cuánto cuesta · → oy_lead_contacto
- `/pintar-piso-valencia` · Pintar piso en Valencia: precio orientativo al momento · → oy_lead_contacto
- `/pintor-cerca-de-mi-valencia` · Pintor cerca de ti en Valencia: presupuesto gratis · → oy_lead_contacto
- `/pintores-alaquas` · Pintores en Alaquàs: precio orientativo y presupuesto gratis · → oy_lead_contacto · _noindex_
- `/pintores-alboraya` · Pintores en Alboraya: precio orientativo y presupuesto gratis · → oy_lead_contacto · _noindex_
- `/pintores-aldaia` · Pintores en Aldaia: precio orientativo y presupuesto gratis · → oy_lead_contacto · _noindex_
- `/pintores-alfafar` · Pintores en Alfafar: precio orientativo y presupuesto gratis · → oy_lead_contacto · _noindex_
- `/pintores-alrededores-valencia` · Pintores en los alrededores de Valencia: tu municipio · → oy_lead_contacto
- `/pintores-benetusser` · Pintores en Benetússer: precio orientativo y presupuesto gratis · → oy_lead_contacto · _noindex_
- `/pintores-betera` · Pintores en Bétera: precio orientativo y presupuesto gratis · → oy_lead_contacto · _noindex_
- `/pintores-burjassot` · Pintores en Burjassot: precio orientativo y presupuesto gratis · → oy_lead_contacto · _noindex_
- `/pintores-catarroja` · Pintores en Catarroja: precio orientativo y presupuesto gratis · → oy_lead_contacto · _noindex_
- `/pintores-godella` · Pintores en Godella: precio orientativo y presupuesto gratis · → oy_lead_contacto · _noindex_
- `/pintores-la-eliana` · Pintores en La Eliana: precio orientativo y presupuesto gratis · → oy_lead_contacto · _noindex_
- `/pintores-manises` · Pintores en Manises: precio orientativo y presupuesto gratis · → oy_lead_contacto · _noindex_
- `/pintores-massamagrell` · Pintores en Massamagrell: precio orientativo y presupuesto gratis · → oy_lead_contacto · _noindex_
- `/pintores-mislata` · Pintores en Mislata: precio orientativo y presupuesto gratis · → oy_lead_contacto · _noindex_
- `/pintores-moncada` · Pintores en Moncada: precio orientativo y presupuesto gratis · → oy_lead_contacto · _noindex_
- `/pintores-paiporta` · Pintores en Paiporta: precio orientativo y presupuesto gratis · → oy_lead_contacto · _noindex_
- `/pintores-particulares-valencia` · Pintores particulares en Valencia: trato directo · → oy_lead_contacto
- `/pintores-paterna` · Pintores en Paterna: precio orientativo y presupuesto gratis · → oy_lead_contacto · _noindex_
- `/pintores-picanya` · Pintores en Picanya: precio orientativo y presupuesto gratis · → oy_lead_contacto · _noindex_
- `/pintores-picassent` · Pintores en Picassent: precio orientativo y presupuesto gratis · → oy_lead_contacto · _noindex_
- `/pintores-pucol` · Pintores en Puçol: precio orientativo y presupuesto gratis · → oy_lead_contacto · _noindex_
- `/pintores-quart-de-poblet` · Pintores en Quart de Poblet: precio orientativo y presupuesto gratis · → oy_lead_contacto · _noindex_
- `/pintores-riba-roja` · Pintores en Riba-roja de Túria: precio orientativo y presupuesto gratis · → oy_lead_contacto · _noindex_
- `/pintores-torrent` · Pintores en Torrent: precio orientativo y presupuesto gratis · → oy_lead_contacto · _noindex_
- `/pintores-valencia-b.html` · Pintores en Valencia: precio orientativo y presupuesto gratis · → oy_lead_contacto · _noindex, variante de test_
- `/pintores-valencia-c.html` · Pintores en Valencia: precio orientativo y presupuesto gratis · → oy_lead_contacto · _noindex, variante de test_
- `/pintores-valencia` · Pintores en Valencia: precio orientativo y presupuesto gratis · → oy_lead_contacto
- `/pintores-xirivella` · Pintores en Xirivella: precio orientativo y presupuesto gratis · → oy_lead_contacto · _noindex_
- `/pintura-antihumedad-valencia` · Pintura antihumedad en Valencia: paredes sin manchas · → oy_lead_contacto
- `/precio-pintar-piso-valencia` · ¿Cuánto cuesta pintar un piso en Valencia? Calcula tu precio · → oy_lead_contacto
- `/quitar-gotele-valencia-b.html` · Quitar gotelé en Valencia: precio orientativo y presupuesto · → oy_lead_contacto · _noindex, variante de test_
- `/quitar-gotele-valencia-c.html` · Quitar gotelé en Valencia: precio orientativo y presupuesto · → oy_lead_contacto · _noindex, variante de test_
- `/quitar-gotele-valencia` · Quitar gotelé en Valencia: precio orientativo y presupuesto · → oy_lead_contacto
- `/quitar-moho-paredes-valencia` · Quitar moho de paredes y techos en Valencia · → oy_lead_contacto

### Pintura Córdoba (17)

- `/alisar-paredes-cordoba` · Alisar paredes en Córdoba: precio orientativo · → oy_lead_contacto · _ciudad según ubicación_
- `/empresa-pintores-cordoba` · Empresa de pintores en Córdoba: pide presupuesto gratis · → oy_lead_contacto · _ciudad según ubicación_
- `/encalar-fachada-patio-cordoba.html` · Encalar o pintar: cal o pintura para fachadas y patios en Córdoba · → oy_lead_contacto
- `/mejor-epoca-para-pintar-cordoba.html` · Mejor época para pintar en Córdoba: ¿se puede pintar en verano? · → oy_lead_contacto
- `/pintar-azotea-calor-cordoba.html` · Pintar la azotea contra el calor en Córdoba: pintura térmica · → oy_lead_contacto
- `/pintar-fachada-cordoba` · Pintar fachada en Córdoba: precio orientativo y presupuesto · → oy_lead_contacto
- `/pintar-habitacion-cordoba` · Pintar habitaciones en Córdoba: precio orientativo · → oy_lead_contacto · _ciudad según ubicación_
- `/pintores-cordoba-b.html` · Pintores en Córdoba: precio orientativo y presupuesto gratis · → oy_lead_contacto · _noindex, variante de test, ciudad según ubicación_
- `/pintores-cordoba-c.html` · Pintores en Córdoba: precio orientativo y presupuesto gratis · → oy_lead_contacto · _noindex, variante de test, ciudad según ubicación_
- `/pintores-cordoba` · Pintores en Córdoba: precio orientativo y presupuesto gratis · → oy_lead_contacto · _ciudad según ubicación_
- `/pintura-antihumedad-cordoba` · Pintura antihumedad en Córdoba: paredes sin manchas · → oy_lead_contacto
- `/pintura-fachada-sol-cordoba.html` · Qué pintura aguanta el sol en una fachada de Córdoba · → oy_lead_contacto
- `/precio-pintar-piso-cordoba` · ¿Cuánto cuesta pintar un piso en Córdoba? Calcula tu precio · → oy_lead_contacto · _ciudad según ubicación_
- `/quitar-gotele-cordoba-b.html` · Quitar gotelé en Córdoba: precio orientativo y presupuesto · → oy_lead_contacto · _noindex, variante de test, ciudad según ubicación_
- `/quitar-gotele-cordoba-c.html` · Quitar gotelé en Córdoba: precio orientativo y presupuesto · → oy_lead_contacto · _noindex, variante de test, ciudad según ubicación_
- `/quitar-gotele-cordoba` · Quitar gotelé en Córdoba: precio orientativo y presupuesto · → oy_lead_contacto · _ciudad según ubicación_
- `/rascar-o-tapar-gotele-cordoba.html` · ¿Rascar o tapar el gotelé? Prueba de la esponja, días y precio en Córdoba · → oy_lead_contacto

### Pintura Sevilla (landings con calculadora) (10)

- `/alisar-paredes-sevilla` · Alisar paredes en Sevilla: precio orientativo · → oy_lead_contacto
- `/pintar-fachada-sevilla` · Pintar fachada en Sevilla: precio orientativo y presupuesto · → oy_lead_contacto
- `/pintar-habitacion-sevilla` · Pintar habitaciones en Sevilla: precio orientativo · → oy_lead_contacto
- `/pintar-local-sevilla` · Pintar local comercial en Sevilla: precio orientativo · → oy_lead_contacto
- `/pintar-piso-sevilla` · Pintar piso en Sevilla: precio orientativo al momento · → oy_lead_contacto
- `/pintores-aljarafe` · Pintores en el Aljarafe y alrededores de Sevilla · → oy_lead_contacto
- `/pintores-baratos-sevilla` · Pintores baratos en Sevilla: precio real antes de contratar · → oy_lead_contacto
- `/pintores-sevilla` · Pintores en Sevilla verificados — Precio de pintar tu piso · → oy_lead_contacto
- `/pintura-antihumedad-sevilla` · Pintura antihumedad en Sevilla: paredes sin manchas · → oy_lead_contacto
- `/quitar-moho-paredes-sevilla` · Quitar moho de paredes y techos en Sevilla · → oy_lead_contacto

### Fontanería Sevilla (landings de anuncios y temas) (18)

- `/agua-vecino-de-arriba-sevilla.html` · Me cae agua del vecino de arriba: qué hacer y quién paga (Sevilla) · → oy_lead_contacto
- `/bajante-comunidad-quien-paga-sevilla.html` · Bajante de la comunidad: quién paga atascos, fugas y olores (Sevilla) · → oy_lead_contacto
- `/cisterna-pierde-agua-sevilla.html` · La cisterna pierde agua: causas, cómo arreglarla y precio en Sevilla · → oy_lead_contacto
- `/desatascos-sevilla-este.html` · Desatascos en Sevilla Este — Presupuesto gratis
- `/desatascos-sevilla.html` · Desatascos en Sevilla: precio orientativo y llamada directa · → oy_lead_contacto
- `/fontanero-barato-sevilla.html` · Fontanero barato en Sevilla: precio claro antes de llamar · → oy_lead_contacto
- `/fontanero-cerca-de-mi-sevilla.html` · Fontanero cerca de mí en Sevilla, barrio por barrio · → oy_lead_contacto
- `/fontanero-dos-hermanas` · Fontanero en Dos Hermanas: precio orientativo y llamada directa · → oy_lead_contacto
- `/fontanero-sevilla-confianza.html` · Fontanero en Sevilla: autónomo comprobado y precio cerrado · → oy_lead_contacto · _noindex_
- `/fontanero-sevilla-este.html` · Fontanero en Sevilla Este — Presupuesto gratis
- `/fontanero-sevilla-filtro.html` · Fontanero en Sevilla: elija su avería y le llama · → oy_lead_contacto · _noindex_
- `/fontanero-sevilla-simple.html` · Fontanero en Sevilla: le llama el fontanero de su zona · → oy_lead_contacto · _noindex_
- `/fontanero-sevilla` · Fontanero en Sevilla: precio real y horas de trabajo · → oy_lead_contacto
- `/fontanero-urgente-sevilla` · Fontanero urgente en Sevilla: llamada directa · → oy_lead_contacto
- `/fuga-de-agua-sevilla.html` · Fuga de agua en Sevilla: precio orientativo y fontanero · → oy_lead_contacto
- `/instalador-fontanero-sevilla.html` · Instalador de fontanería en Sevilla: reformas y obra nueva · → oy_lead_contacto
- `/olor-alcantarilla-bano-sevilla.html` · Olor a alcantarilla en el baño: causas y cómo quitarlo (Sevilla) · → oy_lead_contacto
- `/tuberias-de-plomo-sevilla.html` · Tuberías de plomo en casa: cómo saberlo, ley y precio en Sevilla · → oy_lead_contacto

### Oficio + barrio o municipio de Sevilla (SEO) (251)

- `/aire-acondicionado-alcala-de-guadaira.html` · Aire acondicionado en Alcalá de Guadaíra — Presupuesto gratis
- `/aire-acondicionado-bellavista.html` · Aire acondicionado en Bellavista y La Palmera — Presupuesto gratis
- `/aire-acondicionado-bormujos.html` · Aire acondicionado en Bormujos — Presupuesto gratis
- `/aire-acondicionado-camas.html` · Aire acondicionado en Camas — Presupuesto gratis
- `/aire-acondicionado-centro.html` · Aire acondicionado en el Centro de Sevilla — Presupuesto gratis
- `/aire-acondicionado-cerro-amate.html` · Aire acondicionado en Cerro-Amate — Presupuesto gratis
- `/aire-acondicionado-dos-hermanas.html` · Aire acondicionado en Dos Hermanas — Presupuesto gratis
- `/aire-acondicionado-gelves.html` · Aire acondicionado en Gelves — Presupuesto gratis
- `/aire-acondicionado-la-rinconada.html` · Aire acondicionado en La Rinconada — Presupuesto gratis
- `/aire-acondicionado-los-remedios.html` · Aire acondicionado en Los Remedios — Presupuesto gratis
- `/aire-acondicionado-macarena.html` · Aire acondicionado en La Macarena — Presupuesto gratis
- `/aire-acondicionado-mairena-del-aljarafe.html` · Aire acondicionado en Mairena del Aljarafe — Presupuesto gratis
- `/aire-acondicionado-nervion.html` · Aire acondicionado en Nervión — Presupuesto gratis
- `/aire-acondicionado-norte.html` · Aire acondicionado en el Distrito Norte — Presupuesto gratis
- `/aire-acondicionado-san-juan-de-aznalfarache.html` · Aire acondicionado en San Juan de Aznalfarache — Presupuesto gratis
- `/aire-acondicionado-san-pablo.html` · Aire acondicionado en San Pablo y Santa Justa — Presupuesto gratis
- `/aire-acondicionado-sevilla-este.html` · Aire acondicionado en Sevilla Este — Presupuesto gratis
- `/aire-acondicionado-sevilla.html` · Aire acondicionado en Sevilla — Presupuesto gratis
- `/aire-acondicionado-sur.html` · Aire acondicionado en el Distrito Sur — Presupuesto gratis
- `/aire-acondicionado-tomares.html` · Aire acondicionado en Tomares — Presupuesto gratis
- `/aire-acondicionado-triana.html` · Aire acondicionado en Triana — Presupuesto gratis
- `/albanil-alcala-de-guadaira` · Albañiles en Alcalá de Guadaíra verificados — Reseñas reales
- `/albanil-bellavista.html` · Albañil en Bellavista y La Palmera — Presupuesto gratis
- `/albanil-bormujos.html` · Albañil en Bormujos — Presupuesto gratis hoy
- `/albanil-camas.html` · Albañil en Camas — Presupuesto gratis hoy
- `/albanil-centro` · Albañiles en el Centro verificados — Reseñas reales
- `/albanil-cerro-amate` · Albañiles en Cerro-Amate verificados — Reseñas reales
- `/albanil-dos-hermanas` · Albañiles en Dos Hermanas verificados — Reseñas reales
- `/albanil-gelves.html` · Albañil en Gelves — Presupuesto gratis hoy
- `/albanil-la-rinconada.html` · Albañil en La Rinconada — Presupuesto gratis hoy
- `/albanil-los-remedios` · Albañiles en Los Remedios verificados — Reseñas reales
- `/albanil-macarena` · Albañiles en La Macarena verificados — Reseñas reales
- `/albanil-mairena-del-aljarafe` · Albañiles en Mairena del Aljarafe verificados — Reseñas reales
- `/albanil-nervion` · Albañiles en Nervión verificados — Reseñas reales
- `/albanil-norte.html` · Albañil en el Distrito Norte — Presupuesto gratis
- `/albanil-san-juan-de-aznalfarache.html` · Albañil en San Juan de Aznalfarache — Presupuesto gratis
- `/albanil-san-pablo` · Albañiles en San Pablo verificados — Reseñas reales
- `/albanil-sevilla-este.html` · Albañil en Sevilla Este — Presupuesto gratis hoy
- `/albanil-sevilla` · Albañiles y reformistas en Sevilla verificados — Reseñas reales de vecinos
- `/albanil-sur.html` · Albañil en el Distrito Sur — Presupuesto gratis
- `/albanil-tomares.html` · Albañil en Tomares — Presupuesto gratis hoy
- `/albanil-triana` · Albañiles en Triana verificados — Reseñas reales
- `/carpintero-alcala-de-guadaira.html` · Carpintero en Alcalá de Guadaíra — Presupuesto gratis
- `/carpintero-bellavista.html` · Carpintero en Bellavista y La Palmera — Presupuesto gratis
- `/carpintero-bormujos.html` · Carpintero en Bormujos — Presupuesto gratis hoy
- `/carpintero-camas.html` · Carpintero en Camas — Presupuesto gratis hoy
- `/carpintero-centro.html` · Carpintero en el Centro de Sevilla — Presupuesto gratis
- `/carpintero-cerro-amate.html` · Carpintero en Cerro-Amate — Presupuesto gratis
- `/carpintero-dos-hermanas.html` · Carpintero en Dos Hermanas — Presupuesto gratis
- `/carpintero-gelves.html` · Carpintero en Gelves — Presupuesto gratis hoy
- `/carpintero-la-rinconada.html` · Carpintero en La Rinconada — Presupuesto gratis
- `/carpintero-los-remedios.html` · Carpintero en Los Remedios — Presupuesto gratis
- `/carpintero-macarena.html` · Carpintero en La Macarena — Presupuesto gratis
- `/carpintero-mairena-del-aljarafe.html` · Carpintero en Mairena del Aljarafe — Presupuesto gratis
- `/carpintero-nervion.html` · Carpintero en Nervión — Presupuesto gratis hoy
- `/carpintero-norte.html` · Carpintero en el Distrito Norte — Presupuesto gratis
- `/carpintero-san-juan-de-aznalfarache.html` · Carpintero en San Juan de Aznalfarache — Presupuesto gratis
- `/carpintero-san-pablo.html` · Carpintero en San Pablo y Santa Justa — Presupuesto gratis
- `/carpintero-sevilla-este.html` · Carpintero en Sevilla Este — Presupuesto gratis
- `/carpintero-sevilla.html` · Carpinteros en Sevilla verificados — Presupuesto orientativo
- `/carpintero-sur.html` · Carpintero en el Distrito Sur — Presupuesto gratis
- `/carpintero-tomares.html` · Carpintero en Tomares — Presupuesto gratis hoy
- `/carpintero-triana.html` · Carpintero en Triana — Presupuesto gratis hoy
- `/cerrajero-alcala-de-guadaira` · Cerrajero en Alcalá de Guadaíra — Presupuesto gratis
- `/cerrajero-bellavista.html` · Cerrajero en Bellavista y La Palmera — Presupuesto gratis
- `/cerrajero-bormujos.html` · Cerrajero en Bormujos — Presupuesto gratis hoy
- `/cerrajero-camas.html` · Cerrajero en Camas — Presupuesto gratis hoy
- `/cerrajero-centro` · Cerrajero en el Centro de Sevilla — Presupuesto gratis
- `/cerrajero-cerro-amate` · Cerrajero en Cerro-Amate — Presupuesto gratis hoy
- `/cerrajero-dos-hermanas` · Cerrajero en Dos Hermanas — Presupuesto gratis
- `/cerrajero-gelves.html` · Cerrajero en Gelves — Presupuesto gratis hoy
- `/cerrajero-la-rinconada.html` · Cerrajero en La Rinconada — Presupuesto gratis
- `/cerrajero-los-remedios` · Cerrajero en Los Remedios — Presupuesto gratis
- `/cerrajero-macarena` · Cerrajero en La Macarena — Presupuesto gratis hoy
- `/cerrajero-mairena-del-aljarafe` · Cerrajero en Mairena del Aljarafe — Presupuesto gratis
- `/cerrajero-nervion` · Cerrajero en Nervión — Presupuesto gratis hoy
- `/cerrajero-norte.html` · Cerrajero en el Distrito Norte — Presupuesto gratis
- `/cerrajero-san-juan-de-aznalfarache.html` · Cerrajero en San Juan de Aznalfarache — Presupuesto gratis
- `/cerrajero-san-pablo` · Cerrajero en San Pablo y Santa Justa — Presupuesto gratis
- `/cerrajero-sevilla-este.html` · Cerrajero en Sevilla Este — Presupuesto gratis
- `/cerrajero-sevilla` · Cerrajero en Sevilla — Presupuesto gratis hoy
- `/cerrajero-sur.html` · Cerrajero en el Distrito Sur — Presupuesto gratis
- `/cerrajero-tomares.html` · Cerrajero en Tomares — Presupuesto gratis hoy
- `/cerrajero-triana` · Cerrajero en Triana — Presupuesto gratis hoy
- `/desatascos-alcala-de-guadaira.html` · Desatascos en Alcalá de Guadaíra — Presupuesto gratis
- `/desatascos-bellavista.html` · Desatascos en Bellavista y La Palmera — Presupuesto gratis
- `/desatascos-bormujos.html` · Desatascos en Bormujos — Presupuesto gratis hoy
- `/desatascos-camas.html` · Desatascos en Camas — Presupuesto gratis hoy
- `/desatascos-centro.html` · Desatascos en el Centro de Sevilla — Presupuesto gratis
- `/desatascos-cerro-amate.html` · Desatascos en Cerro-Amate — Presupuesto gratis
- `/desatascos-dos-hermanas.html` · Desatascos en Dos Hermanas — Presupuesto gratis
- `/desatascos-gelves.html` · Desatascos en Gelves — Presupuesto gratis hoy
- `/desatascos-la-rinconada.html` · Desatascos en La Rinconada — Presupuesto gratis
- `/desatascos-los-remedios.html` · Desatascos en Los Remedios — Presupuesto gratis
- `/desatascos-macarena.html` · Desatascos en La Macarena — Presupuesto gratis
- `/desatascos-mairena-del-aljarafe.html` · Desatascos en Mairena del Aljarafe — Presupuesto gratis
- `/desatascos-nervion.html` · Desatascos en Nervión — Presupuesto gratis hoy
- `/desatascos-norte.html` · Desatascos en el Distrito Norte — Presupuesto gratis
- `/desatascos-san-juan-de-aznalfarache.html` · Desatascos en San Juan de Aznalfarache — Presupuesto gratis
- `/desatascos-san-pablo.html` · Desatascos en San Pablo y Santa Justa — Presupuesto gratis
- `/desatascos-sur.html` · Desatascos en el Distrito Sur — Presupuesto gratis
- `/desatascos-tomares.html` · Desatascos en Tomares — Presupuesto gratis hoy
- `/desatascos-triana.html` · Desatascos en Triana — Presupuesto gratis hoy
- `/electricista-alcala-de-guadaira` · Electricistas en Alcalá de Guadaíra verificados — Reseñas reales
- `/electricista-bellavista.html` · Electricista en Bellavista y La Palmera — Presupuesto gratis
- `/electricista-bormujos.html` · Electricista en Bormujos — Presupuesto gratis hoy
- `/electricista-camas.html` · Electricista en Camas — Presupuesto gratis hoy
- `/electricista-centro` · Electricistas en el Centro verificados — Reseñas reales
- `/electricista-cerro-amate` · Electricistas en Cerro-Amate verificados — Reseñas reales
- `/electricista-dos-hermanas` · Electricistas en Dos Hermanas verificados — Reseñas reales
- `/electricista-gelves.html` · Electricista en Gelves — Presupuesto gratis hoy
- `/electricista-la-rinconada.html` · Electricista en La Rinconada — Presupuesto gratis
- `/electricista-los-remedios` · Electricistas en Los Remedios verificados — Reseñas reales
- `/electricista-macarena` · Electricistas en La Macarena verificados — Reseñas reales
- `/electricista-mairena-del-aljarafe` · Electricistas en Mairena del Aljarafe verificados — Reseñas reales
- `/electricista-nervion` · Electricistas en Nervión verificados — Reseñas reales
- `/electricista-norte.html` · Electricista en el Distrito Norte — Presupuesto gratis
- `/electricista-san-juan-de-aznalfarache.html` · Electricista en San Juan de Aznalfarache — Presupuesto gratis
- `/electricista-san-pablo` · Electricistas en San Pablo verificados — Reseñas reales
- `/electricista-sevilla-este.html` · Electricista en Sevilla Este — Presupuesto gratis
- `/electricista-sevilla` · Electricistas en Sevilla verificados — Te llaman en minutos
- `/electricista-sur.html` · Electricista en el Distrito Sur — Presupuesto gratis
- `/electricista-tomares.html` · Electricista en Tomares — Presupuesto gratis hoy
- `/electricista-triana` · Electricistas en Triana verificados — Reseñas reales
- `/electricista-urgente-sevilla` · Electricista urgente 24h en Sevilla: qué cobran y cuándo llamar
- `/fontanero-24-horas-sevilla.html` · Fontanero 24 horas en Sevilla: llame a cualquier hora · → oy_lead_contacto
- `/fontanero-alcala-de-guadaira` · Fontaneros en Alcalá de Guadaíra verificados — Reseñas reales
- `/fontanero-bellavista.html` · Fontanero en Bellavista y La Palmera — Presupuesto gratis
- `/fontanero-bormujos.html` · Fontanero en Bormujos — Presupuesto gratis hoy
- `/fontanero-camas.html` · Fontanero en Camas — Presupuesto gratis hoy
- `/fontanero-centro` · Fontaneros en el Centro verificados — Reseñas reales
- `/fontanero-cerro-amate` · Fontaneros en Cerro-Amate verificados — Reseñas reales
- `/fontanero-gelves.html` · Fontanero en Gelves — Presupuesto gratis hoy
- `/fontanero-granada.html` · Fontanero en Granada — urgencias hoy y precio orientativo
- `/fontanero-la-rinconada.html` · Fontanero en La Rinconada — Presupuesto gratis
- `/fontanero-los-remedios` · Fontaneros en Los Remedios verificados — Reseñas reales
- `/fontanero-macarena` · Fontaneros en La Macarena verificados — Reseñas reales
- `/fontanero-mairena-del-aljarafe` · Fontaneros en Mairena del Aljarafe verificados — Reseñas reales
- `/fontanero-malaga.html` · Fontaneros en Málaga verificados — Presupuesto orientativo
- `/fontanero-nervion` · Fontaneros en Nervión verificados — Reseñas reales
- `/fontanero-norte.html` · Fontanero en el Distrito Norte — Presupuesto gratis
- `/fontanero-san-juan-de-aznalfarache.html` · Fontanero en San Juan de Aznalfarache — Presupuesto gratis
- `/fontanero-san-pablo` · Fontaneros en San Pablo verificados — Reseñas reales
- `/fontanero-sur.html` · Fontanero en el Distrito Sur — Presupuesto gratis
- `/fontanero-tomares.html` · Fontanero en Tomares — Presupuesto gratis hoy
- `/fontanero-triana` · Fontaneros en Triana verificados — Reseñas reales
- `/jardinero-alcala-de-guadaira.html` · Jardinero en Alcalá de Guadaíra — Presupuesto gratis
- `/jardinero-bellavista.html` · Jardinero en Bellavista y La Palmera — Presupuesto gratis
- `/jardinero-bormujos.html` · Jardinero en Bormujos — Presupuesto gratis hoy
- `/jardinero-camas.html` · Jardinero en Camas — Presupuesto gratis hoy
- `/jardinero-centro.html` · Jardinero en el Centro de Sevilla — Presupuesto gratis
- `/jardinero-cerro-amate.html` · Jardinero en Cerro-Amate — Presupuesto gratis hoy
- `/jardinero-dos-hermanas.html` · Jardinero en Dos Hermanas — Presupuesto gratis
- `/jardinero-gelves.html` · Jardinero en Gelves — Presupuesto gratis hoy
- `/jardinero-la-rinconada.html` · Jardinero en La Rinconada — Presupuesto gratis
- `/jardinero-los-remedios.html` · Jardinero en Los Remedios — Presupuesto gratis
- `/jardinero-macarena.html` · Jardinero en La Macarena — Presupuesto gratis hoy
- `/jardinero-mairena-del-aljarafe.html` · Jardinero en Mairena del Aljarafe — Presupuesto gratis
- `/jardinero-nervion.html` · Jardinero en Nervión — Presupuesto gratis hoy
- `/jardinero-norte.html` · Jardinero en el Distrito Norte — Presupuesto gratis
- `/jardinero-san-juan-de-aznalfarache.html` · Jardinero en San Juan de Aznalfarache — Presupuesto gratis
- `/jardinero-san-pablo.html` · Jardinero en San Pablo y Santa Justa — Presupuesto gratis
- `/jardinero-sevilla-este.html` · Jardinero en Sevilla Este — Presupuesto gratis
- `/jardinero-sevilla.html` · Jardinero en Sevilla — Presupuesto gratis hoy
- `/jardinero-sur.html` · Jardinero en el Distrito Sur — Presupuesto gratis
- `/jardinero-tomares.html` · Jardinero en Tomares — Presupuesto gratis hoy
- `/jardinero-triana.html` · Jardinero en Triana — Presupuesto gratis hoy
- `/limpieza-alcala-de-guadaira.html` · Limpieza en Alcalá de Guadaíra — Presupuesto gratis
- `/limpieza-bellavista.html` · Limpieza en Bellavista y La Palmera — Presupuesto gratis
- `/limpieza-bormujos.html` · Limpieza en Bormujos — Presupuesto gratis hoy
- `/limpieza-camas.html` · Limpieza en Camas — Presupuesto gratis hoy
- `/limpieza-centro.html` · Limpieza en el Centro de Sevilla — Presupuesto gratis
- `/limpieza-cerro-amate.html` · Limpieza en Cerro-Amate — Presupuesto gratis hoy
- `/limpieza-dos-hermanas.html` · Limpieza en Dos Hermanas — Presupuesto gratis hoy
- `/limpieza-gelves.html` · Limpieza en Gelves — Presupuesto gratis hoy
- `/limpieza-la-rinconada.html` · Limpieza en La Rinconada — Presupuesto gratis hoy
- `/limpieza-los-remedios.html` · Limpieza en Los Remedios — Presupuesto gratis hoy
- `/limpieza-macarena.html` · Limpieza en La Macarena — Presupuesto gratis hoy
- `/limpieza-mairena-del-aljarafe.html` · Limpieza en Mairena del Aljarafe — Presupuesto gratis
- `/limpieza-nervion.html` · Limpieza en Nervión — Presupuesto gratis hoy
- `/limpieza-norte.html` · Limpieza en el Distrito Norte — Presupuesto gratis
- `/limpieza-san-juan-de-aznalfarache.html` · Limpieza en San Juan de Aznalfarache — Presupuesto gratis
- `/limpieza-san-pablo.html` · Limpieza en San Pablo y Santa Justa — Presupuesto gratis
- `/limpieza-sevilla-este.html` · Limpieza en Sevilla Este — Presupuesto gratis hoy
- `/limpieza-sevilla` · Limpieza a domicilio en Sevilla verificados — Reseñas reales de vecinos
- `/limpieza-sur.html` · Limpieza en el Distrito Sur — Presupuesto gratis
- `/limpieza-tomares.html` · Limpieza en Tomares — Presupuesto gratis hoy
- `/limpieza-triana.html` · Limpieza en Triana — Presupuesto gratis hoy
- `/manitas-alcala-de-guadaira.html` · Manitas a domicilio en Alcalá de Guadaíra — Presupuesto gratis
- `/manitas-bellavista.html` · Manitas a domicilio en Bellavista y La Palmera — Presupuesto gratis
- `/manitas-bormujos.html` · Manitas a domicilio en Bormujos — Presupuesto gratis
- `/manitas-camas.html` · Manitas a domicilio en Camas — Presupuesto gratis
- `/manitas-centro.html` · Manitas a domicilio en el Centro de Sevilla — Presupuesto gratis
- `/manitas-cerro-amate.html` · Manitas a domicilio en Cerro-Amate — Presupuesto gratis
- `/manitas-dos-hermanas.html` · Manitas a domicilio en Dos Hermanas — Presupuesto gratis
- `/manitas-gelves.html` · Manitas a domicilio en Gelves — Presupuesto gratis
- `/manitas-la-rinconada.html` · Manitas a domicilio en La Rinconada — Presupuesto gratis
- `/manitas-los-remedios.html` · Manitas a domicilio en Los Remedios — Presupuesto gratis
- `/manitas-macarena.html` · Manitas a domicilio en La Macarena — Presupuesto gratis
- `/manitas-mairena-del-aljarafe.html` · Manitas a domicilio en Mairena del Aljarafe — Presupuesto gratis
- `/manitas-nervion.html` · Manitas a domicilio en Nervión — Presupuesto gratis
- `/manitas-norte.html` · Manitas a domicilio en el Distrito Norte — Presupuesto gratis
- `/manitas-san-juan-de-aznalfarache.html` · Manitas a domicilio en San Juan de Aznalfarache — Presupuesto gratis
- `/manitas-san-pablo.html` · Manitas a domicilio en San Pablo y Santa Justa — Presupuesto gratis
- `/manitas-sevilla-este.html` · Manitas a domicilio en Sevilla Este — Presupuesto gratis
- `/manitas-sevilla.html` · Manitas a domicilio en Sevilla — Presupuesto gratis
- `/manitas-sur.html` · Manitas a domicilio en el Distrito Sur — Presupuesto gratis
- `/manitas-tomares.html` · Manitas a domicilio en Tomares — Presupuesto gratis
- `/manitas-triana.html` · Manitas a domicilio en Triana — Presupuesto gratis
- `/pintor-alcala-de-guadaira` · Pintores en Alcalá de Guadaíra: precio orientativo y presupuesto gratis · → oy_lead_contacto
- `/pintor-bellavista` · Pintor en Bellavista y La Palmera — Presupuesto gratis
- `/pintor-bormujos` · Pintores en Bormujos: precio orientativo y presupuesto gratis · → oy_lead_contacto
- `/pintor-camas` · Pintores en Camas: precio orientativo y presupuesto gratis · → oy_lead_contacto
- `/pintor-centro` · Pintores en el Centro verificados — Reseñas reales
- `/pintor-cerro-amate` · Pintores en Cerro-Amate verificados — Reseñas reales
- `/pintor-dos-hermanas` · Pintores en Dos Hermanas: precio orientativo y presupuesto gratis · → oy_lead_contacto
- `/pintor-gelves` · Pintores en Gelves: precio orientativo y presupuesto gratis · → oy_lead_contacto
- `/pintor-la-rinconada` · Pintores en La Rinconada: precio orientativo y presupuesto gratis · → oy_lead_contacto
- `/pintor-los-remedios` · Pintores en Los Remedios verificados — Reseñas reales
- `/pintor-macarena` · Pintores en La Macarena verificados — Reseñas reales
- `/pintor-mairena-del-aljarafe` · Pintores en Mairena del Aljarafe: precio orientativo y presupuesto gratis · → oy_lead_contacto
- `/pintor-nervion` · Pintores en Nervión verificados — Reseñas reales
- `/pintor-norte` · Pintor en el Distrito Norte — Presupuesto gratis
- `/pintor-san-juan-de-aznalfarache` · Pintores en San Juan de Aznalfarache: precio orientativo y presupuesto gratis · → oy_lead_contacto
- `/pintor-san-pablo` · Pintores en San Pablo verificados — Reseñas reales
- `/pintor-sevilla-este` · Pintor en Sevilla Este — Presupuesto gratis hoy
- `/pintor-sevilla` · Empresa de pintores en Sevilla: compara y pide presupuesto · → oy_lead_contacto
- `/pintor-sur` · Pintor en el Distrito Sur — Presupuesto gratis
- `/pintor-tomares` · Pintores en Tomares: precio orientativo y presupuesto gratis · → oy_lead_contacto
- `/pintor-triana` · Pintores en Triana verificados — Reseñas reales
- `/reformas-alcala-de-guadaira.html` · Reformas en Alcalá de Guadaíra — Presupuesto gratis
- `/reformas-bellavista.html` · Reformas en Bellavista y La Palmera — Presupuesto gratis
- `/reformas-bormujos.html` · Reformas en Bormujos — Presupuesto gratis hoy
- `/reformas-camas.html` · Reformas en Camas — Presupuesto gratis hoy
- `/reformas-centro.html` · Reformas en el Centro de Sevilla — Presupuesto gratis
- `/reformas-cerro-amate.html` · Reformas en Cerro-Amate — Presupuesto gratis hoy
- `/reformas-dos-hermanas.html` · Reformas en Dos Hermanas — Presupuesto gratis hoy
- `/reformas-gelves.html` · Reformas en Gelves — Presupuesto gratis hoy
- `/reformas-la-rinconada.html` · Reformas en La Rinconada — Presupuesto gratis hoy
- `/reformas-los-remedios.html` · Reformas en Los Remedios — Presupuesto gratis hoy
- `/reformas-macarena.html` · Reformas en La Macarena — Presupuesto gratis hoy
- `/reformas-mairena-del-aljarafe.html` · Reformas en Mairena del Aljarafe — Presupuesto gratis
- `/reformas-nervion.html` · Reformas en Nervión — Presupuesto gratis hoy
- `/reformas-norte.html` · Reformas en el Distrito Norte — Presupuesto gratis
- `/reformas-san-juan-de-aznalfarache.html` · Reformas en San Juan de Aznalfarache — Presupuesto gratis
- `/reformas-san-pablo.html` · Reformas en San Pablo y Santa Justa — Presupuesto gratis
- `/reformas-sevilla-este.html` · Reformas en Sevilla Este — Presupuesto gratis hoy
- `/reformas-sevilla` · Reformas en Sevilla — Presupuesto orientativo
- `/reformas-sur.html` · Reformas en el Distrito Sur — Presupuesto gratis
- `/reformas-tomares.html` · Reformas en Tomares — Presupuesto gratis hoy
- `/reformas-triana.html` · Reformas en Triana — Presupuesto gratis hoy

### Reformas en Sevilla (SEO) (52)

- `/abrir-cocina-salon-sevilla` · Abrir la cocina al salón en Sevilla | Presupuesto gratis
- `/adaptar-local-normativa-sevilla` · Adaptar local a normativa en Sevilla | Licencia de apertura
- `/aislamiento-termico-sevilla` · Aislamiento térmico en Sevilla | Ahorra en aire y calefacción
- `/alicatado-solado-sevilla` · Alicatado y solado en Sevilla | Azulejos y suelo
- `/ampliar-habitacion-sevilla` · Ampliar una habitación en Sevilla | Redistribución
- `/armarios-empotrados-sevilla` · Armarios empotrados a medida en Sevilla | Presupuesto gratis
- `/cambiar-banera-por-ducha-precio-sevilla` · Cambiar la bañera por ducha en Sevilla: precio 2026
- `/cambio-banera-por-ducha-sevilla` · Cambio de bañera por ducha en Sevilla | En 1-2 días
- `/cambio-fontaneria-tuberias-sevilla` · Cambio de fontanería y tuberías en Sevilla | Presupuesto gratis
- `/cambio-puertas-interiores-sevilla` · Cambio de puertas interiores en Sevilla | Presupuesto gratis
- `/cambio-suelo-tarima-sevilla` · Cambio de suelo y tarima en Sevilla | Presupuesto gratis
- `/cambio-ventanas-sevilla` · Cambio de ventanas en Sevilla | Aislamiento y ruido
- `/cerramiento-terraza-sevilla` · Cerramiento de terraza en Sevilla | Aluminio y cristal
- `/climatizacion-sevilla` · Climatización en Sevilla verificados — Reseñas reales de vecinos
- `/dividir-piso-dos-sevilla` · Dividir un piso en dos viviendas en Sevilla | Presupuesto
- `/home-staging-sevilla` · Home staging en Sevilla | Prepara tu piso para vender
- `/impermeabilizacion-azotea-sevilla` · Impermeabilización de azotea en Sevilla | Fin de las goteras
- `/instalacion-aire-acondicionado-sevilla` · Instalación de aire acondicionado en Sevilla | Presupuesto
- `/microcemento-sevilla` · Microcemento en Sevilla | Suelos y paredes continuos
- `/pintura-vivienda-sevilla` · Pintura de vivienda en Sevilla | Presupuesto gratis en 24h
- `/pladur-falsos-techos-sevilla` · Pladur y falsos techos en Sevilla | Presupuesto gratis
- `/quitar-gotele-sevilla` · Quitar gotelé en Sevilla: precio orientativo y presupuesto · → oy_lead_contacto
- `/reforma-bano-personas-mayores-sevilla` · Reforma de baño para personas mayores en Sevilla | Accesible
- `/reforma-bano-sevilla` · Reforma de baño en Sevilla | Presupuesto gratis en 24h
- `/reforma-bar-restaurante-sevilla` · Reforma de bar o restaurante en Sevilla | Presupuesto
- `/reforma-casa-patio-sevilla` · Reforma de casa con patio en Sevilla | Estilo andaluz
- `/reforma-chalet-unifamiliar-sevilla` · Reforma de chalet unifamiliar en Sevilla | Presupuesto
- `/reforma-clinica-consulta-sevilla` · Reforma de clínica o consulta en Sevilla | Presupuesto
- `/reforma-cocina-pequena-sevilla` · Reforma de cocina pequeña en Sevilla | Aprovecha el espacio
- `/reforma-cocina-sevilla` · Reforma de cocina en Sevilla | Presupuesto gratis en 24h
- `/reforma-dormitorio-sevilla` · Reforma de dormitorio en Sevilla | Presupuesto gratis
- `/reforma-electrica-vivienda-sevilla` · Reforma eléctrica de vivienda en Sevilla | Boletín
- `/reforma-escalera-sevilla` · Reforma de escalera en Sevilla | Interior y comunidad
- `/reforma-fachada-comunidad-sevilla` · Reforma de fachada de comunidad en Sevilla | Presupuesto
- `/reforma-garaje-sevilla` · Reforma de garaje en Sevilla | Suelo y puerta
- `/reforma-habitacion-juvenil-sevilla` · Reforma de habitación juvenil en Sevilla | Presupuesto
- `/reforma-integral-piso-sevilla` · Reforma integral de piso en Sevilla | Presupuesto gratis
- `/reforma-lavadero-trastero-sevilla` · Reforma de lavadero y trastero en Sevilla | Presupuesto
- `/reforma-llave-en-mano-inversores-sevilla` · Reforma llave en mano para inversores en Sevilla
- `/reforma-local-comercial-sevilla` · Reforma de local comercial en Sevilla | Presupuesto
- `/reforma-local-vivienda-sevilla` · Reforma de local a vivienda en Sevilla | Cambio de uso
- `/reforma-oficina-sevilla` · Reforma de oficina en Sevilla | Espacio de trabajo
- `/reforma-pasillo-entrada-sevilla` · Reforma de pasillo y entrada en Sevilla | Presupuesto
- `/reforma-patio-andaluz-sevilla` · Reforma de patio andaluz en Sevilla | Estilo tradicional
- `/reforma-peluqueria-estetica-sevilla` · Reforma de peluquería o estética en Sevilla | Presupuesto
- `/reforma-piso-airbnb-sevilla` · Reforma de piso para Airbnb en Sevilla | Presupuesto
- `/reforma-piso-alquiler-sevilla` · Reforma de piso para alquiler en Sevilla | Presupuesto
- `/reforma-piso-antiguo-casco-sevilla` · Reforma de piso antiguo en el Casco de Sevilla | Presupuesto
- `/reforma-salon-sevilla` · Reforma de salón en Sevilla | Presupuesto gratis
- `/reforma-sotano-sevilla` · Reforma de sótano en Sevilla | Aprovecha el espacio
- `/reforma-terraza-sevilla` · Reforma de terraza en Sevilla | Presupuesto gratis
- `/rehabilitacion-portal-sevilla` · Rehabilitación de portal en Sevilla | Presupuesto para comunidades

### Precios y calculadoras (SEO) (27)

- `/cuanta-pintura-necesito-calculadora` · Calculadora de pintura: ¿cuántos litros necesito? 2026
- `/cuanto-consume-mi-casa-calculadora` · Calculadora de potencia eléctrica: ¿cuánta necesito en casa? 2026
- `/cuanto-cuesta-reforma-piso-calculadora` · Calculadora de reforma: ¿cuánto cuesta reformar un piso? 2026
- `/cuanto-dura-una-reforma-plazos` · ¿Cuánto dura una reforma? Plazos realistas 2026
- `/cuanto-gasto-agua-factura-calculadora` · Calculadora de consumo de agua: ¿cuánto gasta tu hogar? 2026
- `/precio-cambiar-bombilla-led-halogeno` · ¿Cuánto ahorras cambiando a bombillas LED? Calculadora 2026
- `/precio-cambiar-suelo-sevilla` · ¿Cuánto cuesta cambiar el suelo en Sevilla? Precio por m² 2026
- `/precio-cambiar-termo-sevilla` · ¿Cuánto cuesta cambiar un termo en Sevilla? Precio 2026
- `/precio-cuadro-electrico-sevilla` · ¿Cuánto cuesta cambiar el cuadro eléctrico en Sevilla? Precio 2026
- `/precio-desatasco-sevilla` · ¿Cuánto cuesta un desatasco en Sevilla? Precio 2026
- `/precio-electricista-sevilla` · ¿Cuánto cuesta un electricista en Sevilla? Calculadora de precios 2026
- `/precio-fontanero-sevilla` · ¿Cuánto cuesta un fontanero en Sevilla? Calculadora de precios 2026
- `/precio-fuga-agua-sevilla` · ¿Cuánto cuesta reparar una fuga de agua en Sevilla? Precio 2026
- `/precio-instalacion-electrica-piso-sevilla` · Precio de renovar la instalación eléctrica de un piso en Sevilla 2026
- `/precio-instalacion-fontaneria-piso-sevilla` · Precio de renovar la fontanería de un piso en Sevilla 2026
- `/precio-pintar-fachada-sevilla` · ¿Cuánto cuesta pintar una fachada en Sevilla? Precio 2026
- `/precio-pintar-habitacion-sevilla` · ¿Cuánto cuesta pintar una habitación en Sevilla? Precio 2026
- `/precio-pintar-local-comercial-sevilla` · ¿Cuánto cuesta pintar un local comercial en Sevilla? Precio 2026
- `/precio-pintar-piso-sevilla` · ¿Cuánto cuesta pintar un piso en Sevilla? Calcula tu precio · → oy_lead_contacto
- `/precio-pintor-sevilla` · ¿Cuánto cuesta pintar un piso en Sevilla? Calculadora de precios 2026
- `/precio-punto-luz-enchufe-sevilla` · Precio de instalar un enchufe o punto de luz en Sevilla 2026
- `/precio-quitar-gotele-sevilla` · ¿Cuánto cuesta quitar el gotelé en Sevilla? Precio 2026
- `/precio-reforma-bano-sevilla` · ¿Cuánto cuesta reformar un baño en Sevilla? Precio 2026
- `/precio-reforma-cocina-sevilla` · ¿Cuánto cuesta reformar una cocina en Sevilla? Precio 2026
- `/precio-reforma-integral-sevilla` · ¿Cuánto cuesta una reforma integral en Sevilla? Precio por m² 2026
- `/precio-reforma-sevilla` · ¿Cuánto cuesta una reforma en Sevilla? Calculadora de precios 2026
- `/precio-tirar-tabique-sevilla` · ¿Cuánto cuesta tirar un tabique en Sevilla? Precio 2026

### Guías y dudas (SEO) (17)

- `/boletin-electrico-sevilla` · Boletín eléctrico (CIE) en Sevilla: qué es, precio y trámite 2026
- `/checklist-antes-de-contratar-fontanero` · Checklist antes de contratar un fontanero en Sevilla 2026
- `/checklist-antes-de-contratar-pintor` · Checklist antes de contratar un pintor en Sevilla 2026
- `/checklist-antes-de-contratar-reforma` · Checklist antes de contratar una reforma en Sevilla 2026
- `/como-comparar-presupuestos-de-reforma` · Cómo comparar presupuestos de reforma (peras con peras) 2026
- `/como-cortar-el-agua-en-casa-guia` · Cómo cortar el agua en casa: llave de paso paso a paso 2026
- `/como-preparar-pared-antes-de-pintar` · Cómo preparar la pared antes de pintar: guía paso a paso 2026
- `/errores-comunes-al-reformar` · Los 7 errores más comunes al reformar (y cómo evitarlos) 2026
- `/licencia-de-obra-sevilla-cuando-necesito` · ¿Necesito licencia de obra en Sevilla? Obra menor o mayor 2026
- `/pintar-yo-mismo-o-contratar-pintor` · ¿Pintar yo mismo o contratar un pintor? Comparativa 2026
- `/por-que-baja-poco-la-presion-del-agua` · ¿Por qué baja la presión del agua? Causas y soluciones 2026
- `/por-que-saltan-los-plomos-sevilla` · ¿Por qué saltan los plomos? Diagnóstico rápido y soluciones 2026
- `/por-que-se-va-la-luz-en-casa` · ¿Por qué se va la luz en casa? Qué hacer paso a paso 2026
- `/que-tipo-de-pintura-elegir-guia` · Qué tipo de pintura elegir para cada estancia: guía 2026
- `/reforma-piso-para-alquilar-rentabilidad` · ¿Reformar un piso para alquilar es rentable? Calculadora 2026
- `/reforma-por-fases-o-integral` · ¿Reforma por fases o integral? Qué sale a cuenta 2026
- `/tengo-una-fuga-oculta-diagnostico` · ¿Tengo una fuga de agua oculta? Diagnóstico y cómo detectarla 2026

### Alternativas a la competencia (SEO) (5)

- `/alternativa-cronoshare-sevilla` · Alternativa a Cronoshare para Profesionales en Sevilla
- `/alternativa-habitissimo-sevilla` · Alternativa a Habitissimo para Profesionales en Sevilla
- `/alternativa-webel-sevilla` · Alternativa a Webel para Profesionales en Sevilla
- `/alternativa-wolly-sevilla` · Alternativa a Wolly para Autónomos en Sevilla
- `/alternativa-zaask-sevilla` · Alternativa a Zaask para Profesionales en Sevilla

### Otras (1)

- `/pintar-piso-vacio-o-amueblado` · Pintar el piso vacío o amueblado: cuánto cambia el precio 2026
<!-- INDICE:FIN -->
