#!/usr/bin/env python3
"""Genera el QR (SVG + PNG) y las láminas de impresión.
Uso:  pip install segno
      python3 tools/generar_qr.py https://SU-SITIO.web.app/
Luego, para PNG/PDF de impresión:  node tools/render_impresion.js
"""
import sys, pathlib, re, segno
raiz = pathlib.Path(__file__).resolve().parent.parent
url = sys.argv[1] if len(sys.argv) > 1 else re.search(r'urlSitio:\s*"([^"]+)"', (raiz/"config.js").read_text()).group(1)
url = url.split("?")[0] + "?utm_source=qr"
out = raiz/"qr"; out.mkdir(exist_ok=True)
qr = segno.make(url, error="h", micro=False)
marino = "#0B2A5B"
qr.save(out/"qr-azul-marino.svg", scale=10, border=4, dark=marino, light="#ffffff")
qr.save(out/"qr-azul-marino.png", scale=40, border=4, dark=marino, light="#ffffff")
qr.save(out/"qr-negro.png", scale=40, border=4, dark="#000000", light="#ffffff")
svg = (out/"qr-azul-marino.svg").read_text()
svg = svg[svg.index("<svg"):]
w, h = qr.symbol_size(scale=10, border=4)
svg = re.sub(r'<svg ([^>]*?)width="[^"]*" height="[^"]*"', rf'<svg \1viewBox="0 0 {w} {h}"', svg, count=1)
texto = "Escanee para conocer los tratamientos y agendar"
fuente = "@font-face{font-family:M;font-weight:100 900;src:url('../fonts/montserrat-latin.woff2')}"
base = f"<!doctype html><meta charset=utf-8><style>{fuente}*{{margin:0;box-sizing:border-box}}body{{font-family:M,sans-serif;color:{marino}}}svg{{display:block;width:100%;height:auto}}"
(out/"tarjeta-9x5.html").write_text(base + f"""@page{{size:90mm 50mm;margin:0}}
.c{{width:90mm;height:50mm;display:flex;align-items:center;gap:4mm;padding:4mm 5mm;background:#fff}}
.q{{width:38mm;flex:none}}.t b{{display:block;font-size:13pt;font-weight:800;line-height:1.1}}.t small{{display:block;font-size:6.5pt;margin:1mm 0 2.5mm;font-weight:600}}.t p{{font-size:8pt;font-weight:700;line-height:1.25;border-top:.5mm solid #22C7E8;padding-top:2mm}}</style>
<div class=c><div class=q>{svg}</div><div class=t><img src="../img/logo-icono.webp" style="height:11mm;display:block;margin-bottom:1.5mm"><b>Dr. Luis Vieras</b><small>Anestesiología · Medicina intervencionista del dolor</small><p>{texto}</p></div></div>""")
(out/"afiche-A4.html").write_text(base + f"""@page{{size:A4;margin:0}}
.a{{width:210mm;height:297mm;display:flex;flex-direction:column;align-items:center;justify-content:space-between;text-align:center;background:linear-gradient(180deg,#fff,#F2F8FF)}}
.h{{padding:14mm 15mm 0}}.h h1{{font-size:38pt;font-weight:800}}.h p{{font-size:15pt;font-weight:600;margin-top:3mm}}
.q{{width:120mm;border:1mm solid #22C7E8;border-radius:6mm;padding:4mm;background:#fff}}
.m{{font-size:20pt;font-weight:700;padding:0 20mm}}
.f{{width:100%;padding:12mm;color:#fff;background:linear-gradient(135deg,#0B3FA0,#1E6FE0 60%,#3BA3FF)}}.f b{{font-size:22pt;font-weight:800;display:block}}.f span{{font-size:13pt}}</style>
<div class=a><div class=h><img src="../img/logo-icono.webp" style="height:34mm;display:block;margin:0 auto 6mm"><h1>Dolor que no cede</h1><p>Medicina intervencionista del dolor · Antofagasta</p></div><div class=q>{svg}</div><div class=m>{texto}</div><div class=f><img src="../img/logo-icono-blanco.webp" style="height:14mm;display:block;margin:0 auto 3mm"><b>Dr. Luis Vieras</b><span>Anestesiología y Tratamiento del Dolor</span></div></div>""")
print("URL del QR:", url)
