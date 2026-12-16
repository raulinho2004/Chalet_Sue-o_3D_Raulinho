import base64
import http.server
import os
import subprocess
import sys
import threading
import time
import urllib.parse

VILLA_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), "../../original"))
OUT_DIR = os.path.join(os.path.dirname(__file__), "refs3d")
PROF_DIR = os.path.join(os.path.dirname(__file__), "chrome_prof")
CHROME = r"C:\Program Files\Google\Chrome\Application\chrome.exe"

os.makedirs(OUT_DIR, exist_ok=True)
os.makedirs(PROF_DIR, exist_ok=True)

CAPTURE_HTML = r"""<!DOCTYPE html>
<html lang="es">
<head><meta charset="UTF-8"><title>Capture Refs 3D</title></head>
<body style="margin:0;background:#000;overflow:hidden;">
<canvas id="canvas3d" width="1600" height="900" style="width:1600px;height:900px;display:block;"></canvas>
<script>
window.onerror = function(msg, src, line) {
  fetch('/_err', { method: 'POST', body: String(msg) + ' @ ' + src + ':' + line });
};
</script>
<script src="https://cdn.jsdelivr.net/npm/three@0.128.0/build/three.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/controls/OrbitControls.js"></script>
<script src="./villa-data.js"></script>
<script src="./villa-3d-models.js"></script>
<script src="./villa-3d.js"></script>
<script>
(async function() {
  try {
    if (!window.THREE || !window.Villa3DEngine) {
      await fetch('/_err', { method: 'POST', body: 'THREE or Villa3DEngine missing (CDN blocked?)' });
      await fetch('/_done');
      return;
    }
    const engine = new window.Villa3DEngine(document.getElementById('canvas3d'));
    // Pequeña pausa para PMREM y materiales
    await new Promise(r => setTimeout(r, 400));
    const renders = window.VILLA_REAL_DATA.renders.filter(r => ['r07','r10'].includes(r.id));
    for (const r of renders) {
      const tMode = (r.id === 'r01' || r.id === 'r05' || r.id === 'r07' || r.id === 'r08' || r.id === 'r10' || r.id === 'r14')
        ? 'day'
        : ((r.id === 'r09' || r.id === 'r13') ? 'night' : 'sunset');
      const dataUrl = engine.captureCameraSnapshot(r.camId, tMode, 1600, 900);
      const fname = 'ref3d_' + r.file.replace('./renders/', '');
      await fetch('/_upload?name=' + encodeURIComponent(fname), { method: 'POST', body: dataUrl });
    }
    await fetch('/_done');
  } catch (e) {
    await fetch('/_err', { method: 'POST', body: String(e && e.stack || e) });
    await fetch('/_done');
  }
})();
</script>
</body>
</html>
"""

done_event = threading.Event()
saved_files = []
errors = []


class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=VILLA_DIR, **kwargs)

    def log_message(self, format, *args):
        pass

    def do_GET(self):
        if self.path == "/_capture.html":
            data = CAPTURE_HTML.encode("utf-8")
            self.send_response(200)
            self.send_header("Content-Type", "text/html; charset=utf-8")
            self.send_header("Content-Length", str(len(data)))
            self.end_headers()
            self.wfile.write(data)
            return
        if self.path == "/_done":
            self.send_response(200)
            self.end_headers()
            self.wfile.write(b"OK")
            done_event.set()
            return
        super().do_GET()

    def do_POST(self):
        parsed = urllib.parse.urlparse(self.path)
        length = int(self.headers.get("Content-Length", 0))
        body = self.rfile.read(length).decode("utf-8", errors="replace")
        if parsed.path == "/_upload":
            qs = urllib.parse.parse_qs(parsed.query)
            name = os.path.basename(qs.get("name", ["out.jpg"])[0])
            if "," in body:
                raw = base64.b64decode(body.split(",", 1)[1])
                out_path = os.path.join(OUT_DIR, name)
                with open(out_path, "wb") as f:
                    f.write(raw)
                saved_files.append((name, len(raw)))
                print(f"  [SAVED] {name} ({len(raw):,} bytes)", flush=True)
            self.send_response(200)
            self.end_headers()
            self.wfile.write(b"OK")
            return
        if parsed.path == "/_err":
            errors.append(body)
            print(f"  [JS ERR] {body}", flush=True)
            self.send_response(200)
            self.end_headers()
            self.wfile.write(b"OK")
            return
        self.send_response(404)
        self.end_headers()


def main():
    srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), Handler)
    port = srv.server_address[1]
    t = threading.Thread(target=srv.serve_forever, daemon=True)
    t.start()
    url = f"http://127.0.0.1:{port}/_capture.html"
    print(f"Serving on {url}", flush=True)
    cmd = [
        CHROME,
        "--headless=new",
        "--no-sandbox",
        "--disable-gpu-sandbox",
        f"--user-data-dir={PROF_DIR}",
        "--enable-webgl",
        "--ignore-gpu-blocklist",
        "--use-gl=angle",
        "--use-angle=swiftshader",
        "--enable-unsafe-swiftshader",
        "--window-size=1600,900",
        "--virtual-time-budget=30000",
        url,
    ]
    proc = subprocess.Popen(cmd, stdout=subprocess.PIPE, stderr=subprocess.PIPE)
    ok = done_event.wait(timeout=80)
    try:
        proc.terminate()
        proc.wait(timeout=5)
    except Exception:
        try:
            proc.kill()
        except Exception:
            pass
    srv.shutdown()
    print(f"Finished: ok={ok}, saved={len(saved_files)}, errors={len(errors)}")
    if errors:
        for e in errors:
            print("ERROR:", e)
    sys.exit(0 if (ok and len(saved_files) >= 1 and not errors) else 1)


if __name__ == "__main__":
    main()
