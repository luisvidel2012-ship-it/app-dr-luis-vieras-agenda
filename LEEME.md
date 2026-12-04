# App del Dr. Luis Vieras (PWA + QR)

Sitio estático (HTML/CSS/JS). Sin cookies, sin formularios, sin analítica. Se edita **solo `config.js`** para cambiar lugares, orden, teléfonos, WhatsApp y URL.

## Publicar (GitHub Pages, gratis)
1. En GitHub: repositorio → **Settings → Pages**.
2. *Source*: «Deploy from a branch», rama `claude/zen-dijkstra-2rsb8v` (la rama principal actual del repositorio), carpeta `/ (root)`. Guardar.
3. En 1–2 minutos queda en `https://<usuario>.github.io/app-dr-luis-vieras-agenda/`.
4. Si la URL final es distinta (dominio propio, Netlify, Cloudflare Pages): cámbiela en `config.js` (`urlSitio`) y en `index.html` (`og:image`), y regenere el QR (abajo).
*Netlify / Cloudflare Pages:* arrastre la carpeta completa al panel «Deploy».

## Regenerar el QR
```bash
pip install segno
python3 tools/generar_qr.py https://SU-URL-FINAL/
npm i playwright && node tools/render_impresion.js   # PNG y PDF de tarjeta 9×5 cm y afiche A4
```
Archivos en `qr/`: `qr-azul-marino.svg/.png`, `qr-negro.png`, `tarjeta-9x5.pdf/.png`, `afiche-A4.pdf/.png`. Todos con corrección de errores alta (H), margen y `?utm_source=qr`.

## Métrica (opcional)
Solo un contador anónimo sin cookies (Plausible o Cloudflare Web Analytics): se agrega una línea `<script>` en `index.html`. No identifica personas.

## Pendientes antes de publicar
- [ ] **Foto**: guardar como `img/doctor.jpg` (vertical 4:5, scrubs azules). Hoy se ve una silueta de reemplazo. Subir también una versión para `img/og.jpg` (1200×630) con la foto.
- [ ] **URL final** del sitio (el QR actual apunta a la URL supuesta de GitHub Pages).
- [ ] **Centro Médico Magallanes**: día y horario del Dr. (`dia` en `config.js`; hoy dice «consulte al agendar»).
- [ ] Confirmar **cómo se presenta el título** de anestesiólogo según su registro en Superintendencia de Salud.
- [ ] Verificar **N.º de prestador individual** (436839) y el **enlace de consulta pública** (`urlSuperSalud`).
- [ ] Confirmar cada **procedimiento** de la lista y revisar los textos de **Preguntas frecuentes** (son redacción nueva, sobria; reemplazar por los textos ya revisados de su web).
- [ ] Probar los botones desde un teléfono real (WhatsApp, llamar, Cómo llegar).
- [ ] Confirmar teléfonos: Austral fijo 55 242 5659; Bupa 600 712 0020 y 55 323 0905 (se asumió código 55 de Antofagasta).
- [ ] Tipografía y colores salen de la paleta del prompt; **no se pudo comparar con las láminas** (no se adjuntaron). Ajustar variables en `styles.css` (`:root`).
