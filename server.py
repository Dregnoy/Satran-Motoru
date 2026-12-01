"""
iOS PWA Yerel Wi-Fi Sunucusu — iPhone/iPad Safari'den "Ana Ekrana Ekle" ile kurulum için.
"""
import functools
import os
import socket
import webbrowser
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

WWW_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "www")


def get_lan_ip():
    try:
        s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
        s.connect(("8.8.8.8", 80))
        ip = s.getsockname()[0]
        s.close()
        return ip
    except Exception:
        return "127.0.0.1"


def main(port=8080):
    handler = functools.partial(SimpleHTTPRequestHandler, directory=WWW_DIR)
    server = ThreadingHTTPServer(("0.0.0.0", port), handler)
    lan_ip = get_lan_ip()
    print("=" * 58)
    print("  Satranç Bulmaca iOS Uygulaması Hazır!")
    print(f"  Bilgisayarda test : http://127.0.0.1:{port}")
    print(f"  iPhone / iPad'den : http://{lan_ip}:{port}")
    print("  Kurulum: iPhone Safari'de açıp 'Paylaş -> Ana Ekrana Ekle' deyin.")
    print("=" * 58)
    webbrowser.open(f"http://127.0.0.1:{port}")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        server.server_close()


if __name__ == "__main__":
    main()
