# -*- coding: utf-8 -*-
"""Actualiza productos.js con los 14 modelos nuevos de SNKRS (2) y los 10 precios faltantes."""
import json
from pathlib import Path

root = Path(r"C:UserseduarDocumentsCATALOGO")
js_path = root / "dist" / "js" / "products.js"
src = js_path.read_text(encoding="utf-8")

SQ = chr(39)
DQ = chr(34)
NL = chr(10)
BS = chr(92)

# --- Extraer array inventory ---
def extract_literal(text, name):
    needle = 'const ' + name + '='
    start = text.indexOf(needle)
    expr_start = start + len(needle)
    depth = 0
    i = expr_start
    in_str = False
    quote = ''
    while i < len(text):
        ch = text[i]
        if in_str:
            if ch == BS:
                i += 1
            elif ch == quote:
                in_str = False
        else:
            if ch == SQ or ch == DQ:
                in_str = True
                quote = ch
            elif ch == '[':
                depth += 1
            elif ch == ']':
                depth -= 1
                if depth == 0:
                    i += 1
                    break
        i += 1
    return json.loads(text[expr_start:i].replace(SQ, DQ))

inventory = extract_literal(src, 'inventory')

# --- Datos nuevos ---
nuevos = [
    ('G', 'Jordan Retro 1', 'Air Jordan 1 Mid SE “Space Jam”', '40–42 / 40-41-42-43', 827, 'Unisex', 'IX6374-001', 'https://stockx.com/air-jordan-1-mid-se-space-jam-air-bugs'),
    ('G', 'Air Jordan 1 Low', 'Air Jordan 1 Low “Chicago”', '37–40 / 37-38-39-40', 480, 'Unisex', 'HQ6999-600', 'https://stockx.com/air-jordan-1-retro-low-og-chicago-2025'),
    ('G', 'Air Jordan 1', 'Air Jordan 1 Low SE “Magic Ball”', '40–42 / 40-41-42', 761, 'Unisex', 'IX6375-001', 'https://stockx.com/air-jordan-1-low-se-space-jam-magic-ball'),
    ('G', 'Jordan Retro 14', 'Air Jordan 14 Retro “Forest Green”', '40–42 / 40-41-42', 1050, 'Unisex', '487471-300', 'https://stockx.com/air-jordan-14-retro-white-forest-green-2026'),
    ('G', 'Air Jordan 1', 'Air Jordan 1 Low “Method Of Make”', '35–38 / 35.5-36-37-38', 619, 'Woman', 'HQ2186-100', 'https://stockx.com/air-jordan-1-low-method-of-make-legend-light-brown-womens'),
    ('A', 'Nike Force 1', 'Nike Air Force 1 Low “What The LA”', '40–41 / 40-41', 1137, 'Hombre', 'CT1117-100', 'https://stockx.com/nike-air-force-1-low-what-the-la'),
    ('A', 'Jordan Retro 4', 'Air Jordan 4 Retro “Toro Bravo”', '40–42 / 40-41-42', 964, 'Hombre', 'FQ8138-600', 'https://stockx.com/air-jordan-4-retro-toro-bravo-2026'),
    ('A', 'Jordan Retro 4', 'Air Jordan 4 Retro “Nigel Sylvester Brick After Brick”', '40–42 / 40-41-42', 1300, 'Hombre', 'IQ8055-100', 'https://stockx.com/air-jordan-4-retro-og-nigel-sylvester-brick-after-brick'),
    ('A', 'Jordan Retro 4', 'Air Jordan 4 Retro “Lakers”', '40–42 / 40-41-42', 1200, 'Hombre', 'FV5029-500', 'https://stockx.com/air-jordan-4-retro-lakers'),
    ('A', 'Jordan Retro 1', 'Air Jordan 1 Retro Low OG “Travis Scott Medium Olive”', '40–42 / 40-41-42', 3445, 'Hombre', 'DM7866-200', 'https://stockx.com/air-jordan-1-retro-low-og-sp-travis-scott-medium-olive'),
    ('A', 'Jordan Retro 4', 'Air Jordan 4 Retro “Lakers GS”', '38–39 / 39-38', 689, 'Unisex', 'IB4171-500', 'https://stockx.com/air-jordan-4-retro-lakers-gs'),
    ('G', 'Nike V5 RNR', 'Nike V5 RNR “Game Day”', '37–40 / 37-38-39-40', 520, 'Unisex', 'IV5728-657', 'https://stockx.com/nike-v5-rnr-jackie-robinson-day'),
    ('G', 'Nike V5 RNR', 'Nike V5 RNR “Womens”', '35–39 / 35-36-37-38-39', 482, 'Mujer', 'II6294-600', 'https://stockx.com/nike-air-max-90-premium-mixtape-side-a'),
    ('G', 'Nike Force 1', 'Nike Air Force 1 Low Retro Premium “Ribbon Lace”', '35–39 / 35-36-37-38-39', 533, 'Mujer', 'IR0871-600', 'https://stockx.com/nike-air-force-1-low-retro-premium-ribbon-lace-hydrogen-blue-womens'),
]

# --- Precios faltantes: sku -> precio ---
precios = {
    'HQ7980-001': 1100,
    'IM4026-100': 1200,
    'IO2829-600': 620,
    'IV6811-001': 483,
    'IR0519-600': 586,
    'IW6277-001': 446,
    'IR0519-003': 690,
    'AQ9214-012': 689,
    'IB6644-001': 620,
    'IM6969-451': 517,
}

# Aplicar precios
for prod in inventory:
    sku = prod.get('sku')
    if sku in precios and prod['price'] is None:
        prod['price'] = precios[sku]

# Agregar nuevos productos al final del inventario
for (grupo, cat, nombre, tallas, precio, aud, sku, source) in nuevos:
    inventory.append({
        'group': grupo,
        'category': cat,
        'name': nombre,
        'sizes': tallas,
        'price': precio,
        'audience': aud,
        'image': '',
        'sku': sku,
        'source': source,
        'note': ''
    })

# Reconstruir el archivo: reemplaza el bloque const inventory=[...]
marker_comment = "// Códigos, enlaces y observaciones tomados exclusivamente de SNKRS (1).xlsx."
pos_comment = src.index(marker_comment)
marker_semicolon = "];"
pos_semicolon = src.rindex(marker_semicolon, 0, pos_comment)
end_semicolon = pos_semicolon + len(marker_semicolon)
if end_semicolon < len(src) and src[end_semicolon] == NL:
    end_semicolon += 1

start_inv = src.index('const inventory=[')

def esc(s):
    s = str(s)
    return s.replace(BS, BS + BS).replace(SQ, BS + SQ)

def fmt_product(p):
    parts = [
        f"group:{SQ}{esc(p['group'])}{SQ}",
        f"category:{SQ}{esc(p['category'])}{SQ}",
        f"name:{SQ}{esc(p['name'])}{SQ}",
        f"sizes:{SQ}{esc(p['sizes'])}{SQ}",
        f"price:{'null' if p['price'] is None else p['price']}",
        f"audience:{SQ}{esc(p['audience'])}{SQ}",
        f"image:{SQ}{esc(p.get('image',''))}{SQ}",
        f"sku:{SQ}{esc(p.get('sku',''))}{SQ}",
        f"source:{SQ}{esc(p.get('source',''))}{SQ}",
        f"note:{SQ}{esc(p.get('note',''))}{SQ}",
    ]
    return "{" + ",".join(parts) + "}"

lines = []
lines.append("const inventory=[")
for p in inventory:
    lines.append("  " + fmt_product(p) + ",")
lines.append("];")
new_inv_block = NL.join(lines)
new_src = src[:start_inv] + new_inv_block + src[end_semicolon:]
js_path.write_text(new_src, encoding="utf-8")
print("Productos totales:", len(inventory))
print("Archivo actualizado:", js_path)
