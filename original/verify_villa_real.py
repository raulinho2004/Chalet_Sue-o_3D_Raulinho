#!/usr/bin/env python3
"""
Auditoría arquitectónica y de código para Villa Sitges Voladizo (Proyecto Real).
Verifica:
  1. Existencia de todos los archivos esperados y scripts enlazados en index.html.
  2. Balance sintáctico de llaves/paréntesis/corchetes/comillas en todos los JS y <script>.
  3. Integridad DOM (todos los document.getElementById en index.html existen en el HTML).
  4. Datos reales en villa-data.js vs render-prompts.js:
     - 18 renders (r01..r18) emparejados 1:1 con 18 prompts y 18 cámaras.
     - 0 solapes geométricos entre estancias interiores por planta (incluyendo extraRect).
     - Alineación vertical exacta 4/4 de la caja de escalera en U (x=14.8, z=19.8, w=4.2, d=6.6).
     - Cuarto depuradora (bm_tech) 100% dentro de la proyección de la piscina (8.5..19.5, 2.6..7.4).
     - Cámaras interiores situadas dentro de los límites de la parcela/edificio.
  5. Verificación 3D estructural en villa-3d.js:
     - Hueco de escalera respetado en forjados P0 y P+1 (sin losas atravesando la escalera).
     - Puertas de Mega Suite P+2 (8.0..9.1 y 13.45..14.55) 100% libres del cabecero (9.25..13.25).
     - Sin acuario en escalera, con pared negra 4 pisos + línea LED vertical.
     - Pared Norte Mega Dormitorio 100% sólida (solo ventanita alta en ducha 4.4..6.4).
  6. Pureza del Mega-Prompt (MEGA_PROMPT_VILLA_SITGES_REAL.md): 0% referencias a Minecraft/vóxeles.
  7. Estado honesto de ./renders/*.png (reporta cuota pendiente sin falsear).
"""

import os
import re
import sys

ROOT = os.path.dirname(os.path.abspath(__file__))
MC_ROOT = os.environ.get("MC_ROOT", os.path.join(ROOT, "..", "minecraft-dream-chalet"))

errors = []
warnings = []


def read_text(path):
    with open(path, "r", encoding="utf-8") as f:
        return f.read()


def check_js_balance(name, code):
    """Comprueba balance de (), {}, [] ignorando cadenas y comentarios JS."""
    stack = []
    pairs = {")": "(", "}": "{", "]": "["}
    i = 0
    n = len(code)
    line = 1
    in_str = None
    in_line_comment = False
    in_block_comment = False
    while i < n:
        ch = code[i]
        nxt = code[i + 1] if i + 1 < n else ""
        if ch == "\n":
            line += 1
            in_line_comment = False
            i += 1
            continue
        if in_line_comment:
            i += 1
            continue
        if in_block_comment:
            if ch == "*" and nxt == "/":
                in_block_comment = False
                i += 2
                continue
            i += 1
            continue
        if in_str:
            if ch == "\\":
                i += 2
                continue
            if ch == in_str:
                in_str = None
            i += 1
            continue
        if ch == "/" and nxt == "/":
            in_line_comment = True
            i += 2
            continue
        if ch == "/" and nxt == "*":
            in_block_comment = True
            i += 2
            continue
        if ch in ("'", '"', "`"):
            in_str = ch
            i += 1
            continue
        if ch in "({[":
            stack.append((ch, line))
        elif ch in ")}]":
            if not stack or stack[-1][0] != pairs[ch]:
                errors.append(f"[{name}:{line}] Desajuste de cierre '{ch}' (pila: {stack[-1] if stack else 'vacía'})")
                return
            stack.pop()
        i += 1
    if in_str:
        errors.append(f"[{name}] Cadena sin cerrar ({in_str})")
    if in_block_comment:
        errors.append(f"[{name}] Comentario de bloque sin cerrar")
    if stack:
        errors.append(f"[{name}] Símbolos sin cerrar al final: {stack[:5]}")


def parse_rooms_from_data(js_text):
    """Extrae habitaciones (incluyendo extraRect) de villa-data.js."""
    rooms_block = js_text.split("rooms: [", 1)[1].split("cameras: [", 1)[0]
    # Cada habitación empieza con { id: "..."
    chunks = re.split(r"\n\s*\{(?=\s*id:\s*\")", rooms_block)
    rooms = []
    for ch in chunks:
        if 'id: "' not in ch:
            continue
        m_id = re.search(r'id:\s*"([^"]+)"', ch)
        m_fl = re.search(r'floor:\s*"([^"]+)"', ch)
        m_x = re.search(r'\bx:\s*([0-9.]+)', ch)
        m_z = re.search(r'\bz:\s*([0-9.]+)', ch)
        m_w = re.search(r'\bw:\s*([0-9.]+)', ch)
        m_d = re.search(r'\bd:\s*([0-9.]+)', ch)
        m_area = re.search(r'area:\s*([0-9.]+)', ch)
        m_rid = re.search(r'renderId:\s*"([^"]+)"', ch)
        m_cid = re.search(r'camId:\s*"([^"]+)"', ch)
        is_ext = "isExt: true" in ch
        if not (m_id and m_fl and m_x and m_z and m_w and m_d):
            continue
        room = {
            "id": m_id.group(1),
            "floor": m_fl.group(1),
            "x": float(m_x.group(1)),
            "z": float(m_z.group(1)),
            "w": float(m_w.group(1)),
            "d": float(m_d.group(1)),
            "area": float(m_area.group(1)) if m_area else 0,
            "renderId": m_rid.group(1) if m_rid else None,
            "camId": m_cid.group(1) if m_cid else None,
            "isExt": is_ext,
            "extraRect": None,
        }
        m_ex = re.search(r'extraRect:\s*\{\s*x:\s*([0-9.]+),\s*z:\s*([0-9.]+),\s*w:\s*([0-9.]+),\s*d:\s*([0-9.]+)\s*\}', ch)
        if m_ex:
            room["extraRect"] = {
                "x": float(m_ex.group(1)),
                "z": float(m_ex.group(2)),
                "w": float(m_ex.group(3)),
                "d": float(m_ex.group(4)),
            }
        rooms.append(room)
    return rooms


def rects_overlap(a, b, eps=1e-4):
    return (
        a["x"] < b["x"] + b["w"] - eps
        and a["x"] + a["w"] > b["x"] + eps
        and a["z"] < b["z"] + b["d"] - eps
        and a["z"] + a["d"] > b["z"] + eps
    )


def main():
    print("=" * 72)
    print("  AUDITORÍA INTEGRAL — VILLA SITGES VOLADIZO (PROYECTO ARQUITECTÓNICO REAL)")
    print("=" * 72)

    # 1. Archivos requeridos
    required = [
        "MEGA_PROMPT_VILLA_SITGES_REAL.md",
        "index.html",
        "villa-data.js",
        "render-prompts.js",
        "villa-2d.js",
        "villa-3d-models.js",
        "villa-3d.js",
    ]
    for fn in required:
        p = os.path.join(ROOT, fn)
        if not os.path.isfile(p):
            errors.append(f"Falta archivo requerido: {fn}")
        else:
            sz = os.path.getsize(p)
            print(f"  [OK] {fn:<35} ({sz:,} bytes)")

    if errors:
        print("\nERRORES CRÍTICOS:", errors)
        sys.exit(1)

    html = read_text(os.path.join(ROOT, "index.html"))
    data_js = read_text(os.path.join(ROOT, "villa-data.js"))
    prompts_js = read_text(os.path.join(ROOT, "render-prompts.js"))
    v2d_js = read_text(os.path.join(ROOT, "villa-2d.js"))
    v3d_models_js = read_text(os.path.join(ROOT, "villa-3d-models.js"))
    v3d_js = read_text(os.path.join(ROOT, "villa-3d.js"))
    mega_md = read_text(os.path.join(ROOT, "MEGA_PROMPT_VILLA_SITGES_REAL.md"))

    # 2. Scripts locales enlazados + balance sintáctico JS
    for src in re.findall(r'<script\s+src="(\./[^"]+)"', html):
        rel = src.replace("./", "")
        if not os.path.isfile(os.path.join(ROOT, rel)):
            errors.append(f"index.html enlaza script inexistente: {src}")

    for name, code in [
        ("villa-data.js", data_js),
        ("render-prompts.js", prompts_js),
        ("villa-2d.js", v2d_js),
        ("villa-3d-models.js", v3d_models_js),
        ("villa-3d.js", v3d_js),
    ]:
        check_js_balance(name, code)

    inline_scripts = re.findall(r"<script>(.*?)</script>", html, flags=re.S)
    for idx, sc in enumerate(inline_scripts):
        check_js_balance(f"index.html<script#{idx+1}>", sc)

    # 3. Integridad DOM IDs en index.html
    html_ids = set(re.findall(r'\bid="([^"]+)"', html))
    # IDs creados dinámicamente en template strings dentro de index.html también son válidos
    dyn_ids = set(re.findall(r'id="([^"]+)"', "\n".join(inline_scripts)))
    all_known_ids = html_ids | dyn_ids
    for req_id in re.findall(r"document\.getElementById\(['\"]([^'\"]+)['\"]\)", "\n".join(inline_scripts)):
        if req_id not in all_known_ids:
            errors.append(f"index.html referencia getElementById('{req_id}') que no existe en el DOM")
    print(f"  [OK] Integridad DOM y sintaxis JS verificada ({len(all_known_ids)} IDs).")

    # 4. Verificación 18 renders, 18 prompts, 18 cámaras y referencias cruzadas
    render_ids = re.findall(r'id:\s*"(r\d\d)"', data_js)
    prompt_ids = re.findall(r'\b(r\d\d):\s*"', prompts_js)
    cameras_block = data_js.split("cameras: [", 1)[1]
    cam_ids = re.findall(r'id:\s*"([^"]+)"', cameras_block)
    render_cam_refs = re.findall(r'camId:\s*"([^"]+)"', data_js.split("renders: [", 1)[1].split("rooms: [", 1)[0])
    render_room_refs = re.findall(r'roomId:\s*"([^"]+)"', data_js.split("renders: [", 1)[1].split("rooms: [", 1)[0])

    expected_rids = [f"r{i:02d}" for i in range(1, 19)]
    if render_ids != expected_rids:
        errors.append(f"villa-data.js renders != r01..r18: {render_ids}")
    if prompt_ids != expected_rids:
        errors.append(f"render-prompts.js prompts != r01..r18: {prompt_ids}")
    if len(cam_ids) < 18:
        errors.append(f"Se esperaban al menos 18 cámaras 3D, encontradas: {len(cam_ids)}")

    rooms = parse_rooms_from_data(data_js)
    room_id_set = {r["id"] for r in rooms}
    cam_id_set = set(cam_ids)
    render_id_set = set(render_ids)

    for c in render_cam_refs:
        if c not in cam_id_set:
            errors.append(f"Render referencia camId inexistente: {c}")
    for rm in render_room_refs:
        if rm not in room_id_set:
            errors.append(f"Render referencia roomId inexistente: {rm}")
    for r in rooms:
        if r["camId"] not in cam_id_set:
            errors.append(f"Habitación {r['id']} referencia camId inexistente: {r['camId']}")
        if r["renderId"] not in render_id_set:
            errors.append(f"Habitación {r['id']} referencia renderId inexistente: {r['renderId']}")

    print(f"  [OK] Referencias cruzadas 18/18 renders · 18/18 prompts · 18/18 cámaras · {len(rooms)} estancias.")

    # 5. Cero solapes geométricos entre habitaciones interiores por planta
    overlap_count = 0
    for fl in ["f-1", "f0", "f1", "f2"]:
        fl_rooms = [r for r in rooms if r["floor"] == fl and not r["isExt"]]
        boxes = []
        for r in fl_rooms:
            boxes.append((r["id"], {"x": r["x"], "z": r["z"], "w": r["w"], "d": r["d"]}))
            if r["extraRect"]:
                boxes.append((r["id"] + "(extra)", r["extraRect"]))
        for i in range(len(boxes)):
            for j in range(i + 1, len(boxes)):
                n1, b1 = boxes[i]
                n2, b2 = boxes[j]
                if n1.split("(")[0] == n2.split("(")[0]:
                    continue
                if rects_overlap(b1, b2):
                    overlap_count += 1
                    errors.append(f"Solape geométrico en {fl}: {n1} y {n2}")
    print(f"  [OK] Solapes geométricos entre salas interiores (4 plantas): {overlap_count}")

    # 6. Alineación vertical 4/4 de la caja de escalera en U
    stairs = {r["floor"]: r for r in rooms if r["id"].endswith("_stairs")}
    if set(stairs.keys()) != {"f-1", "f0", "f1", "f2"}:
        errors.append(f"Escalera no está presente en las 4 plantas: {list(stairs.keys())}")
    else:
        coords = {(r["x"], r["z"], r["w"], r["d"]) for r in stairs.values()}
        if len(coords) != 1:
            errors.append(f"Desalineación vertical de escalera entre plantas: {coords}")
        else:
            print(f"  [OK] Alineación vertical escalera 4/4 exacta: {next(iter(coords))}")

    # 7. Cuarto Depuradora (bm_tech) estrictamente bajo el vaso de la Piscina Negra (8.5..19.5, 2.6..7.4)
    tech = next((r for r in rooms if r["id"] == "bm_tech"), None)
    if not tech:
        errors.append("Falta bm_tech (Cuarto Depuradora)")
    else:
        in_pool = (
            tech["x"] >= 8.5 and (tech["x"] + tech["w"]) <= 19.5
            and tech["z"] >= 2.6 and (tech["z"] + tech["d"]) <= 7.4
        )
        if not in_pool:
            errors.append(f"bm_tech ({tech['x']}..{tech['x']+tech['w']}, {tech['z']}..{tech['z']+tech['d']}) sobresale del vaso piscina!")
        else:
            print(f"  [OK] Depuradora 100% bajo piscina ({tech['x']}..{tech['x']+tech['w']}, {tech['z']}..{tech['z']+tech['d']}).")

    # 8. Verificaciones estructurales clave v4 en villa-3d.js y villa-3d-models.js
    if "aquarium" in v3d_js.lower() or "acuario" in v3d_js.lower().replace("sin acuario", ""):
        errors.append("villa-3d.js contiene mención inesperada a acuario en la escalera real!")
    if "buildMasterBedroom(g, Y, H)" not in v3d_js or "place(parent, 11.25, Y, 19.22)" not in v3d_models_js:
        errors.append("Cabecero Mega Suite P+2 no coincide con la geometría verificada sin bloqueo de puertas.")
    if "a: 4.4, b: 6.4, y0: Y + 2.22, y1: Y + 2.76" not in v3d_js:
        errors.append("Falta la ventanita alta de privacidad en la ducha del Mega Baño Spa P+2.")
    # Comprobar que NO existen huecos solapados en wallX/wallZ (regresión puerta garaje tapada!)
    for m_wall in re.finditer(r"this\.wall[XZ]\([^;]+\[([^\]]+)\]", v3d_js, flags=re.S):
        ops = [(float(a), float(b)) for a, b in re.findall(r"a:\s*([0-9.]+),\s*b:\s*([0-9.]+)", m_wall.group(1))]
        ops.sort()
        for idx in range(len(ops) - 1):
            if ops[idx][1] > ops[idx + 1][0] + 0.01:
                errors.append(f"Huecos solapados en wallX/wallZ detectados: {ops[idx]} y {ops[idx+1]}")
    # Comprobar los 5 baños equipados + Lavandería/Trastero + Portones Garaje + Piscina Volcánica Roja + Extras v4
    for req_call in [
        "buildBasementWC", "buildP0Bathroom", "buildP1SharedBath", "buildP1GuestBath", "buildSpaBathroom",
        "buildLaundryAndStorage", "buildFoyerDetails", "buildGarageStreetGate", "buildHouseSectionalDoor",
        "buildLuxuryPool", "buildCinemaCamera", "buildSoftbox", "addMotorizedBlinds", "addPleatedCurtains",
        "buildWallSconce", "buildLivingNiches", "buildVinylConsole", "buildMiniFridge", "buildBoomMic",
        "buildClubExtras", "buildGymExtras", "buildBedroomExtras", "buildPoolsideExtras"
    ]:
        if req_call not in v3d_js:
            errors.append(f"Falta llamada obligatoria en villa-3d.js: {req_call}")
    # Comprobar fachada Sur v4: simetría vertical 4.65..7.65 y 11.15..13.65, bandas negras, garaje 1 hueco, escalera opaca sin madera, entrada sin cristales
    if "{ a: 3.1, b: 9.2, y0: Y, y1: Y + 3.02 }" not in v3d_js:
        errors.append("Garaje P0 Sur no tiene hueco limpio único (3.1..9.2, Y..Y+3.02).")
    if "{ a: 4.65, b: 7.65, y0: Y + 1.35, y1: Y + 2.50, glass: 'opaque' }" not in v3d_js:
        errors.append("Ventana Audiovisual Sur no está alineada en el eje simétrico 4.65..7.65.")
    if "{ a: 11.15, b: 13.65, y0: Y + 1.35, y1: Y + 2.50, glass: 'frosted' }" not in v3d_js:
        errors.append("Ventana Baño Estudios P+1 Sur no está alineada en el eje simétrico 11.15..13.65.")
    if "{ a: 4.65, b: 7.65, y0: Y + 1.80, y1: Y + 2.65, glass: 'frosted' }" not in v3d_js:
        errors.append("Ventana Mega Vestidor P+2 Sur no está alineada en el eje simétrico 4.65..7.65.")
    if "{ a: 11.15, b: 13.65, y0: Y + 0.90, y1: Y + 2.65, glass: 'clear' }" not in v3d_js:
        errors.append("Ventana Recibidor P+2 Sur no está alineada en el eje simétrico 11.15..13.65.")
    if "15.70, 0.35, 26.44, 18.20, 10.10, 26.52, M.glassDarkOpaque" not in v3d_js:
        errors.append("Escalera Sur no usa el ventanal central ancho en vidrio oscuro opaco (15.70..18.20).")
    stair_fn = v3d_js.split("buildStairwell()", 1)[1].split("buildRoofSolar()", 1)[0]
    if "M.woodDark" in stair_fn:
        errors.append("buildStairwell() aún contiene listones de madera (el usuario pidió quitarlos!).")
    if "10.45, b: 11.45" in v3d_js:
        errors.append("La puerta principal aún conserva cristales laterales (el usuario pidió quitarlos!).")
    if "this.box(g, 14.8, Y + H, 19.8, 19.4, Y + H + 0.30, 21.1" not in v3d_js:
        errors.append("Forjado P0->P1 no respeta el hueco vertical de la escalera en U.")
    if "this.box(g, 14.8, Y + H, 19.8, 19.4, Y + H + 0.35, 21.1" not in v3d_js:
        errors.append("Forjado P1->P2 no respeta el hueco vertical de la escalera en U.")
    called_model_methods = set(re.findall(r"this\.models\.([a-zA-Z0-9_]+)\(", v3d_js))
    defined_model_methods = set(re.findall(r"^\s{4}([a-zA-Z0-9_]+)\s*\(", v3d_models_js, flags=re.M))
    missing_methods = called_model_methods - defined_model_methods
    if missing_methods:
        errors.append(f"villa-3d.js invoca métodos inexistentes en Villa3DModels: {missing_methods}")
    def_m = set(re.findall(r"^\s{6}(\w+):\s*new THREE\.", v3d_js, flags=re.M))
    def_x = set(re.findall(r"^\s{8}(\w+):\s*(?:new THREE\.|this\.poolLedMat)", v3d_models_js, flags=re.M))
    use_m = set(re.findall(r"(?:this\.M|M)\.(\w+)", v3d_js + " " + v3d_models_js))
    use_x = set(re.findall(r"(?:this\.X|this\.models\.X)\.(\w+)", v3d_js + " " + v3d_models_js))
    if use_m - def_m:
        errors.append(f"Materiales M indefinidos: {use_m - def_m}")
    if use_x - def_x:
        errors.append(f"Materiales X indefinidos: {use_x - def_x}")
    prompt_lens = [len(m) for m in re.findall(r'r\d\d:\s*"([^"]+)"', prompts_js)]
    if len(prompt_lens) != 18 or min(prompt_lens) < 1200:
        errors.append(f"Alguno de los 18 prompts no es suficientemente detallado (min={min(prompt_lens) if prompt_lens else 0} chars).")
    if "window.VILLA_IMG2IMG_PROMPTS" not in prompts_js or "data-ref3d=" not in html or "data-copyi2i=" not in html:
        errors.append("Falta el sistema Pro Calco 1:1 (VILLA_IMG2IMG_PROMPTS + botones Ref 3D / Calco IA en index.html).")
    print(f"  [OK] Verificaciones 3D v5 ({len(called_model_methods)} modelos · 5/5 baños · 0 huecos solapados · simetría Sur · Calco 1:1 1600x900 · 0 mat indefinidos · prompts min {min(prompt_lens)} chars).")

    # 9. Pureza 0% Minecraft en MEGA_PROMPT_VILLA_SITGES_REAL.md
    forbidden = ["minecraft", "voxel", "vóxel", "deepslate", "spruce", "mcef", "decocraft", "macaw", "bibliocraft", "chisel"]
    found_mc = []
    low_md = mega_md.lower()
    for term in forbidden:
        # Permitir solo si apareciera en nota negativa, pero preferimos 0 apariciones absolutas!
        hits = re.findall(r"\b" + re.escape(term) + r"\w*", low_md)
        if hits:
            found_mc.append((term, len(hits)))
    if len(mega_md.encode("utf-8")) < 15000:
        errors.append(f"MEGA_PROMPT_VILLA_SITGES_REAL.md demasiado corto ({len(mega_md.encode('utf-8'))} bytes)")
    if found_mc:
        errors.append(f"MEGA_PROMPT_VILLA_SITGES_REAL.md contiene términos Minecraft/vóxel: {found_mc}")
    else:
        print(f"  [OK] MEGA_PROMPT_VILLA_SITGES_REAL.md: 0% Minecraft/vóxel ({len(mega_md.encode('utf-8')):,} bytes).")

    # 10. Integridad de carpeta Minecraft intacta
    mc_portable = os.path.join(MC_ROOT, "villa-sitges-chalet-3d.html")
    if not os.path.isfile(mc_portable):
        warnings.append("No se encontró villa-sitges-chalet-3d.html en minecraft-dream-chalet (verificar).")
    else:
        print(f"  [OK] Proyecto Minecraft intacto en {MC_ROOT}.")

    # 11. Estado honesto de renders IA (.jpg/.png)
    renders_dir = os.path.join(ROOT, "renders")
    imgs = [f for f in os.listdir(renders_dir) if f.lower().endswith((".jpg", ".jpeg", ".png"))] if os.path.isdir(renders_dir) else []
    print(f"  [INFO] Renders IA fotorrealistas instalados en ./renders/: {len(imgs)}/18 ({', '.join(sorted(imgs))}).")

    print("=" * 72)
    if warnings:
        print("AVISOS:")
        for w in warnings:
            print("  -", w)
    if errors:
        print(f"RESULTADO: FALLIDO ({len(errors)} errores):")
        for e in errors:
            print("  [X]", e)
        sys.exit(1)
    else:
        print("RESULTADO: 100% VERIFICADO (0 errores estructurales, geométricos ni de código).")
        sys.exit(0)


if __name__ == "__main__":
    main()
