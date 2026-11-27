#!/usr/bin/env python3
"""Genera un único archivo HTML 100 % autónomo (Chart.js incrustado) para abrirlo directamente en un dispositivo.

Uso:  python3 tools/build-single-file.py [salida.html]
Por defecto escribe dist/Reserva-Autoprestamos-offline.html
"""
import pathlib
import re
import sys

root = pathlib.Path(__file__).resolve().parent.parent
html = (root / 'index.html').read_text(encoding='utf-8')
chart = (root / 'vendor' / 'chart.umd.js').read_text(encoding='utf-8')
chart = chart.replace('//# sourceMappingURL=chart.umd.js.map', '')
assert '</script' not in chart.lower(), 'Chart.js contiene </script>: no se puede incrustar'

tag = '<script src="vendor/chart.umd.js"></script>'
assert html.count(tag) == 1, 'No se encuentra la etiqueta de Chart.js en index.html'
html = html.replace(tag, '<script>' + chart + '</script>')
# En un archivo suelto no hacen falta (ni existirían) el manifest ni el icono táctil.
html = re.sub(r'<link rel="manifest"[^>]*>\n', '', html)
html = re.sub(r'<link rel="apple-touch-icon"[^>]*>\n', '', html)

out = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else root / 'dist' / 'Reserva-Autoprestamos-offline.html'
out.parent.mkdir(parents=True, exist_ok=True)
out.write_text(html, encoding='utf-8')
print(f'{out} ({out.stat().st_size / 1024:.0f} KB)')
