"""Descarga y valida ~104 modelos 3D CC0/permisivos (BlenderKit, Poly Haven, Khronos)
y 10 materiales PBR 2K CC0 (ambientCG) en public/collection/ para Villa Sitges Next-Gen.
"""
import concurrent.futures
import io
import json
import struct
import urllib.request
import uuid
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
TESTS = ROOT / "tests"
COL = ROOT / "public" / "collection"
PBR_DIR = COL / "pbr"
COL.mkdir(parents=True, exist_ok=True)
PBR_DIR.mkdir(parents=True, exist_ok=True)

bk_all = json.loads((TESTS / "blenderkit_all_cc0.json").read_text(encoding="utf-8"))
bk_by_prefix = {it["assetBaseId"][:8]: it for it in bk_all}

# (local_id, bk_prefix, room_hint)
BK_SPECS = [
    # Seating & Sofas
    ("bk_sofa_wade", "02aaaefc", "Estudio de Música / Estudio Audiovisual"),
    ("bk_sofa_modular", "003480d7", "Salón / Estar"),
    ("bk_sofa_vip_led", "7735edce", "Club VIP Sótano"),
    ("bk_daybed_ditre", "2d312a73", "Suite Principal / Mega Terraza"),
    ("bk_sofa_cotton", "b392d0fb", "Porche Cubierto"),
    ("bk_sofa_leather_cream", "6c59319d", "Mega Terraza"),
    ("bk_armchair_calin", "36ae9327", "Suite Principal / Habitación Invitados"),
    ("bk_armchair_soave_arms", "5e2eaa50", "Balcón Norte P+1"),
    ("bk_armchair_soave", "7e479ebd", "Club VIP Sótano (Mesa Ajedrez)"),
    ("bk_chair_teo", "9df5c46e", "Comedor P0 / Comedor Porche BBQ"),
    ("bk_chair_360", "2762707d", "Habitación Invitados / Estudio"),
    ("bk_chair_ch29", "dfdffe2b", "Porche / Terraza"),
    ("bk_chair_office", "eaeba31c", "Estudio AV / Estudio Música / Invitados"),
    ("bk_pouf_boucle", "c0afe8be", "Vestidor Principal / Suite / Recibidor"),
    ("bk_stool_tauari", "7ea8739c", "Isla de Cocina"),
    ("bk_stool_bar", "d889e3b1", "Barra Club VIP Sótano"),
    ("bk_bench_marina", "722988c3", "Patio Inglés / Recibidor / Piscina"),
    # Tables & Storage
    ("bk_table_noguchi", "499820e7", "Estudio de Música"),
    ("bk_table_flatiron", "5657fd6b", "Salón / Estudio Audiovisual"),
    ("bk_table_round_walnut", "38a3167b", "Suite Principal / Salón"),
    ("bk_table_toco", "183d3f97", "Habitación Invitados / Mega Terraza"),
    ("bk_table_glass_modern", "ae1bbe53", "Club VIP / Salón"),
    ("bk_table_outdoor_modern", "b6bdc26a", "Porche Cubierto / Mega Terraza"),
    ("bk_table_imperial_black", "8748915a", "Piscina / Club VIP"),
    ("bk_nightstand_darren", "adf516a6", "Suite Principal / Invitados"),
    ("bk_console_lugo", "ecd82d1f", "Distribuidor P+2 / Recibidor"),
    ("bk_bookshelf_dark", "be6c358c", "Habitación Invitados / Estudio"),
    # Cushions, Lighting & Mirrors
    ("bk_cushion_modern", "5ce55a56", "Salón / Porche / Mega Terraza / Gaming"),
    ("bk_lamp_tubular", "a71f876f", "Salón / Suite Principal"),
    ("bk_lamp_geometric", "a68b690c", "Suite Principal / Invitados"),
    ("bk_lamp_cylinder", "268de6fe", "Recibidor / Salón"),
    ("bk_lamp_corner_rgb", "e59d6ef7", "Habitación Gaming / Club VIP"),
    ("bk_lamp_corner_warm", "c56c8e81", "Salón / Estudio Música / Suite"),
    ("bk_chandelier_sputnik", "7a38153e", "Recibidor / Doble Altura Escalera"),
    ("bk_sconce_modern", "0d8f6d0a", "Suite Principal / Distribuidores"),
    ("bk_mirror_organic", "38be32ec", "Recibidor / Distribuidor P+2"),
    # Bath & Spa
    ("bk_bathtub_designer", "afd3a7ea", "Mega Baño Spa P+2"),
    ("bk_bathrobe", "578a3dd0", "Mega Baño Spa P+2 / Baño Invitados"),
    ("bk_hairdryer", "af73b3a4", "Mega Baño Spa P+2 / Baño Invitados"),
    ("bk_perfume_dark", "023a5fb3", "Baños / Isla Vestidor"),
    ("bk_perfume_crystal", "77fb719e", "Mega Baño Spa / Vestidor"),
    # Supercars (Garage)
    ("bk_ferrari_daytona", "631a6f95", "Garaje de Lujo (Plaza 1)"),
    ("bk_ferrari_12cilindri", "828d733c", "Garaje de Lujo (Plaza 2)"),
    # Audio, Music, Tech, Gaming, Club
    ("bk_sonos_arc", "1365f0ca", "Salón Cine / Suite Principal / Gimnasio"),
    ("bk_sonos_sub", "bf829ab4", "Salón Cine / Estudio de Música"),
    ("bk_speaker_canton", "e416fb90", "Estudio de Música / Estudio AV"),
    ("bk_edrums", "ec73293c", "Estudio de Música"),
    ("bk_guitar_classic", "8e698ef0", "Estudio de Música"),
    ("bk_keyboard_mouse", "03695be8", "Estudio Audiovisual / Invitados"),
    ("bk_laptop", "b147eaa3", "Estudio Audiovisual / Invitados / Suite"),
    ("bk_iphone", "79452882", "Mesillas / Isla Cocina / Escritorios"),
    ("bk_arcade_cabinet", "f7b37f2c", "Club VIP Sótano"),
    ("bk_gaming_art", "b0aa3fa6", "Habitación Gaming"),
    ("bk_alarm_clock", "514be0ba", "Suite Principal / Habitación Invitados"),
    ("bk_poker_chips", "283aba87", "Club VIP Sótano"),
    # Bar, Kitchen & Dining
    ("bk_dom_perignon", "92730f85", "Barra Club VIP / Comedor / Cocina"),
    ("bk_chandon", "aea96d00", "Barra Club VIP / Porche BBQ"),
    ("bk_wine_deloach", "4a0bd73f", "Cocina / Comedor / Porche BBQ"),
    ("bk_wine_set", "a7666bf4", "Comedor / Porche BBQ / Mega Terraza"),
    ("bk_whiskey_glass", "a6541fc8", "Barra Club VIP / Estudio Música"),
    ("bk_martini_glass", "c2bb8165", "Barra Club VIP / Piscina"),
    ("bk_glasses_pack", "5f6d14e2", "Cocina / Barra Club VIP"),
    ("bk_chemex", "35306285", "Cocina (Rincón Café)"),
    ("bk_coffee_carafe", "aa4cfdcb", "Cocina"),
    ("bk_teapot_steel", "ef856542", "Cocina"),
    ("bk_coffee_set", "6c1fbc9d", "Salón / Estudio Música / Cocina"),
    # Closet & Luxury Accessories
    ("bk_watch_rolex", "2f16de5e", "Vestidor Principal (Isla Relojes)"),
    ("bk_watch_tissot", "e868bf10", "Vestidor Principal (Isla Relojes)"),
    ("bk_trinket_box", "07da2e9c", "Vestidor Principal / Suite Principal"),
    # Sculptures, Books, Vases, Wall Clock
    ("bk_open_book", "62c5deaf", "Salón / Estudio Música / Suite Principal"),
    ("bk_sculpture_couple_book", "2775f26c", "Salón / Recibidor / Distribuidor P+2"),
    ("bk_sculpture_bronze", "0fafd07f", "Salón (Hornacinas) / Distribuidor"),
    ("bk_sculpture_chrome", "7f93f3e5", "Recibidor / Suite Principal"),
    ("bk_vase_marble", "ae835537", "Suite Principal / Salón"),
    ("bk_vase_oval", "1264ab5f", "Cocina / Habitación Invitados"),
    ("bk_vase_white_tall", "bddd56f3", "Recibidor / Salón / Comedor"),
    ("bk_wall_clock_marble", "36365c6e", "Cocina / Gimnasio / Lavandería"),
]

# Poly Haven CC0 models (packed to self-contained GLB via API gltf files)
PH_SPECS = [
    ("ph_ceramic_vase_01", "ceramic_vase_01", "Salón / Comedor"),
    ("ph_ceramic_vase_02", "ceramic_vase_02", "Suite Principal / Baños"),
    ("ph_potted_plant_01", "potted_plant_01", "Salón / Recibidor / Patio Inglés"),
    ("ph_potted_plant_02", "potted_plant_02", "Suite Principal / Estudio / Porche"),
    ("ph_anthurium", "anthurium_botany_01", "Salón / Baño Spa / Distribuidor"),
    ("ph_calathea", "calathea_orbifolia_01", "Suite Principal / Baño Spa"),
    ("ph_pachira", "pachira_aquatica_01", "Recibidor / Salón / Estudio Música"),
    ("ph_fern", "fern_02", "Jardín / Patio Inglés / Piscina"),
    ("ph_shrub_01", "shrub_01", "Jardín / Piscina / Perímetro"),
    ("ph_shrub_02", "shrub_02", "Jardín / Mega Terraza"),
    ("ph_succulent", "cheiridopsis_succulent", "Mega Terraza / Jardín"),
    ("ph_bronze_whale", "bronze_whale_statue", "Salón (Hornacinas) / Recibidor"),
    ("ph_bronze_ray", "bronze_ray_statue", "Distribuidor P+2 / Suite Principal"),
    ("ph_picture_frame", "standing_picture_frame_01", "Suite / Estudio / Invitados"),
    ("ph_book_set", "decorative_book_set_01", "Salón (Hornacinas) / Estudio / Invitados"),
    ("ph_coffee_table_round", "coffee_table_round_01", "Balcón Norte / Suite"),
    ("ph_dartboard", "dartboard", "Club VIP Sótano"),
    ("ph_avocado", "food_avocado_01", "Cocina"),
    ("ph_pomegranate", "food_pomegranate_01", "Cocina / Comedor"),
    ("ph_pears", "food_pears_asian_01", "Cocina / Comedor"),
    ("ph_lime", "food_lime_01", "Barra Club VIP / Cocina"),
    ("ph_croissant", "croissant", "Cocina / Porche"),
    ("ph_bananas", "bananas", "Cocina"),
]

# Khronos glTF-Sample-Assets (GLB direct from GitHub main)
KH_SPECS = [
    ("kh_chess_set", "ABeautifulGame", "Club VIP Sótano (Mesa Ajedrez)", "CC0 / Khronos"),
    ("kh_watch_chrono", "ChronographWatch", "Vestidor Principal (Isla Relojes)", "CC-BY-4.0 (Khronos / Adobe)"),
    ("kh_sunglasses", "SunglassesKhronos", "Vestidor Principal / Recibidor", "CC-BY-4.0 (Khronos)"),
    ("kh_sneaker", "MaterialsVariantsShoe", "Vestidor Principal (Zapatero)", "CC-BY-4.0 (Shopify / Khronos)"),
    ("kh_vase_flowers", "GlassVaseFlowers", "Comedor / Cocina", "CC-BY-4.0 (Khronos)"),
    ("kh_plant_pot", "DiffuseTransmissionPlant", "Estudio / Invitados / Baño Spa", "CC-BY-4.0 (Khronos)"),
    ("kh_teacup", "DiffuseTransmissionTeacup", "Suite Principal / Mega Terraza", "CC-BY-4.0 (Khronos)"),
    ("kh_lamp_iridescent", "IridescenceLamp", "Salón / Habitación Invitados", "CC-BY-4.0 (Wayfair / Khronos)"),
    ("kh_water_bottle", "WaterBottle", "Gimnasio Sótano", "CC0 / Khronos"),
    ("kh_car_concept", "CarConcept", "Garaje de Lujo (Alternativo)", "CC-BY-4.0 (Khronos)"),
]

# ambientCG 2K CC0 PBR materials
ACG_MATS = [
    ("acg_calacatta", "Marble021", "Mármol Calacatta (Baños, encimeras, isla vestidor)"),
    ("acg_nero_marquina", "Onyx013", "Mármol Nero Marquina (Cocina, chimenea, barra club, piscina)"),
    ("acg_travertine", "Travertine009", "Travertino contemporáneo (Mesas, revestimientos)"),
    ("acg_boucle_light", "Fabric082A", "Tapicería bouclé/lino marfil (Sofás, camas, cortinas)"),
    ("acg_fabric_charcoal", "Fabric030", "Textil antracita contemporáneo (Alfombras, cabeceros, butacas)"),
    ("acg_walnut_dark", "Wood067", "Nogal oscuro natural (Carpintería, celosías, paneles)"),
    ("acg_metal_black", "Metal046A", "Aluminio negro cepillado (Marcos, barandillas, grifería)"),
    ("acg_grass_med", "Grass005", "Césped mediterráneo (Jardín y parcela)"),
    ("acg_limestone_tile", "Tiles143", "Pavimento piedra caliza exterior (Terrazas, porche, solárium)"),
    ("acg_concrete_arch", "Concrete034", "Hormigón arquitectónico fino (Garaje, zonas técnicas)"),
]

UA = {"User-Agent": "VillaSitgesNextGen/1.0"}


def inspect_glb(path: Path):
    """Lee la cabecera binaria GLB para obtener triángulos, mallas, extensiones y texturas."""
    raw = path.read_bytes()
    if len(raw) < 20 or raw[:4] != b"glTF":
        return {"valid": False, "size_kb": round(len(raw) / 1024, 1)}
    chunk_len, chunk_type = struct.unpack_from("<II", raw, 12)
    if chunk_type != 0x4E4F534A:  # JSON
        return {"valid": False, "size_kb": round(len(raw) / 1024, 1)}
    gltf = json.loads(raw[20:20 + chunk_len].decode("utf-8"))
    accessors = gltf.get("accessors", [])
    tris = 0
    meshes = gltf.get("meshes", [])
    for m in meshes:
        for p in m.get("primitives", []):
            if "indices" in p:
                tris += accessors[p["indices"]].get("count", 0) // 3
            elif "POSITION" in p.get("attributes", {}):
                tris += accessors[p["attributes"]["POSITION"]].get("count", 0) // 3
    return {
        "valid": True,
        "size_kb": round(len(raw) / 1024, 1),
        "triangles": tris,
        "meshes": len(meshes),
        "images": len(gltf.get("images", [])),
        "ext_required": gltf.get("extensionsRequired", []),
        "ext_used": gltf.get("extensionsUsed", []),
    }


def pack_gltf_to_glb(gltf_json: dict, base_files: dict[str, bytes]) -> bytes:
    """Empaqueta un glTF + bin + imágenes externas en un único archivo GLB autocontenido."""
    buf = bytearray()

    def append_bytes(data: bytes) -> tuple[int, int]:
        while len(buf) % 4 != 0:
            buf.append(0)
        off = len(buf)
        buf.extend(data)
        return off, len(data)

    # First pack existing buffers
    old_buffers = gltf_json.get("buffers", [])
    buf_offsets = []
    for b in old_buffers:
        uri = b.get("uri", "")
        raw = base_files.get(uri) or base_files.get(Path(uri).name)
        if raw is None:
            raise RuntimeError(f"Missing buffer {uri}")
        off, ln = append_bytes(raw)
        buf_offsets.append(off)
    for bv in gltf_json.get("bufferViews", []):
        bi = bv.get("buffer", 0)
        bv["buffer"] = 0
        bv["byteOffset"] = bv.get("byteOffset", 0) + buf_offsets[bi]

    # Embed external images into bufferViews
    bvs = gltf_json.setdefault("bufferViews", [])
    for img in gltf_json.get("images", []):
        uri = img.get("uri")
        if uri and not uri.startswith("data:"):
            raw = base_files.get(uri) or base_files.get(Path(uri).name)
            if raw is None:
                raise RuntimeError(f"Missing image {uri}")
            off, ln = append_bytes(raw)
            mime = "image/png" if uri.lower().endswith(".png") else "image/jpeg"
            bv_idx = len(bvs)
            bvs.append({"buffer": 0, "byteOffset": off, "byteLength": ln})
            img.pop("uri", None)
            img["bufferView"] = bv_idx
            img["mimeType"] = mime

    while len(buf) % 4 != 0:
        buf.append(0)
    gltf_json["buffers"] = [{"byteLength": len(buf)}]

    jbytes = json.dumps(gltf_json, separators=(",", ":")).encode("utf-8")
    while len(jbytes) % 4 != 0:
        jbytes += b" "

    total = 12 + 8 + len(jbytes) + 8 + len(buf)
    out = bytearray()
    out.extend(struct.pack("<III", 0x46546C67, 2, total))
    out.extend(struct.pack("<II", len(jbytes), 0x4E4F534A))
    out.extend(jbytes)
    out.extend(struct.pack("<II", len(buf), 0x004E4942))
    out.extend(buf)
    return bytes(out)


def fetch_bytes(url: str, timeout: int = 35) -> bytes:
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return r.read()


def download_bk(spec):
    local_id, prefix, room = spec
    dst = COL / f"{local_id}.glb"
    it = bk_by_prefix.get(prefix)
    if not it:
        return {"id": local_id, "ok": False, "err": "not in catalog"}
    if it.get("license") != "cc_zero":
        return {"id": local_id, "ok": False, "err": f"license={it.get('license')}"}
    if not (dst.exists() and dst.stat().st_size > 1024):
        try:
            url = it.get("downloadUrl") or it.get("gltfUrl")
            sep = "&" if "?" in url else "?"
            meta = json.loads(fetch_bytes(f"{url}{sep}scene_uuid={uuid.uuid4()}", 20).decode("utf-8"))
            fp = meta.get("filePath")
            if not fp:
                return {"id": local_id, "ok": False, "err": "no filePath"}
            raw = fetch_bytes(fp, 45)
            if raw[:4] == b"glTF":
                dst.write_bytes(raw)
            elif raw[:2] == b"PK":
                with zipfile.ZipFile(io.BytesIO(raw)) as zf:
                    glbs = [n for n in zf.namelist() if n.lower().endswith(".glb")]
                    if glbs:
                        dst.write_bytes(zf.read(glbs[0]))
                    else:
                        gltfs = [n for n in zf.namelist() if n.lower().endswith(".gltf")]
                        if not gltfs:
                            return {"id": local_id, "ok": False, "err": "zip without gltf/glb"}
                        gjson = json.loads(zf.read(gltfs[0]).decode("utf-8"))
                        files = {Path(n).name: zf.read(n) for n in zf.namelist()}
                        for n in zf.namelist():
                            files[n] = zf.read(n)
                        dst.write_bytes(pack_gltf_to_glb(gjson, files))
            else:
                return {"id": local_id, "ok": False, "err": f"unknown magic {raw[:8]}"}
        except Exception as ex:
            return {"id": local_id, "ok": False, "err": str(ex)}
    info = inspect_glb(dst)
    return {
        "id": local_id, "ok": info["valid"], "source": "BlenderKit",
        "name": it["name"], "author": it["author"], "license": "CC0 1.0",
        "url": f"https://www.blenderkit.com/asset-gallery-detail/{it['assetBaseId']}/",
        "room": room, **info,
    }


def download_ph(spec):
    local_id, ph_id, room = spec
    dst = COL / f"{local_id}.glb"
    if not (dst.exists() and dst.stat().st_size > 1024):
        try:
            files_meta = json.loads(fetch_bytes(f"https://api.polyhaven.com/files/{ph_id}", 20).decode("utf-8"))
            gltf_sec = files_meta.get("gltf", {})
            res = "1k" if "1k" in gltf_sec else ("2k" if "2k" in gltf_sec else next(iter(gltf_sec.keys())))
            entry = gltf_sec[res]["gltf"]
            main_bytes = fetch_bytes(entry["url"], 30)
            gjson = json.loads(main_bytes.decode("utf-8"))
            inc = {}
            for rel, sub in entry.get("include", {}).items():
                data = fetch_bytes(sub["url"], 30)
                inc[rel] = data
                inc[Path(rel).name] = data
            dst.write_bytes(pack_gltf_to_glb(gjson, inc))
        except Exception as ex:
            return {"id": local_id, "ok": False, "err": str(ex)}
    info = inspect_glb(dst)
    return {
        "id": local_id, "ok": info["valid"], "source": "Poly Haven",
        "name": ph_id, "author": "Poly Haven", "license": "CC0 1.0",
        "url": f"https://polyhaven.com/a/{ph_id}",
        "room": room, **info,
    }


def download_kh(spec):
    local_id, kh_name, room, lic = spec
    dst = COL / f"{local_id}.glb"
    if not (dst.exists() and dst.stat().st_size > 1024):
        url = f"https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Assets/main/Models/{kh_name}/glTF-Binary/{kh_name}.glb"
        try:
            raw = fetch_bytes(url, 45)
            dst.write_bytes(raw)
        except Exception as ex:
            return {"id": local_id, "ok": False, "err": str(ex)}
    info = inspect_glb(dst)
    return {
        "id": local_id, "ok": info["valid"], "source": "Khronos glTF-Sample-Assets",
        "name": kh_name, "author": "Khronos Group / Contributors", "license": lic,
        "url": f"https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/{kh_name}",
        "room": room, **info,
    }


def download_acg(spec):
    local_id, asset_id, usage = spec
    expected = PBR_DIR / f"{local_id}_Color.jpg"
    if not (expected.exists() and expected.stat().st_size > 5000):
        url = f"https://ambientcg.com/get?file={asset_id}_2K-JPG.zip"
        try:
            raw = fetch_bytes(url, 60)
            with zipfile.ZipFile(io.BytesIO(raw)) as zf:
                found = []
                for name in zf.namelist():
                    lo = name.lower()
                    if not lo.endswith(".jpg"):
                        continue
                    for tag in ("Color", "NormalGL", "Roughness", "AmbientOcclusion", "Metalness"):
                        if f"_{tag.lower()}.jpg" in lo:
                            (PBR_DIR / f"{local_id}_{tag}.jpg").write_bytes(zf.read(name))
                            found.append(tag)
                if "Color" not in found:
                    return {"id": local_id, "ok": False, "err": f"No Color map in {asset_id}"}
        except Exception as ex:
            return {"id": local_id, "ok": False, "err": str(ex)}
    maps = [t for t in ("Color", "NormalGL", "Roughness", "AmbientOcclusion", "Metalness") if (PBR_DIR / f"{local_id}_{t}.jpg").exists()]
    kb = sum((PBR_DIR / f"{local_id}_{t}.jpg").stat().st_size for t in maps) / 1024
    return {
        "id": local_id, "ok": True, "source": "ambientCG", "name": asset_id,
        "author": "ambientCG (Lennart Demes)", "license": "CC0 1.0",
        "url": f"https://ambientcg.com/view?id={asset_id}",
        "usage": usage, "maps": maps, "size_kb": round(kb, 1),
    }


print(f"Downloading {len(BK_SPECS)} BlenderKit + {len(PH_SPECS)} Poly Haven + {len(KH_SPECS)} Khronos GLBs + {len(ACG_MATS)} ambientCG 2K PBR sets...")
manifest = {"models": [], "materials": []}

with concurrent.futures.ThreadPoolExecutor(max_workers=10) as ex:
    futs = []
    for s in BK_SPECS:
        futs.append(("m", ex.submit(download_bk, s)))
    for s in PH_SPECS:
        futs.append(("m", ex.submit(download_ph, s)))
    for s in KH_SPECS:
        futs.append(("m", ex.submit(download_kh, s)))
    for s in ACG_MATS:
        futs.append(("p", ex.submit(download_acg, s)))

    for kind, f in futs:
        res = f.result()
        if kind == "m":
            manifest["models"].append(res)
        else:
            manifest["materials"].append(res)

ok_m = [m for m in manifest["models"] if m.get("ok")]
fail_m = [m for m in manifest["models"] if not m.get("ok")]
ok_p = [p for p in manifest["materials"] if p.get("ok")]
fail_p = [p for p in manifest["materials"] if not p.get("ok")]

(TESTS / "nextgen_manifest.json").write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8")

total_mb = sum(m.get("size_kb", 0) for m in ok_m) / 1024
pbr_mb = sum(p.get("size_kb", 0) for p in ok_p) / 1024
print(f"\nDONE! Models OK: {len(ok_m)}/{len(manifest['models'])} ({total_mb:.1f} MB) | PBR OK: {len(ok_p)}/{len(manifest['materials'])} ({pbr_mb:.1f} MB)")
if fail_m:
    print("FAILED MODELS:", [(m["id"], m.get("err")) for m in fail_m])
if fail_p:
    print("FAILED PBR:", [(p["id"], p.get("err")) for p in fail_p])
heavy = sorted([m for m in ok_m if m.get("size_kb", 0) > 6000 or m.get("triangles", 0) > 120000], key=lambda x: -x.get("size_kb", 0))
if heavy:
    print("\nHEAVY MODELS (>6MB or >120k tris):")
    for m in heavy:
        print(f"  {m['id']:26s} {m['size_kb']/1024:6.2f} MB | {m.get('triangles',0):7d} tris | ext={m.get('ext_required')}")
exts = set()
for m in ok_m:
    exts.update(m.get("ext_required", []))
print("\nAll extensionsRequired across GLBs:", sorted(exts))
