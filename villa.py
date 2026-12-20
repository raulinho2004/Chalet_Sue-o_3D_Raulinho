"""Lanza la versión compilada de Villa Sitges en la interfaz local de Windows."""
import contextlib
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import os
from pathlib import Path
import webbrowser

SITE = Path(__file__).resolve().parent / "dist"


class VillaHandler(SimpleHTTPRequestHandler):
    protocol_version = 'HTTP/1.1'
    extensions_map = dict(SimpleHTTPRequestHandler.extensions_map,
                          **{".js": "text/javascript", ".css": "text/css",
                             ".hdr": "application/octet-stream", ".woff2": "font/woff2",
                             ".svg": "image/svg+xml", ".wasm": "application/wasm",
                             ".glb": "model/gltf-binary"})

    def log_message(self, fmt, *args):
        if str(args[1]) not in {"200", "304"}:
            super().log_message(fmt, *args)

    def list_directory(self, path):
        self.send_error(404)

    def end_headers(self):
        self.send_header("Cache-Control", "no-cache")
        super().end_headers()


def main():
    if not (SITE / "index.html").is_file():
        raise FileNotFoundError("Falta dist/index.html. Compila el proyecto con pnpm run build.")
    handler = partial(VillaHandler, directory=str(SITE))
    # Mantener el enlace habitual y admitir una segunda visita local en otro puerto.
    port = 0 if os.environ.get("VILLA_TEST") else int(os.environ.get("VILLA_PORT", "58467"))
    ThreadingHTTPServer.request_queue_size = 64
    try:
        local_server = ThreadingHTTPServer(("127.0.0.1", port), handler)
    except OSError:
        if not port:
            raise
        local_server = ThreadingHTTPServer(("127.0.0.1", 0), handler)
    with local_server as server:
        url = f"http://127.0.0.1:{server.server_port}/"
        print(f"Villa Sitges Voladizo\n{url}", flush=True)
        if os.environ.get("VILLA_TEST") == "launch":
            import threading
            import urllib.request
            worker = threading.Thread(target=server.handle_request, daemon=True)
            worker.start()
            local = urllib.request.build_opener(urllib.request.ProxyHandler({}))
            with local.open(url, timeout=5) as response:
                if response.status != 200 or b"Villa Sitges" not in response.read():
                    raise RuntimeError("No se pudo leer la portada local")
            worker.join(timeout=5)
            print("Servidor local verificado.")
            return
        if os.environ.get("VILLA_TEST") != "1" and os.environ.get("VILLA_NO_BROWSER") != "1":
            print("Deja esta ventana abierta mientras recorres la villa. Ciérrala para salir.")
            webbrowser.open_new_tab(url)
        with contextlib.suppress(KeyboardInterrupt):
            server.serve_forever()


if __name__ == "__main__":
    main()
