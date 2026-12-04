# Guía para Claude: app del Dr. Luis Vieras

Sitio estático (HTML, CSS y JavaScript sin build) que funciona como PWA y se abre desde un QR. Es la cara pública del Dr. Luis Vieras, anestesiólogo y especialista en medicina intervencionista del dolor en Antofagasta. Lo usan pacientes adultos y mayores desde el celular. Lea `LEEME.md` para publicar y regenerar el QR.

## Reglas técnicas (no romper)
- Sin frameworks ni paso de construcción. No migrar a React salvo que el Dr. Vieras lo pida.
- Las librerías se guardan **dentro del repositorio** (carpeta `vendor/`), igual que la tipografía en `fonts/`. No cargar nada desde CDN ni servidores externos: la app debe funcionar sin conexión y sin cookies, formularios ni analítica.
- Toda librería o archivo nuevo debe agregarse a la lista `ARCHIVOS` de `sw.js`, y se sube el número de versión `V` en ese archivo para que los celulares se actualicen.
- Los datos de contacto, lugares, teléfonos y URL se editan solo en `config.js`.
- Se publica con GitHub Pages desde la rama `claude/zen-dijkstra-2rsb8v`, carpeta raíz. Un cambio subido a esa rama queda en vivo: mostrar el resultado al Dr. Vieras antes de subirlo.
- Rendimiento: imágenes en `.webp`, sin librerías pesadas. Páginas rápidas en celulares de gama media.

## Identidad visual (ya definida en `styles.css`, variables en `:root`)
- Colores (manual de marca): blanco, texto `#224968`, turquesa `#24B4B1` en el botón principal y detalles, azul `#488BC9` en degradados y en el arco de la portada. Para texto pequeño se usan versiones más oscuras (`--azul`, `--cian-osc`) que cumplen contraste AA. Si la paleta cambia, el comentario al inicio de `styles.css` es la fuente de verdad.
- Tipografía: Montserrat (800 en títulos, 400/500 en texto).
- Motivos: arco azul con olas, franja con olas, foto del doctor recortada y el logo del brand book. Se quitaron los símbolos de electrocardiograma: no volver a ponerlos.
- Tono: sobrio y cercano. Una consulta médica seria, sin exageraciones.

## Herramientas de diseño autorizadas
Usar con criterio, para mejorar sin recargar:
- **Motion** (animaciones): entradas suaves de secciones y tarjetas, respuesta al toque en botones. Duraciones cortas.
- **Lucide** (íconos): copiar solo los SVG necesarios, no la librería completa.
- **Tailwind CSS**: no instalar. Se mantiene el CSS propio en `styles.css`. Si se quiere Tailwind, debe generarse una hoja ya compilada y guardada en el repositorio.
- **Lottie**: solo para micro-animaciones pequeñas (por ejemplo, un check de confirmación).
- Magic UI y Aceternity UI: ideas de efectos visuales; adaptar a CSS propio, nada espectacular en una app médica.
- shadcn/ui requiere React: no aplica a esta app.

## Criterios de diseño
1. Primero celular: botones grandes (mínimo 48 px de alto), texto legible (mínimo 17 px), buen contraste. Pensar en pacientes mayores.
2. La acción principal, agendar por WhatsApp, siempre a la vista.
3. Lo innovador viene de detalles propios de la marca (olas, pulso, arco, microanimaciones) y no de efectos genéricos.
4. Respetar `prefers-reduced-motion`: toda animación debe poder desactivarse.
5. Accesibilidad: foco visible, `alt` en imágenes, etiquetas para lectores de pantalla, semántica HTML correcta.
6. Lenguaje de comunicación médica responsable: no prometer curas ni resultados, no usar testimonios ni «antes y después». Los textos clínicos nuevos se dejan en `TEXTOS-PARA-REVISAR.md` para revisión del doctor.

## Flujo de trabajo
1. Proponer el cambio de diseño y mostrar una vista previa (captura o página de prueba).
2. Esperar la aprobación del Dr. Vieras.
3. Aplicar, actualizar `sw.js` y subir.
4. Revisar la app en tamaño de celular (360 px de ancho) antes de dar el trabajo por terminado.

## Quién es el usuario
El Dr. Vieras no es programador. Explicar en lenguaje sencillo y con pasos concretos, sin jerga técnica.
