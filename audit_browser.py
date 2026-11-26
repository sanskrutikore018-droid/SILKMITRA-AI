import subprocess
import time
import json
import urllib.request
import socket
import hashlib
import base64
import os

def make_ws_handshake(sock, host, port, path):
    key = base64.b64encode(os.urandom(16)).decode('utf-8')
    req = (
        f"GET {path} HTTP/1.1\r\n"
        f"Host: {host}:{port}\r\n"
        f"Upgrade: websocket\r\n"
        f"Connection: Upgrade\r\n"
        f"Sec-WebSocket-Key: {key}\r\n"
        f"Sec-WebSocket-Version: 13\r\n\r\n"
    )
    sock.sendall(req.encode('utf-8'))
    resp = sock.recv(4096).decode('utf-8')
    if '101' not in resp:
        raise RuntimeError("WS Handshake failed: " + resp)

def send_ws_frame(sock, text):
    data = text.encode('utf-8')
    frame = bytearray([0x81])
    length = len(data)
    mask = os.urandom(4)
    if length <= 125:
        frame.append(0x80 | length)
    elif length <= 65535:
        frame.append(0x80 | 126)
        frame.extend(length.to_bytes(2, 'big'))
    else:
        frame.append(0x80 | 127)
        frame.extend(length.to_bytes(8, 'big'))
    frame.extend(mask)
    masked = bytearray(b ^ mask[i % 4] for i, b in enumerate(data))
    frame.extend(masked)
    sock.sendall(frame)

def read_ws_messages(sock, timeout=3.5):
    sock.settimeout(0.5)
    msgs = []
    start = time.time()
    buf = bytearray()
    while time.time() - start < timeout:
        try:
            chunk = sock.recv(4096)
            if not chunk:
                break
            buf.extend(chunk)
            while len(buf) >= 2:
                payload_len = buf[1] & 0x7f
                offset = 2
                if payload_len == 126:
                    if len(buf) < 4:
                        break
                    payload_len = int.from_bytes(buf[2:4], 'big')
                    offset = 4
                elif payload_len == 127:
                    if len(buf) < 10:
                        break
                    payload_len = int.from_bytes(buf[2:10], 'big')
                    offset = 10
                if len(buf) < offset + payload_len:
                    break
                payload = buf[offset:offset+payload_len]
                del buf[:offset+payload_len]
                try:
                    msgs.append(json.loads(payload.decode('utf-8', errors='ignore')))
                except Exception:
                    pass
        except socket.timeout:
            pass
    return msgs

chrome = r"C:\Program Files\Google\Chrome\Application\chrome.exe"
proc = subprocess.Popen([
    chrome, '--headless=new', '--disable-gpu', '--remote-debugging-port=9225',
    '--no-first-run', '--no-default-browser-check'
])
time.sleep(2)

urls_to_test = [
    'http://localhost:3000/',
    'http://localhost:3000/leaf-analysis',
    'http://localhost:3000/climate-analysis',
    'http://localhost:3000/yield-prediction',
    'http://localhost:3000/recommendations',
    'http://localhost:3000/about'
]

results = {}

try:
    for url in urls_to_test:
        req = urllib.request.Request('http://127.0.0.1:9225/json/new?' + url, method='PUT')
        with urllib.request.urlopen(req) as r:
            tab = json.loads(r.read().decode('utf-8'))
        ws_url = tab.get('webSocketDebuggerUrl')
        path = ws_url.split('9225')[-1]
        s = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
        s.connect(('127.0.0.1', 9225))
        make_ws_handshake(s, '127.0.0.1', 9225, path)
        send_ws_frame(s, json.dumps({'id': 1, 'method': 'Runtime.enable'}))
        send_ws_frame(s, json.dumps({'id': 2, 'method': 'Log.enable'}))
        send_ws_frame(s, json.dumps({'id': 3, 'method': 'Page.navigate', 'params': {'url': url}}))
        
        msgs = read_ws_messages(s, timeout=4.0)
        exceptions = [m for m in msgs if m.get('method') == 'Runtime.exceptionThrown']
        console_logs = [m for m in msgs if m.get('method') == 'Runtime.consoleAPICalled']
        results[url] = {
            'exceptions': exceptions,
            'console_logs': [
                c.get('params', {}).get('type', '') + ': ' +
                json.dumps([a.get('value') or a.get('description') for a in c.get('params', {}).get('args', [])])
                for c in console_logs
            ]
        }
        s.close()
        tab_id = tab.get('id')
        try:
            with urllib.request.urlopen(f'http://127.0.0.1:9225/json/close/{tab_id}') as _:
                pass
        except Exception:
            pass

    print('AUDIT RESULTS:')
    for u, res in results.items():
        print(f"=== URL: {u} ===")
        print(f"Exceptions count: {len(res['exceptions'])}")
        for exc in res['exceptions']:
            details = exc.get('params', {}).get('exceptionDetails', {})
            print('  EXCEPTION TEXT:', details.get('text'))
            print('  EXCEPTION DESC:', details.get('exception', {}).get('description'))
        print(f"Console entries: {len(res['console_logs'])}")
        for cl in res['console_logs']:
            print('  LOG:', cl)
finally:
    proc.terminate()
