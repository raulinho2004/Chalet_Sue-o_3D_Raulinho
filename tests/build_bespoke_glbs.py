"""Generador procedural de 24 modelos GLB esculpidos de lujo contemporáneo italiano
(Minotti, Poliform, Kettal, Technogym, RED, La Marzocco, Pioneer DJ, Duravit)
con geometría suavizada, normales continuas y materiales PBR glTF 2.0 autocontenidos.
"""
import json
import math
import struct
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
COL = ROOT / "public" / "collection"
COL.mkdir(parents=True, exist_ok=True)
PI = math.pi


class GLBBuilder:
    def __init__(self, name: str):
        self.name = name
        self.materials = []
        self.mat_idx = {}
        self.parts = []  # list of (mat_index, positions, normals, uvs, indices)

    def mat(self, name, rgba, metallic=0.0, roughness=0.5, emissive=None, alpha_mode=None, double_sided=False):
        if name in self.mat_idx:
            return self.mat_idx[name]
        m = {
            "name": name,
            "pbrMetallicRoughness": {
                "baseColorFactor": list(rgba),
                "metallicFactor": float(metallic),
                "roughnessFactor": float(roughness),
            },
        }
        if emissive is not None:
            m["emissiveFactor"] = list(emissive)
        if alpha_mode:
            m["alphaMode"] = alpha_mode
        if double_sided:
            m["doubleSided"] = True
        idx = len(self.materials)
        self.materials.append(m)
        self.mat_idx[name] = idx
        return idx

    def add_mesh(self, mat_i, verts, uvs, tris, transform=None):
        # Compute smooth vertex normals from triangles
        nv = len(verts)
        if transform is not None:
            verts = [transform(v) for v in verts]
        norms = [[0.0, 0.0, 0.0] for _ in range(nv)]
        for a, b, c in tris:
            va, vb, vc = verts[a], verts[b], verts[c]
            ux, uy, uz = vb[0] - va[0], vb[1] - va[1], vb[2] - va[2]
            vx, vy, vz = vc[0] - va[0], vc[1] - va[1], vc[2] - va[2]
            nx, ny, nz = uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx
            for k in (a, b, c):
                norms[k][0] += nx
                norms[k][1] += ny
                norms[k][2] += nz
        for n in norms:
            l = math.sqrt(n[0] * n[0] + n[1] * n[1] + n[2] * n[2]) or 1.0
            n[0] /= l
            n[1] /= l
            n[2] /= l
        flat_idx = [i for t in tris for i in t]
        self.parts.append((mat_i, verts, norms, uvs, flat_idx))

    def bevel_box(self, mat_i, cx, cy, cz, w, h, d, b=0.016, rot=(0, 0, 0), puff=0.0):
        """Crisp architectural beveled box: flat faces, smooth 3-step chamfered edges, zero seam artifacts."""
        hx, hy, hz = w * 0.5, h * 0.5, d * 0.5
        bv = max(0.002, min(b, hx * 0.42, hy * 0.42, hz * 0.42))
        ix, iy, iz = hx - bv, hy - bv, hz - bv
        cx_r, sx_r = math.cos(rot[0]), math.sin(rot[0])
        cy_r, sy_r = math.cos(rot[1]), math.sin(rot[1])
        cz_r, sz_r = math.cos(rot[2]), math.sin(rot[2])

        def xform(x, y, z):
            if puff and y > iy * 0.5:
                fx = max(0.0, 1.0 - (x / (hx + 1e-6)) ** 2)
                fz = max(0.0, 1.0 - (z / (hz + 1e-6)) ** 2)
                y += puff * fx * fz
            y1, z1 = y * cx_r - z * sx_r, y * sx_r + z * cx_r
            x2, z2 = x * cy_r + z1 * sy_r, -x * sy_r + z1 * cy_r
            x3, y3 = x2 * cz_r - y1 * sz_r, x2 * sz_r + y1 * cz_r
            return (cx + x3, cy + y3, cz + z2)

        # Build clean rounded-cube grid by projecting a subdivided cube onto its inner core + bevel radius
        N = 5  # steps per axis: gives crisp flat interior + 2-ring smooth bevel on every edge
        vals = [-1.0, -0.94, -0.78, 0.78, 0.94, 1.0]
        verts, uvs, tris = [], [], []
        face_defs = [
            (lambda u, v: (u, v, 1.0), 1),
            (lambda u, v: (-u, v, -1.0), 1),
            (lambda u, v: (1.0, v, -u), 1),
            (lambda u, v: (-1.0, v, u), 1),
            (lambda u, v: (u, 1.0, -v), 1),
            (lambda u, v: (u, -1.0, v), 1),
        ]
        m = len(vals)
        for fn, _ in face_defs:
            base = len(verts)
            for j in range(m):
                for i in range(m):
                    px, py, pz = fn(vals[i], vals[j])
                    # Map cube point to beveled box surface
                    ax, ay, az = px * hx, py * hy, pz * hz
                    qx = max(-ix, min(ix, ax))
                    qy = max(-iy, min(iy, ay))
                    qz = max(-iz, min(iz, az))
                    dx, dy, dz = ax - qx, ay - qy, az - qz
                    dl = math.sqrt(dx * dx + dy * dy + dz * dz)
                    if dl > 1e-7:
                        ax = qx + dx / dl * bv
                        ay = qy + dy / dl * bv
                        az = qz + dz / dl * bv
                    verts.append(xform(ax, ay, az))
                    uvs.append(((vals[i] + 1.0) * 0.5, (vals[j] + 1.0) * 0.5))
            for j in range(m - 1):
                for i in range(m - 1):
                    a = base + j * m + i
                    b1 = a + 1
                    c = a + m
                    d_i = c + 1
                    tris.append((a, b1, c))
                    tris.append((b1, d_i, c))
        self.add_mesh(mat_i, verts, uvs, tris)

    def rounded_box(self, mat_i, cx, cy, cz, w, h, d, r=0.025, segs=4, rot=(0, 0, 0), pinch=0.0, puff=0.0):
        """Superellipsoid / pillowed rounded box with smooth continuous normals."""
        rx, ry, rz = w * 0.5, h * 0.5, d * 0.5
        e = max(0.12, min(0.85, r / max(0.001, min(rx, ry, rz)) * 1.4))
        nu = max(12, segs * 6)
        nv = max(8, segs * 4)
        verts, uvs, tris = [], [], []
        cx_r, sx_r = math.cos(rot[0]), math.sin(rot[0])
        cy_r, sy_r = math.cos(rot[1]), math.sin(rot[1])
        cz_r, sz_r = math.cos(rot[2]), math.sin(rot[2])

        def spow(val, p):
            return math.copysign(abs(val) ** p, val)

        for iv in range(nv + 1):
            v = iv / nv
            phi = (v - 0.5) * PI
            cp, sp = math.cos(phi), math.sin(phi)
            for iu in range(nu + 1):
                u = iu / nu
                th = u * 2.0 * PI
                ct, st = math.cos(th), math.sin(th)
                x = rx * spow(cp, e) * spow(ct, e)
                y = ry * spow(sp, e)
                z = rz * spow(cp, e) * spow(st, e)
                if puff:
                    belly = math.cos(x / (rx + 1e-6) * PI * 0.5) * math.cos(z / (rz + 1e-6) * PI * 0.5)
                    y += math.copysign(puff * belly, y) if abs(y) > 1e-4 else 0.0
                if pinch:
                    edge = abs(cp)
                    y *= (1.0 - pinch * (edge ** 4))
                # Rotate X -> Y -> Z
                y1, z1 = y * cx_r - z * sx_r, y * sx_r + z * cx_r
                x2, z2 = x * cy_r + z1 * sy_r, -x * sy_r + z1 * cy_r
                x3, y3 = x2 * cz_r - y1 * sz_r, x2 * sz_r + y1 * cz_r
                verts.append((cx + x3, cy + y3, cz + z2))
                uvs.append((u * 2.0, v))
        stride = nu + 1
        for iv in range(nv):
            for iu in range(nu):
                a = iv * stride + iu
                b = a + 1
                c = a + stride
                d_i = c + 1
                tris.append((a, c, b))
                tris.append((b, c, d_i))
        self.add_mesh(mat_i, verts, uvs, tris)

    def box(self, mat_i, cx, cy, cz, w, h, d, rot=(0, 0, 0)):
        """Crisp architectural box with separate face normals."""
        hx, hy, hz = w * 0.5, h * 0.5, d * 0.5
        cx_r, sx_r = math.cos(rot[0]), math.sin(rot[0])
        cy_r, sy_r = math.cos(rot[1]), math.sin(rot[1])
        cz_r, sz_r = math.cos(rot[2]), math.sin(rot[2])

        def xform(x, y, z):
            y1, z1 = y * cx_r - z * sx_r, y * sx_r + z * cx_r
            x2, z2 = x * cy_r + z1 * sy_r, -x * sy_r + z1 * cy_r
            x3, y3 = x2 * cz_r - y1 * sz_r, x2 * sz_r + y1 * cz_r
            return (cx + x3, cy + y3, cz + z2)

        faces = [
            ((-hx, -hy, hz), (hx, -hy, hz), (hx, hy, hz), (-hx, hy, hz)),
            ((hx, -hy, -hz), (-hx, -hy, -hz), (-hx, hy, -hz), (hx, hy, -hz)),
            ((-hx, hy, hz), (hx, hy, hz), (hx, hy, -hz), (-hx, hy, -hz)),
            ((-hx, -hy, -hz), (hx, -hy, -hz), (hx, -hy, hz), (-hx, -hy, hz)),
            ((hx, -hy, hz), (hx, -hy, -hz), (hx, hy, -hz), (hx, hy, hz)),
            ((-hx, -hy, -hz), (-hx, -hy, hz), (-hx, hy, hz), (-hx, hy, -hz)),
        ]
        verts, uvs, tris = [], [], []
        for f in faces:
            base = len(verts)
            for p in f:
                verts.append(xform(*p))
            uvs.extend([(0, 0), (1, 0), (1, 1), (0, 1)])
            tris.append((base, base + 1, base + 2))
            tris.append((base, base + 2, base + 3))
        self.add_mesh(mat_i, verts, uvs, tris)

    def cylinder(self, mat_i, cx, cy, cz, rt, rb, h, segs=24, rot=(0, 0, 0), sx=1.0, sz=1.0):
        """Smooth cylinder with top/bottom caps."""
        hh = h * 0.5
        cx_r, sx_r = math.cos(rot[0]), math.sin(rot[0])
        cy_r, sy_r = math.cos(rot[1]), math.sin(rot[1])
        cz_r, sz_r = math.cos(rot[2]), math.sin(rot[2])

        def xform(x, y, z):
            x *= sx
            z *= sz
            y1, z1 = y * cx_r - z * sx_r, y * sx_r + z * cx_r
            x2, z2 = x * cy_r + z1 * sy_r, -x * sy_r + z1 * cy_r
            x3, y3 = x2 * cz_r - y1 * sz_r, x2 * sz_r + y1 * cz_r
            return (cx + x3, cy + y3, cz + z2)

        verts, uvs, tris = [], [], []
        # Side wall
        for i in range(segs + 1):
            u = i / segs
            a = u * 2.0 * PI
            ca, sa = math.cos(a), math.sin(a)
            verts.append(xform(rb * ca, -hh, rb * sa))
            uvs.append((u, 0.0))
            verts.append(xform(rt * ca, hh, rt * sa))
            uvs.append((u, 1.0))
        for i in range(segs):
            k = i * 2
            tris.append((k, k + 1, k + 2))
            tris.append((k + 2, k + 1, k + 3))
        # Top cap
        tc = len(verts)
        verts.append(xform(0, hh, 0))
        uvs.append((0.5, 0.5))
        for i in range(segs + 1):
            a = (i / segs) * 2.0 * PI
            verts.append(xform(rt * math.cos(a), hh, rt * math.sin(a)))
            uvs.append((0.5 + 0.5 * math.cos(a), 0.5 + 0.5 * math.sin(a)))
        for i in range(segs):
            tris.append((tc, tc + 1 + i + 1, tc + 1 + i))
        # Bottom cap
        bc = len(verts)
        verts.append(xform(0, -hh, 0))
        uvs.append((0.5, 0.5))
        for i in range(segs + 1):
            a = (i / segs) * 2.0 * PI
            verts.append(xform(rb * math.cos(a), -hh, rb * math.sin(a)))
            uvs.append((0.5 + 0.5 * math.cos(a), 0.5 + 0.5 * math.sin(a)))
        for i in range(segs):
            tris.append((bc, bc + 1 + i, bc + 1 + i + 1))
        self.add_mesh(mat_i, verts, uvs, tris)

    def lathe(self, mat_i, profile, cx=0.0, cy=0.0, cz=0.0, segs=36, sx=1.0, sz=1.0, flute_n=0, flute_amp=0.0):
        """High-detail revolution surface with optional architectural fluting."""
        verts, uvs, tris = [], [], []
        np = len(profile)
        for j, (r, y) in enumerate(profile):
            v = j / max(1, np - 1)
            for i in range(segs + 1):
                u = i / segs
                a = u * 2.0 * PI
                rr = r * (1.0 + flute_amp * math.cos(a * flute_n)) if flute_n else r
                verts.append((cx + rr * sx * math.cos(a), cy + y, cz + rr * sz * math.sin(a)))
                uvs.append((u * 2.0, v))
        stride = segs + 1
        for j in range(np - 1):
            for i in range(segs):
                a = j * stride + i
                b = a + 1
                c = a + stride
                d_i = c + 1
                tris.append((a, c, b))
                tris.append((b, c, d_i))
        self.add_mesh(mat_i, verts, uvs, tris)

    def tube(self, mat_i, pts, radius, radial=12, r_end=None):
        """Smooth swept circular tube along polyline pts."""
        if len(pts) < 2:
            return
        verts, uvs, tris = [], [], []
        n = len(pts)
        prev_up = (0.0, 1.0, 0.0)
        for idx, p in enumerate(pts):
            t = idx / (n - 1)
            rad = radius if r_end is None else radius + (r_end - radius) * t
            if idx == 0:
                tx, ty, tz = pts[1][0] - p[0], pts[1][1] - p[1], pts[1][2] - p[2]
            elif idx == n - 1:
                tx, ty, tz = p[0] - pts[-2][0], p[1] - pts[-2][1], p[2] - pts[-2][2]
            else:
                tx, ty, tz = pts[idx + 1][0] - pts[idx - 1][0], pts[idx + 1][1] - pts[idx - 1][1], pts[idx + 1][2] - pts[idx - 1][2]
            tl = math.sqrt(tx * tx + ty * ty + tz * tz) or 1.0
            tx, ty, tz = tx / tl, ty / tl, tz / tl
            ux, uy, uz = prev_up
            if abs(tx * ux + ty * uy + tz * uz) > 0.92:
                ux, uy, uz = (1.0, 0.0, 0.0)
            # side = cross(T, U)
            sx = ty * uz - tz * uy
            sy = tz * ux - tx * uz
            sz = tx * uy - ty * ux
            sl = math.sqrt(sx * sx + sy * sy + sz * sz) or 1.0
            sx, sy, sz = sx / sl, sy / sl, sz / sl
            # up = cross(side, T)
            nx = sy * tz - sz * ty
            ny = sz * tx - sx * tz
            nz = sx * ty - sy * tx
            prev_up = (nx, ny, nz)
            for j in range(radial + 1):
                a = (j / radial) * 2.0 * PI
                ca, sa = math.cos(a), math.sin(a)
                vx = p[0] + rad * (ca * sx + sa * nx)
                vy = p[1] + rad * (ca * sy + sa * ny)
                vz = p[2] + rad * (ca * sz + sa * nz)
                verts.append((vx, vy, vz))
                uvs.append((j / radial, t))
        stride = radial + 1
        for i in range(n - 1):
            for j in range(radial):
                a = i * stride + j
                b = a + 1
                c = a + stride
                d_i = c + 1
                tris.append((a, c, b))
                tris.append((b, c, d_i))
        self.add_mesh(mat_i, verts, uvs, tris)

    def surface_grid(self, mat_i, grid_fn, nu=28, nv=28):
        """Parametric organic surface (draped duvets, throws, ergonomic shells)."""
        verts, uvs, tris = [], [], []
        for iv in range(nv + 1):
            v = iv / nv
            for iu in range(nu + 1):
                u = iu / nu
                verts.append(grid_fn(u, v))
                uvs.append((u, v))
        stride = nu + 1
        for iv in range(nv):
            for iu in range(nu):
                a = iv * stride + iu
                b = a + 1
                c = a + stride
                d_i = c + 1
                tris.append((a, c, b))
                tris.append((b, c, d_i))
        self.add_mesh(mat_i, verts, uvs, tris)

    def save(self, path: Path) -> dict:
        # Merge parts sharing same material for minimal draw calls!
        merged = {}
        for mat_i, verts, norms, uvs, idxs in self.parts:
            if mat_i not in merged:
                merged[mat_i] = ([], [], [], [])
            mv, mn, mu, mi = merged[mat_i]
            base = len(mv)
            mv.extend(verts)
            mn.extend(norms)
            mu.extend(uvs)
            mi.extend([k + base for k in idxs])

        buf = bytearray()
        buffer_views = []
        accessors = []
        primitives = []
        total_tris = 0

        def push_bv(raw_bytes, target):
            while len(buf) % 4 != 0:
                buf.append(0)
            off = len(buf)
            buf.extend(raw_bytes)
            idx = len(buffer_views)
            buffer_views.append({"buffer": 0, "byteOffset": off, "byteLength": len(raw_bytes), "target": target})
            return idx

        for mat_i, (mv, mn, mu, mi) in merged.items():
            total_tris += len(mi) // 3
            pos_raw = struct.pack(f"<{len(mv)*3}f", *[c for v in mv for c in v])
            nrm_raw = struct.pack(f"<{len(mn)*3}f", *[c for v in mn for c in v])
            uv_raw = struct.pack(f"<{len(mu)*2}f", *[c for v in mu for c in v])
            use_u32 = len(mv) > 65535
            idx_raw = struct.pack(f"<{len(mi)}{'I' if use_u32 else 'H'}", *mi)

            bv_pos = push_bv(pos_raw, 34962)
            bv_nrm = push_bv(nrm_raw, 34962)
            bv_uv = push_bv(uv_raw, 34962)
            bv_idx = push_bv(idx_raw, 34963)

            mn_p = [min(v[k] for v in mv) for k in range(3)]
            mx_p = [max(v[k] for v in mv) for k in range(3)]

            acc_pos = len(accessors)
            accessors.append({"bufferView": bv_pos, "componentType": 5126, "count": len(mv), "type": "VEC3", "min": mn_p, "max": mx_p})
            acc_nrm = len(accessors)
            accessors.append({"bufferView": bv_nrm, "componentType": 5126, "count": len(mn), "type": "VEC3"})
            acc_uv = len(accessors)
            accessors.append({"bufferView": bv_uv, "componentType": 5126, "count": len(mu), "type": "VEC2"})
            acc_idx = len(accessors)
            accessors.append({"bufferView": bv_idx, "componentType": 5125 if use_u32 else 5123, "count": len(mi), "type": "SCALAR"})

            primitives.append({
                "attributes": {"POSITION": acc_pos, "NORMAL": acc_nrm, "TEXCOORD_0": acc_uv},
                "indices": acc_idx,
                "material": mat_i,
            })

        while len(buf) % 4 != 0:
            buf.append(0)

        gltf = {
            "asset": {"version": "2.0", "generator": "VillaSitgesNextGen-Bespoke"},
            "scene": 0,
            "scenes": [{"nodes": [0]}],
            "nodes": [{"mesh": 0, "name": self.name}],
            "meshes": [{"name": self.name, "primitives": primitives}],
            "materials": self.materials,
            "buffers": [{"byteLength": len(buf)}],
            "bufferViews": buffer_views,
            "accessors": accessors,
        }
        jbytes = json.dumps(gltf, separators=(",", ":")).encode("utf-8")
        while len(jbytes) % 4 != 0:
            jbytes += b" "
        total = 12 + 8 + len(jbytes) + 8 + len(buf)
        out = bytearray()
        out.extend(struct.pack("<III", 0x46546C67, 2, total))
        out.extend(struct.pack("<II", len(jbytes), 0x4E4F534A))
        out.extend(jbytes)
        out.extend(struct.pack("<II", len(buf), 0x004E4942))
        out.extend(buf)
        path.write_bytes(bytes(out))
        return {"id": self.name, "size_kb": round(len(out) / 1024, 1), "triangles": total_tris}


def build_all():
    built = []

    def add_common_mats(b: GLBBuilder):
        return {
            "ivory": b.mat("boucle_ivory", (0.88, 0.85, 0.80, 1.0), 0.0, 0.92, double_sided=True),
            "stone": b.mat("linen_stone", (0.72, 0.69, 0.64, 1.0), 0.0, 0.90, double_sided=True),
            "taupe": b.mat("cashmere_taupe", (0.50, 0.46, 0.41, 1.0), 0.0, 0.90, double_sided=True),
            "charcoal": b.mat("wool_charcoal", (0.16, 0.17, 0.19, 1.0), 0.0, 0.88, double_sided=True),
            "leather": b.mat("leather_anthracite", (0.11, 0.12, 0.14, 1.0), 0.05, 0.42),
            "walnut": b.mat("walnut_smoked", (0.14, 0.095, 0.065, 1.0), 0.02, 0.52),
            "black": b.mat("steel_matte_black", (0.06, 0.065, 0.072, 1.0), 0.82, 0.34),
            "chrome": b.mat("steel_brushed", (0.80, 0.82, 0.85, 1.0), 0.92, 0.22),
            "brass": b.mat("brass_champagne", (0.78, 0.64, 0.40, 1.0), 0.88, 0.28),
            "porcelain": b.mat("porcelain_white", (0.95, 0.95, 0.94, 1.0), 0.0, 0.15, double_sided=True),
            "marble_dark": b.mat("nero_marquina", (0.07, 0.075, 0.085, 1.0), 0.05, 0.18),
            "travertine": b.mat("travertine", (0.81, 0.77, 0.70, 1.0), 0.0, 0.52, double_sided=True),
            "rubber": b.mat("rubber_matte", (0.08, 0.085, 0.09, 1.0), 0.02, 0.88),
            "teal": b.mat("accent_teal", (0.07, 0.54, 0.52, 1.0), 0.05, 0.52),
            "orange": b.mat("accent_orange", (0.92, 0.38, 0.08, 1.0), 0.05, 0.48),
            "led_warm": b.mat("led_warm", (1.0, 0.93, 0.80, 1.0), 0.0, 0.2, emissive=(1.0, 0.82, 0.55)),
            "led_orange": b.mat("led_orange", (1.0, 0.55, 0.15, 1.0), 0.0, 0.2, emissive=(1.0, 0.45, 0.05)),
            "led_cyan": b.mat("led_cyan", (0.35, 0.85, 1.0, 1.0), 0.0, 0.2, emissive=(0.15, 0.75, 1.0)),
            "led_red": b.mat("led_red", (1.0, 0.2, 0.2, 1.0), 0.0, 0.2, emissive=(0.95, 0.12, 0.12)),
            "glass_dark": b.mat("glass_smoked", (0.10, 0.14, 0.18, 0.65), 0.15, 0.08, alpha_mode="BLEND"),
            "screen": b.mat("oled_dark", (0.05, 0.07, 0.10, 1.0), 0.1, 0.12, emissive=(0.06, 0.14, 0.20)),
            "olive_leaf": b.mat("olive_foliage", (0.24, 0.34, 0.20, 1.0), 0.0, 0.86, double_sided=True),
            "olive_bark": b.mat("olive_bark", (0.28, 0.23, 0.18, 1.0), 0.0, 0.92),
        }

    # 1. MINOTTI HAMILTON/FREEMAN MODULAR L-SOFA (Living Room Hero!)
    # Local origin centered: main run along Z (4.4m), chaise wing along +X at -Z end (3.3m total X)
    b = GLBBuilder("bespoke_minotti_sofa_l")
    m = add_common_mats(b)
    # Recessed black aluminum feet & walnut architectural plinth
    for fx in (-1.50, -0.45, 0.45, 1.45):
        for fz in (-2.05, -0.95):
            b.cylinder(m["black"], fx, 0.045, fz, 0.022, 0.018, 0.09, 12)
    for fz in (-0.2, 0.9, 1.95):
        for fx in (-1.50, -0.45):
            b.cylinder(m["black"], fx, 0.045, fz, 0.022, 0.018, 0.09, 12)
    b.bevel_box(m["walnut"], -0.98, 0.15, 0.0, 1.24, 0.12, 4.34, b=0.012)
    b.bevel_box(m["walnut"], 0.60, 0.15, -1.55, 2.04, 0.12, 1.24, b=0.012)
    # Main run: 4 sleek Minotti Hamilton low-profile bouclé seat cushions + tailored backrests
    for i in range(4):
        cz = -1.60 + i * 1.06
        b.bevel_box(m["ivory"], -0.94, 0.33, cz, 1.12, 0.23, 1.03, b=0.036, puff=0.014)
        b.bevel_box(m["ivory"], -1.44, 0.58, cz, 0.22, 0.46, 1.03, b=0.030, rot=(0, 0, -0.07))
        b.bevel_box(m["ivory"], -1.26, 0.59, cz, 0.18, 0.38, 0.94, b=0.038, rot=(0, 0, -0.15), puff=0.012)
    # South armrest
    b.bevel_box(m["ivory"], -0.96, 0.41, 2.13, 1.18, 0.40, 0.19, b=0.028)
    # North chaise return: 2 wide architectural seats + backrest
    for i in range(2):
        cx = 0.08 + i * 1.02
        b.bevel_box(m["ivory"], cx, 0.33, -1.52, 0.99, 0.23, 1.12, b=0.036, puff=0.014)
        b.bevel_box(m["ivory"], cx, 0.58, -2.04, 0.99, 0.46, 0.22, b=0.030, rot=(0.07, 0, 0))
        b.bevel_box(m["ivory"], cx, 0.59, -1.86, 0.90, 0.38, 0.18, b=0.038, rot=(0.15, 0, 0), puff=0.012)
    b.bevel_box(m["ivory"], 1.59, 0.41, -1.55, 0.19, 0.40, 1.18, b=0.028)
    # Sculpted accent throw pillows (stone, charcoal, taupe — Minotti editorial styling)
    for pz, matk, ry in [(-1.55, "charcoal", 0.32), (-0.52, "stone", -0.18), (0.55, "taupe", 0.24), (1.58, "charcoal", -0.26)]:
        b.rounded_box(m[matk], -1.08, 0.56, pz, 0.15, 0.36, 0.42, r=0.045, segs=4, rot=(0.04, ry, -0.22), pinch=0.12, puff=0.022)
    b.rounded_box(m["stone"], 0.22, 0.56, -1.68, 0.42, 0.36, 0.15, r=0.045, segs=4, rot=(0.22, -0.24, 0.04), pinch=0.12, puff=0.022)
    # Draped cashmere throw cleanly resting ABOVE chaise seat (y=0.478, zero clipping!)
    def throw_fn(u, v):
        x = 0.72 + u * 0.62
        z = -1.96 + v * 1.12
        if z < -0.92:
            y = 0.482 + 0.008 * math.sin(u * PI * 4.0) * math.sin(v * PI) + 0.005 * math.cos(v * PI * 5.0)
        else:
            drop = (z - (-0.92)) / 0.24
            y = 0.482 - drop * 0.31
            z = -0.92 + 0.042 * math.sin(drop * PI * 0.5) + 0.006 * math.sin(u * PI * 6.0)
        return (x, y, z)
    b.surface_grid(m["charcoal"], throw_fn, 18, 22)
    built.append(b.save(COL / "bespoke_minotti_sofa_l.glb"))

    # 2 & 3. POLIFORM / B&B ITALIA ARCHITECTURAL BEDS (Master Super-King & Guest Queen)
    for bid, W, L, accent_k in [("bespoke_master_bed", 2.22, 2.24, "taupe"), ("bespoke_guest_bed", 1.88, 2.12, "stone")]:
        b = GLBBuilder(bid)
        m = add_common_mats(b)
        # Recessed dark plinth legs
        for lx in (-W * 0.42, W * 0.42):
            for lz in (-L * 0.42, L * 0.42):
                b.cylinder(m["black"], lx, 0.05, lz, 0.025, 0.02, 0.10, 12)
        # Upholstered Italian platform frame
        b.bevel_box(m["charcoal"], 0, 0.22, 0.0, W, 0.26, L, b=0.022)
        # Soft padded low headboard cushion
        b.bevel_box(m["charcoal"], 0, 0.68, -L * 0.48, W + 0.08, 0.78, 0.14, b=0.028)
        # Crisp white mattress
        mw, ml = W - 0.14, L - 0.18
        b.bevel_box(m["porcelain"], 0, 0.44, 0.04, mw, 0.24, ml, b=0.025)
        # Smooth organic draped duvet covering lower 78% of bed (ZERO box edges!)
        def duvet_fn(u, v, _mw=mw, _ml=ml):
            x = (u - 0.5) * (_mw + 0.26)
            z = -_ml * 0.22 + v * (_ml * 0.78 + 0.14)
            # Soft wrap over left/right & foot edges
            ax = abs(x) / (_mw * 0.5)
            az = max(0.0, (z - _ml * 0.48) / 0.18)
            ripple = 0.018 * math.sin(u * PI * 5.0 + v * 2.0) * math.sin(v * PI) + 0.010 * math.cos(v * PI * 7.0)
            y = 0.585 + ripple
            if ax > 0.94:
                drop = min(1.0, (ax - 0.94) / 0.22)
                y -= drop * 0.24
                x = math.copysign(_mw * 0.5 * 0.94 + drop * 0.075, x)
            if az > 0.0:
                d2 = min(1.0, az)
                y -= d2 * 0.22
                z = _ml * 0.48 + d2 * 0.065
            # Folded top collar roll at v=0
            if v < 0.08:
                y += 0.028 * math.sin((v / 0.08) * PI)
            return (x, max(0.24, y), z)
        b.surface_grid(m["ivory"], duvet_fn, 28, 28)
        # Cleanly layered folded cashmere runner at foot of bed (strictly ABOVE duvet — zero clipping!)
        def runner_fn(u, v, _mw=mw, _ml=ml):
            x = (u - 0.5) * (_mw + 0.30)
            z = _ml * 0.18 + v * 0.56
            ax = abs(x) / (_mw * 0.5)
            ripple = 0.006 * math.sin(u * PI * 5.0) + 0.005 * math.sin(v * PI)
            y = 0.642 + ripple
            if ax > 0.94:
                drop = min(1.0, (ax - 0.94) / 0.24)
                y -= drop * 0.30
                x = math.copysign(_mw * 0.5 * 0.94 + drop * 0.095, x)
            return (x, max(0.22, y), z)
        b.surface_grid(m[accent_k], runner_fn, 22, 14)
        # 2 Large tailored hotel sleeping pillows + 2 lumbar cushions + 1 sculptural center bolster
        for sx in (-mw * 0.24, mw * 0.24):
            b.bevel_box(m["porcelain"], sx, 0.72, -ml * 0.35, mw * 0.43, 0.36, 0.17, b=0.042, rot=(-0.26, 0, 0), puff=0.015)
            b.bevel_box(m["stone"], sx * 0.86, 0.68, -ml * 0.22, mw * 0.31, 0.28, 0.13, b=0.036, rot=(-0.20, sx * 0.12, 0), puff=0.012)
        b.bevel_box(m["charcoal"], 0, 0.64, -ml * 0.11, 0.54, 0.20, 0.12, b=0.032, rot=(-0.14, 0, 0), puff=0.010)
        built.append(b.save(COL / f"{bid}.glb"))

    # 4. KETTAL / VONDOM SCULPTED DESIGNER SUN LOUNGER
    b = GLBBuilder("bespoke_kettal_lounger")
    m = add_common_mats(b)
    # Sleek matte-black curved sled frame
    for sz in (-0.36, 0.36):
        b.tube(m["black"], [(-0.98, 0.03, sz), (-0.92, 0.26, sz), (0.88, 0.26, sz), (0.96, 0.03, sz)], 0.020, 10)
        b.tube(m["black"], [(-0.96, 0.03, sz), (0.94, 0.03, sz)], 0.018, 10)
    for sx in (-0.85, -0.3, 0.3, 0.82):
        b.cylinder(m["black"], sx, 0.25, 0.0, 0.015, 0.015, 0.72, 10, rot=(PI / 2, 0, 0))
    # Sculpted 2-section ergonomic cream pad seated flush on black aluminum frame
    b.bevel_box(m["ivory"], 0.24, 0.31, 0.0, 1.38, 0.10, 0.72, b=0.024, puff=0.008)
    b.bevel_box(m["ivory"], -0.67, 0.48, 0.0, 0.74, 0.10, 0.72, b=0.024, rot=(0, 0, -0.46), puff=0.008)
    # Cylindrical charcoal headrest bolster
    b.cylinder(m["charcoal"], -0.84, 0.63, 0.0, 0.064, 0.064, 0.54, 18, rot=(PI / 2, 0, 0))
    # Neatly folded stone spa towel at foot
    b.bevel_box(m["taupe"], 0.68, 0.39, 0.0, 0.36, 0.055, 0.58, b=0.012)
    built.append(b.save(COL / "bespoke_kettal_lounger.glb"))

    # 5. KETTAL MAIA OUTDOOR TERRACE MODULAR L-SOFA
    b = GLBBuilder("bespoke_terrace_sofa_l")
    m = add_common_mats(b)
    # Matte black frame + architectural perimeter base
    b.bevel_box(m["black"], 0.45, 0.16, 0.0, 1.12, 0.09, 4.18, b=0.012)
    b.bevel_box(m["black"], -0.60, 0.16, -1.56, 1.88, 0.09, 1.06, b=0.012)
    for lz in (-2.0, -0.7, 0.7, 2.0):
        for lx in (-0.05, 0.95):
            b.cylinder(m["black"], lx, 0.07, lz, 0.018, 0.016, 0.14, 10)
    for lx in (-1.45, -0.55):
        for lz in (-2.0, -1.1):
            b.cylinder(m["black"], lx, 0.07, lz, 0.018, 0.016, 0.14, 10)
    # Architectural Kettal outdoor ivory cushions along main east wing + north return
    for i in range(4):
        cz = -1.55 + i * 1.03
        b.bevel_box(m["ivory"], 0.42, 0.31, cz, 1.04, 0.21, 0.99, b=0.032, puff=0.010)
        b.bevel_box(m["ivory"], 0.88, 0.58, cz, 0.20, 0.42, 0.96, b=0.030, rot=(0, 0, 0.12))
    for i in range(2):
        cx = -1.04 + i * 0.96
        b.bevel_box(m["ivory"], cx, 0.31, -1.55, 0.93, 0.21, 1.02, b=0.032, puff=0.010)
        b.bevel_box(m["ivory"], cx, 0.58, -1.98, 0.90, 0.42, 0.20, b=0.030, rot=(0.12, 0, 0))
    for cz, mk in [(-1.45, "charcoal"), (-0.42, "stone"), (0.62, "taupe"), (1.58, "charcoal")]:
        b.rounded_box(m[mk], 0.68, 0.54, cz, 0.14, 0.34, 0.40, r=0.04, segs=3, rot=(0, 0.2, 0.20), pinch=0.12)
    built.append(b.save(COL / "bespoke_terrace_sofa_l.glb"))

    # 6. ERGONOMIC GAMING CHAIR (Secretlab TITAN Evo — Teal & Orange accents!)
    b = GLBBuilder("bespoke_gaming_chair")
    m = add_common_mats(b)
    # 5-star matte black spider base + casters + pneumatic cylinder
    for i in range(5):
        a = i * 2 * PI / 5
        ca, sa = math.cos(a), math.sin(a)
        b.tube(m["black"], [(0, 0.10, 0), (ca * 0.31, 0.065, sa * 0.31)], 0.020, 8)
        b.cylinder(m["rubber"], ca * 0.31, 0.032, sa * 0.31, 0.032, 0.032, 0.035, 14, rot=(0, -a, PI / 2))
    b.cylinder(m["chrome"], 0, 0.25, 0, 0.028, 0.034, 0.34, 16)
    # Contoured bucket seat + crisp beveled side bolsters
    b.bevel_box(m["leather"], 0, 0.46, 0.02, 0.48, 0.095, 0.48, b=0.022)
    for sx in (-0.235, 0.235):
        b.bevel_box(m["teal"], sx, 0.50, 0.02, 0.072, 0.105, 0.44, b=0.018, rot=(0, 0, -sx * 0.7))
    # Contoured high backrest + sleek winged shoulder bolsters + lumbar & headrest pillows
    b.bevel_box(m["leather"], 0, 0.88, -0.22, 0.42, 0.78, 0.082, b=0.024, rot=(-0.10, 0, 0))
    for sx in (-0.215, 0.215):
        b.bevel_box(m["teal"], sx, 0.88, -0.195, 0.072, 0.68, 0.095, b=0.018, rot=(-0.10, -sx * 0.9, 0))
    b.bevel_box(m["orange"], 0, 0.65, -0.155, 0.29, 0.13, 0.07, b=0.022)
    b.bevel_box(m["orange"], 0, 1.15, -0.195, 0.25, 0.12, 0.07, b=0.022)
    # 4D Armrests
    for sx in (-0.30, 0.30):
        b.tube(m["black"], [(sx * 0.75, 0.43, -0.02), (sx, 0.46, -0.02), (sx, 0.67, -0.02)], 0.016, 10)
        b.bevel_box(m["rubber"], sx, 0.69, 0.03, 0.080, 0.028, 0.26, b=0.008)
    built.append(b.save(COL / "bespoke_gaming_chair.glb"))

    # 7. RED / ARRI CINEMA CAMERA RIG ON CARBON TRIPOD
    b = GLBBuilder("bespoke_cinema_camera")
    m = add_common_mats(b)
    # Carbon fiber dual-tube tripod legs + floor spreader
    for i in range(3):
        a = i * 2 * PI / 3 + PI / 6
        ca, sa = math.cos(a), math.sin(a)
        px, pz = -sa * 0.028, ca * 0.028
        b.tube(m["black"], [(ca * 0.08 + px, 1.18, sa * 0.08 + pz), (ca * 0.44, 0.02, sa * 0.44)], 0.011, 8)
        b.tube(m["black"], [(ca * 0.08 - px, 1.18, sa * 0.08 - pz), (ca * 0.44, 0.02, sa * 0.44)], 0.011, 8)
        b.tube(m["black"], [(0, 0.38, 0), (ca * 0.30, 0.38, sa * 0.30)], 0.009, 8)
        b.cylinder(m["rubber"], ca * 0.44, 0.02, sa * 0.44, 0.028, 0.030, 0.04, 12)
    # Fluid head & pan bar
    b.cylinder(m["black"], 0, 1.21, 0, 0.075, 0.095, 0.11, 20)
    b.rounded_box(m["black"], 0, 1.30, 0, 0.14, 0.09, 0.16, r=0.015, segs=2)
    b.tube(m["black"], [(0.08, 1.29, -0.04), (0.11, 1.22, -0.28), (0.11, 1.16, -0.44)], 0.010, 8)
    b.cylinder(m["rubber"], 0.11, 1.16, -0.44, 0.017, 0.017, 0.12, 12, rot=(1.2, 0, 0))
    # RED V-RAPTOR body + cooling vents + V-Mount battery + tally LED
    b.rounded_box(m["black"], 0, 1.44, 0.01, 0.16, 0.18, 0.28, r=0.016, segs=3)
    b.rounded_box(m["rubber"], 0, 1.44, -0.165, 0.125, 0.145, 0.068, r=0.012, segs=2)
    b.box(m["led_red"], 0.05, 1.50, -0.20, 0.024, 0.012, 0.008)
    # Top cage handle + 7" SDI director monitor
    b.tube(m["black"], [(0, 1.53, -0.09), (0, 1.61, -0.08), (0, 1.61, 0.10), (0, 1.53, 0.10)], 0.015, 10)
    b.rounded_box(m["black"], -0.17, 1.54, -0.02, 0.19, 0.12, 0.022, r=0.006, segs=2, rot=(0, 0.42, 0))
    b.box(m["screen"], -0.16, 1.54, -0.032, 0.17, 0.10, 0.004, rot=(0, 0.42, 0))
    # Cinema Prime Lens + stepped focus gears + red cinema ring + optical lens + matte box
    b.cylinder(m["black"], 0, 1.44, 0.24, 0.068, 0.072, 0.22, 28, rot=(PI / 2, 0, 0))
    b.cylinder(m["chrome"], 0, 1.44, 0.21, 0.075, 0.075, 0.024, 28, rot=(PI / 2, 0, 0))
    b.cylinder(m["led_red"], 0, 1.44, 0.28, 0.076, 0.076, 0.014, 28, rot=(PI / 2, 0, 0))
    b.cylinder(m["glass_dark"], 0, 1.44, 0.352, 0.056, 0.056, 0.012, 24, rot=(PI / 2, 0, 0))
    # Carbon Matte Box + French Flag
    b.cylinder(m["black"], 0, 1.44, 0.40, 0.145, 0.082, 0.11, 4, rot=(PI / 2, PI / 4, 0), sx=1.22, sz=0.82)
    b.box(m["black"], 0, 1.56, 0.46, 0.24, 0.008, 0.13, rot=(-0.38, 0, 0))
    built.append(b.save(COL / "bespoke_cinema_camera.glb"))

    # 8. PARABOLIC OCTABOX STUDIO SOFTBOX ON CHROME C-STAND
    b = GLBBuilder("bespoke_studio_softbox")
    m = add_common_mats(b)
    for i in range(3):
        a = i * 2 * PI / 3
        b.tube(m["chrome"], [(0, 0.06 + i * 0.03, 0), (math.cos(a) * 0.44, 0.025, math.sin(a) * 0.44)], 0.013, 8)
    b.cylinder(m["chrome"], 0, 0.96, 0, 0.016, 0.020, 1.88, 14)
    b.cylinder(m["black"], 0, 1.15, 0, 0.032, 0.032, 0.065, 14)
    # COB LED head + octagonal parabolic diffuser
    b.cylinder(m["black"], 0, 1.92, -0.14, 0.088, 0.088, 0.22, 20, rot=(PI / 2 + 0.18, 0, 0))
    b.cylinder(m["leather"], 0, 1.88, 0.18, 0.44, 0.10, 0.42, 8, rot=(PI / 2 + 0.18, PI / 8, 0))
    b.cylinder(m["led_warm"], 0, 1.84, 0.39, 0.41, 0.41, 0.014, 8, rot=(PI / 2 + 0.18, PI / 8, 0))
    built.append(b.save(COL / "bespoke_studio_softbox.glb"))

    # 9. NEXT-GEN PS5 CONSOLE + DUAL CONTROLLERS DOCK (Gaming Room!)
    b = GLBBuilder("bespoke_ps5_console")
    m = add_common_mats(b)
    b.cylinder(m["black"], 0, 0.008, 0, 0.085, 0.09, 0.016, 24)
    # Glossy black inner core
    b.rounded_box(m["black"], 0, 0.20, 0, 0.065, 0.37, 0.24, r=0.014, segs=3)
    # Swept sculpted white outer fins
    for sx in (-0.044, 0.044):
        b.rounded_box(m["porcelain"], sx, 0.205, 0.005, 0.016, 0.39, 0.26, r=0.006, segs=3, rot=(0, 0, -sx * 1.1))
    # Subtle blue/orange LED light slits
    for sx in (-0.033, 0.033):
        b.box(m["led_cyan"], sx, 0.22, 0.118, 0.005, 0.24, 0.006)
    # DualSense charging dock & sculpted controller right beside it
    b.rounded_box(m["black"], 0.18, 0.02, 0.02, 0.16, 0.032, 0.09, r=0.008, segs=2)
    b.rounded_box(m["porcelain"], 0.18, 0.055, 0.02, 0.145, 0.045, 0.075, r=0.018, segs=3)
    b.box(m["led_orange"], 0.18, 0.078, 0.02, 0.045, 0.006, 0.032)
    built.append(b.save(COL / "bespoke_ps5_console.glb"))

    # 10. LA MARZOCCO LUXURY ESPRESSO MACHINE (Kitchen Coffee Corner!)
    b = GLBBuilder("bespoke_espresso_machine")
    m = add_common_mats(b)
    b.rounded_box(m["black"], 0, 0.028, 0.02, 0.38, 0.055, 0.42, r=0.008, segs=2)
    b.rounded_box(m["chrome"], 0, 0.21, -0.05, 0.36, 0.33, 0.28, r=0.016, segs=3)
    b.rounded_box(m["black"], 0, 0.22, -0.05, 0.37, 0.26, 0.25, r=0.014, segs=2)
    # Grouphead + walnut portafilter handle + steam wand + pressure gauges
    b.cylinder(m["chrome"], -0.05, 0.25, 0.11, 0.046, 0.042, 0.085, 20)
    b.cylinder(m["walnut"], -0.05, 0.21, 0.22, 0.015, 0.018, 0.14, 14, rot=(PI / 2, 0, 0))
    b.tube(m["chrome"], [(0.11, 0.28, 0.09), (0.14, 0.20, 0.14), (0.13, 0.11, 0.16)], 0.006, 8)
    for gx in (-0.11, 0.09):
        b.cylinder(m["porcelain"], gx, 0.31, 0.093, 0.024, 0.024, 0.008, 18, rot=(PI / 2, 0, 0))
    # Two ceramic espresso cups on stainless drip grid
    for cx in (-0.08, -0.01):
        b.cylinder(m["porcelain"], cx, 0.085, 0.12, 0.026, 0.020, 0.055, 16)
    built.append(b.save(COL / "bespoke_espresso_machine.glb"))

    # 11. SCULPTED FLUTED TRAVERTINE PEDESTAL FRUIT BOWL (replaces rustic wooden_bowl_01!)
    b = GLBBuilder("bespoke_marble_fruit_bowl")
    m = add_common_mats(b)
    prof = [
        (0.001, 0.0), (0.085, 0.0), (0.088, 0.012), (0.068, 0.048),
        (0.115, 0.064), (0.162, 0.095), (0.175, 0.132), (0.172, 0.138),
        (0.160, 0.136), (0.145, 0.102), (0.095, 0.072), (0.001, 0.062)
    ]
    b.lathe(m["travertine"], prof, segs=48, flute_n=24, flute_amp=0.025)
    built.append(b.save(COL / "bespoke_marble_fruit_bowl.glb"))

    # 12. MINIMALIST MATTE-BLACK & IVORY-LINEN LAUNDRY HAMPER (replaces wicker_basket_02!)
    b = GLBBuilder("bespoke_laundry_hamper")
    m = add_common_mats(b)
    b.bevel_box(m["ivory"], 0, 0.30, 0, 0.44, 0.56, 0.34, b=0.032)
    b.bevel_box(m["walnut"], 0, 0.59, 0, 0.46, 0.032, 0.36, b=0.008)
    for sx in (-0.23, 0.23):
        for sz in (-0.17, 0.17):
            b.cylinder(m["black"], sx, 0.30, sz, 0.010, 0.010, 0.60, 10)
    built.append(b.save(COL / "bespoke_laundry_hamper.glb"))

    # 13. LUXURY MATTE-BLACK & BRUSHED-STEEL GARAGE TOOL CHEST (replaces rusted red metal_tool_chest!)
    b = GLBBuilder("bespoke_garage_cabinet")
    m = add_common_mats(b)
    b.bevel_box(m["black"], 0, 0.47, 0, 0.94, 0.84, 0.50, b=0.012)
    b.bevel_box(m["walnut"], 0, 0.91, 0, 0.98, 0.04, 0.54, b=0.008)
    for lx in (-0.40, 0.40):
        for lz in (-0.18, 0.18):
            b.cylinder(m["rubber"], lx, 0.035, lz, 0.035, 0.035, 0.03, 14, rot=(0, 0, PI / 2))
    for i in range(5):
        dy = 0.15 + i * 0.155
        b.bevel_box(m["charcoal"], 0, dy, 0.252, 0.86, 0.128, 0.018, b=0.004)
        b.box(m["chrome"], 0, dy + 0.042, 0.266, 0.72, 0.014, 0.016)
    built.append(b.save(COL / "bespoke_garage_cabinet.glb"))

    # 14. TECHNOGYM ARTIS RUN LUXURY TREADMILL
    b = GLBBuilder("bespoke_gym_treadmill")
    m = add_common_mats(b)
    b.rounded_box(m["black"], 0, 0.11, 0.05, 0.88, 0.16, 1.94, r=0.025, segs=3)
    b.box(m["rubber"], 0, 0.195, 0.14, 0.60, 0.016, 1.56)
    for sx in (-0.36, 0.36):
        b.box(m["chrome"], sx, 0.195, 0.14, 0.09, 0.018, 1.62)
        b.tube(m["black"], [(sx, 0.14, -0.74), (sx, 0.75, -0.84), (sx, 1.24, -0.86), (sx, 1.06, -0.45)], 0.036, 12)
        b.tube(m["chrome"], [(sx, 1.06, -0.45), (sx, 1.06, -0.15)], 0.024, 10)
    b.rounded_box(m["black"], 0, 1.32, -0.82, 0.82, 0.42, 0.08, r=0.022, segs=3, rot=(-0.42, 0, 0))
    b.box(m["screen"], 0, 1.34, -0.77, 0.62, 0.32, 0.012, rot=(-0.42, 0, 0))
    built.append(b.save(COL / "bespoke_gym_treadmill.glb"))

    # 15. TECHNOGYM GROUP CYCLE INDOOR BIKE
    b = GLBBuilder("bespoke_gym_bike")
    m = add_common_mats(b)
    for sz in (-0.48, 0.48):
        b.rounded_box(m["black"], 0, 0.035, sz, 0.56, 0.055, 0.085, r=0.015, segs=2)
    b.tube(m["black"], [(0, 0.05, -0.46), (0, 0.48, -0.30), (0, 0.44, 0.06), (0, 0.05, 0.46)], 0.042, 12)
    # Sculpted flywheel + chrome accent ring
    b.cylinder(m["black"], 0, 0.48, -0.32, 0.25, 0.25, 0.075, 28, rot=(0, 0, PI / 2))
    b.cylinder(m["chrome"], 0, 0.48, -0.32, 0.19, 0.19, 0.082, 28, rot=(0, 0, PI / 2))
    # Seat post + contoured ergonomic saddle
    b.tube(m["chrome"], [(0, 0.36, 0.12), (0, 0.94, 0.32)], 0.022, 10)
    b.rounded_box(m["leather"], 0, 0.98, 0.32, 0.17, 0.065, 0.28, r=0.028, segs=3)
    # Handlebar stem + sculpted drop bars + monitor
    b.tube(m["chrome"], [(0, 0.48, -0.28), (0, 1.02, -0.34)], 0.022, 10)
    b.tube(m["leather"], [(-0.24, 1.04, -0.18), (-0.22, 1.08, -0.34), (0.22, 1.08, -0.34), (0.24, 1.04, -0.18)], 0.018, 10)
    b.rounded_box(m["screen"], 0, 1.14, -0.38, 0.18, 0.12, 0.02, r=0.008, segs=2, rot=(-0.45, 0, 0))
    built.append(b.save(COL / "bespoke_gym_bike.glb"))

    # 16. SCULPTED HEX DUMBBELL RACK + CHROME DUMBBELLS
    b = GLBBuilder("bespoke_gym_dumbbells")
    m = add_common_mats(b)
    for sx in (-1.05, 0.0, 1.05):
        b.rounded_box(m["black"], sx, 0.42, 0, 0.07, 0.84, 0.46, r=0.012, segs=2)
    for sy, sz in ((0.30, 0.06), (0.62, -0.02), (0.86, -0.08)):
        b.box(m["black"], 0, sy, sz, 2.24, 0.045, 0.28, rot=(0.14, 0, 0))
        for i in range(6):
            dx = -0.92 + i * 0.368
            r_wt = 0.052 + (2 - int(sy * 2)) * 0.012 + i * 0.004
            b.cylinder(m["chrome"], dx, sy + r_wt + 0.02, sz, 0.016, 0.016, 0.28, 12, rot=(PI / 2, 0, 0))
            for dz in (-0.11, 0.11):
                b.cylinder(m["rubber"], dx, sy + r_wt + 0.02, sz + dz, r_wt, r_wt, 0.062, 6, rot=(PI / 2, 0, 0))
    built.append(b.save(COL / "bespoke_gym_dumbbells.glb"))

    # 17. PIONEER DJ CDJ-3000 x2 + DJM-A9 MIXER
    b = GLBBuilder("bespoke_dj_deck")
    m = add_common_mats(b)
    # 2 CDJs + center Mixer
    for sx in (-0.54, 0.54):
        b.rounded_box(m["black"], sx, 0.045, 0, 0.36, 0.085, 0.44, r=0.010, segs=2)
        b.cylinder(m["chrome"], sx, 0.095, 0.04, 0.115, 0.12, 0.024, 28)
        b.cylinder(m["black"], sx, 0.108, 0.04, 0.098, 0.098, 0.008, 28)
        b.cylinder(m["led_cyan"], sx, 0.106, 0.04, 0.105, 0.105, 0.004, 28)
        b.box(m["screen"], sx, 0.092, -0.14, 0.22, 0.012, 0.11, rot=(0.18, 0, 0))
        b.box(m["led_orange"], sx - 0.12, 0.092, 0.16, 0.036, 0.010, 0.036)
    b.rounded_box(m["black"], 0, 0.048, 0, 0.42, 0.09, 0.44, r=0.010, segs=2)
    for k in range(4):
        fx = -0.12 + k * 0.08
        for r in range(3):
            b.cylinder(m["chrome"], fx, 0.104, -0.13 + r * 0.055, 0.012, 0.013, 0.020, 12)
        b.box(m["chrome"], fx, 0.102, 0.09 + (k % 2) * 0.03, 0.018, 0.018, 0.028)
    b.box(m["led_cyan"], 0, 0.095, -0.02, 0.012, 0.006, 0.14)
    built.append(b.save(COL / "bespoke_dj_deck.glb"))

    # 18. STUDIO 61-KEY ANALOG SYNTHESIZER (Music Studio!)
    b = GLBBuilder("bespoke_midi_synth")
    m = add_common_mats(b)
    b.rounded_box(m["black"], 0, 0.05, 0, 1.12, 0.085, 0.34, r=0.010, segs=2)
    for sx in (-0.575, 0.575):
        b.rounded_box(m["walnut"], sx, 0.055, 0, 0.035, 0.095, 0.36, r=0.008, segs=2)
    # 36 white keys + sharp black keys
    for i in range(36):
        kx = -0.49 + i * 0.028
        b.box(m["porcelain"], kx, 0.094, 0.075, 0.024, 0.020, 0.145)
        if i % 7 not in (2, 6) and i < 35:
            b.box(m["black"], kx + 0.014, 0.108, 0.042, 0.014, 0.020, 0.085)
    # Control panel OLED & rotary encoders
    b.box(m["screen"], -0.32, 0.098, -0.09, 0.14, 0.010, 0.06)
    for i in range(10):
        b.cylinder(m["chrome"], -0.18 + i * 0.072, 0.105, -0.09, 0.011, 0.012, 0.022, 12)
    built.append(b.save(COL / "bespoke_midi_synth.glb"))

    # 19. STUDIO CONDENSER MIC + SHOCKMOUNT + BOOM ARM
    b = GLBBuilder("bespoke_broadcast_mic")
    m = add_common_mats(b)
    b.cylinder(m["black"], 0, 0.02, 0, 0.036, 0.040, 0.04, 14)
    b.tube(m["black"], [(0, 0.04, 0), (0, 0.34, -0.14), (0, 0.52, 0.18)], 0.011, 10)
    b.cylinder(m["black"], 0, 0.45, 0.22, 0.032, 0.030, 0.16, 18, rot=(0.25, 0, 0))
    b.cylinder(m["brass"], 0, 0.51, 0.235, 0.031, 0.031, 0.05, 18, rot=(0.25, 0, 0))
    b.cylinder(m["chrome"], 0, 0.44, 0.22, 0.048, 0.048, 0.025, 18, rot=(0.25, 0, 0))
    built.append(b.save(COL / "bespoke_broadcast_mic.glb"))

    # 20. DURAVIT WALL-HUNG DESIGNER CERAMIC WC (All 5 Baths!)
    b = GLBBuilder("bespoke_wc_duravit")
    m = add_common_mats(b)
    prof = [
        (0.001, 0.06), (0.11, 0.07), (0.15, 0.14), (0.185, 0.26),
        (0.192, 0.38), (0.188, 0.40), (0.162, 0.39), (0.13, 0.26), (0.001, 0.22)
    ]
    b.lathe(m["porcelain"], prof, cx=0, cy=0, cz=0.25, segs=32, sx=0.96, sz=1.35)
    b.rounded_box(m["porcelain"], 0, 0.24, 0.11, 0.36, 0.29, 0.24, r=0.04, segs=3)
    b.rounded_box(m["porcelain"], 0, 0.415, 0.26, 0.36, 0.032, 0.47, r=0.015, segs=3)
    built.append(b.save(COL / "bespoke_wc_duravit.glb"))

    # 21. FOLDED LUXURY SPA TOWEL STACK (crisp folded rectangular cotton stacks)
    b = GLBBuilder("bespoke_towel_stack")
    m = add_common_mats(b)
    b.bevel_box(m["charcoal"], 0, 0.034, 0, 0.34, 0.064, 0.26, b=0.018, puff=0.004)
    b.bevel_box(m["stone"], 0.005, 0.098, -0.004, 0.32, 0.060, 0.24, b=0.017, rot=(0, 0.04, 0), puff=0.004)
    b.bevel_box(m["ivory"], -0.004, 0.158, 0.004, 0.30, 0.058, 0.23, b=0.016, rot=(0, -0.05, 0), puff=0.004)
    built.append(b.save(COL / "bespoke_towel_stack.glb"))

    # 22. LUXURY BUILT-IN STAINLESS OUTDOOR BBQ GRILL
    b = GLBBuilder("bespoke_bbq_grill")
    m = add_common_mats(b)
    b.bevel_box(m["chrome"], 0, 0.14, 0, 1.14, 0.26, 0.64, b=0.012)
    # Curved roll-top stainless hood
    b.cylinder(m["chrome"], 0, 0.28, -0.04, 0.30, 0.30, 1.12, 24, rot=(0, 0, PI / 2))
    b.cylinder(m["black"], 0, 0.34, 0.28, 0.016, 0.016, 0.96, 12, rot=(0, 0, PI / 2))
    b.cylinder(m["porcelain"], 0, 0.44, 0.22, 0.038, 0.038, 0.014, 18, rot=(0.5, 0, 0))
    for i in range(5):
        kx = -0.36 + i * 0.18
        b.cylinder(m["chrome"], kx, 0.14, 0.328, 0.026, 0.028, 0.024, 16, rot=(PI / 2, 0, 0))
        b.cylinder(m["led_orange"], kx, 0.14, 0.322, 0.030, 0.030, 0.006, 16, rot=(PI / 2, 0, 0))
    built.append(b.save(COL / "bespoke_bbq_grill.glb"))

    # 23. SCULPTED MEDITERRANEAN OLIVE TREE IN ARCHITECTURAL PLANTER
    b = GLBBuilder("bespoke_olive_tree")
    m = add_common_mats(b)
    leaf_light = b.mat("olive_leaf_silver", (0.34, 0.42, 0.29, 1.0), 0.0, 0.84, double_sided=True)
    b.bevel_box(m["marble_dark"], 0, 0.32, 0, 0.78, 0.64, 0.78, b=0.012)
    b.box(m["olive_bark"], 0, 0.635, 0, 0.70, 0.02, 0.70)
    # Gnarled curving main trunk + 5 organic primary branches + crisp multi-leaf clusters
    b.tube(m["olive_bark"], [(0, 0.62, 0), (0.04, 0.95, 0.03), (-0.02, 1.32, -0.02)], 0.085, 10, r_end=0.048)
    branches = [
        [(-0.02, 1.25, -0.02), (0.28, 1.55, 0.18), (0.48, 1.76, 0.26)],
        [(-0.02, 1.28, -0.02), (-0.30, 1.58, 0.22), (-0.46, 1.82, 0.32)],
        [(-0.02, 1.26, -0.02), (0.18, 1.62, -0.32), (0.32, 1.86, -0.44)],
        [(-0.02, 1.28, -0.02), (-0.26, 1.60, -0.26), (-0.42, 1.84, -0.36)],
        [(-0.02, 1.32, -0.02), (0.04, 1.74, 0.04), (0.08, 2.02, -0.04)],
    ]
    for bi, br in enumerate(branches):
        b.tube(m["olive_bark"], br, 0.038, 8, r_end=0.015)
        tip = br[-1]
        for k in range(18):
            ang = k * 2.399 + bi * 1.3
            rad = 0.08 + (k % 5) * 0.065
            ox = math.cos(ang) * rad
            oy = ((k % 4) - 1.3) * 0.085 + 0.05
            oz = math.sin(ang) * rad
            b.box(leaf_light if k % 3 == 0 else m["olive_leaf"], tip[0] + ox, tip[1] + oy, tip[2] + oz, 0.12, 0.022, 0.052, rot=(0.4 * math.sin(ang), ang, 0.35 * math.cos(ang)))
    built.append(b.save(COL / "bespoke_olive_tree.glb"))

    # 24. FOLDED LUXURY WARDROBE CASHMERE STACKS (Master Dressing Room!)
    b = GLBBuilder("bespoke_folded_wardrobe")
    m = add_common_mats(b)
    b.bevel_box(m["leather"], 0, 0.016, 0, 0.50, 0.032, 0.38, b=0.006)
    for col_x, stack in ((-0.12, ("ivory", "stone", "charcoal")), (0.13, ("taupe", "ivory", "stone"))):
        for j, mk in enumerate(stack):
            b.bevel_box(m[mk], col_x, 0.056 + j * 0.054, 0, 0.21, 0.050, 0.30, b=0.013, rot=(0, (j - 1) * 0.04, 0), puff=0.004)
    built.append(b.save(COL / "bespoke_folded_wardrobe.glb"))

    return built


if __name__ == "__main__":
    res = build_all()
    tot_kb = sum(r["size_kb"] for r in res)
    tot_tris = sum(r["triangles"] for r in res)
    print(f"Generated {len(res)} bespoke luxury GLBs: {tot_kb/1024:.2f} MB total, {tot_tris:,} triangles total.")
    for r in res:
        print(f"  {r['id']:28s} {r['size_kb']:6.1f} KB | {r['triangles']:6d} tris")
    (ROOT / "tests" / "bespoke_manifest.json").write_text(json.dumps(res, indent=2), encoding="utf-8")
