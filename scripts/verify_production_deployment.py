#!/usr/bin/env python3
"""
SILKMITRA AI — Production Public Deployment Verification Script
Usage:
    python scripts/verify_production_deployment.py --frontend https://your-silkmitra.com --backend https://api.silkmitra.com
"""

import sys
import argparse
import urllib.request
import json
import io
from PIL import Image

def test_endpoint(name, url, method="GET", data=None, headers=None, timeout=12):
    req = urllib.request.Request(url, data=data, headers=headers or {}, method=method)
    try:
        with urllib.request.urlopen(req, timeout=timeout) as response:
            body = response.read().decode("utf-8", errors="replace")
            content_type = response.headers.get("Content-Type", "")
            return {
                "name": name,
                "url": url,
                "status": response.status,
                "ok": response.status == 200,
                "content_type": content_type,
                "data_preview": body[:180]
            }
    except Exception as e:
        return {
            "name": name,
            "url": url,
            "status": getattr(e, "code", "FAIL"),
            "ok": False,
            "error": str(e)
        }

def main():
    parser = argparse.ArgumentParser(description="Verify SILKMITRA AI Deployed Public Instances")
    parser.add_argument("--frontend", required=True, help="Public Frontend URL (e.g. https://silkmitra.com)")
    parser.add_argument("--backend", required=True, help="Public Backend URL (e.g. https://api.silkmitra.com)")
    args = parser.parse_args()

    frontend_base = args.frontend.rstrip("/")
    backend_base = args.backend.rstrip("/")

    print("==========================================================================")
    print("SILKMITRA AI — PUBLIC DEPLOYMENT VERIFICATION")
    print(f"Target Frontend: {frontend_base}")
    print(f"Target Backend:  {backend_base}")
    print("==========================================================================\n")

    results = []

    # 1. Backend Health Check
    results.append(test_endpoint("Backend Health (/health)", f"{backend_base}/health"))

    # 2. Climate District Endpoint
    results.append(test_endpoint("Climate Service (/api/v1/climate)", f"{backend_base}/api/v1/climate?location=Ramanagara"))

    # 3. Cocoon Yield Prediction Endpoint
    yield_payload = json.dumps({
        "mulberry_leaf_quantity_kg": 1150,
        "rearing_space_sqft": 450,
        "temperature_c": 25.0,
        "humidity_pct": 75.0,
        "silkworm_breed": "Crossbreed (PM x CSR2)"
    }).encode("utf-8")
    results.append(test_endpoint(
        "Yield Prediction (/api/v1/yield-prediction)",
        f"{backend_base}/api/v1/yield-prediction",
        method="POST",
        data=yield_payload,
        headers={"Content-Type": "application/json"}
    ))

    # 4. Rearing Recommendations Endpoint
    recom_payload = json.dumps({
        "mulberry_leaf_quantity_kg": 1150,
        "rearing_space_sqft": 450,
        "temperature_c": 25.0,
        "humidity_pct": 75.0,
        "target_breed": "Crossbreed (PM x CSR2)"
    }).encode("utf-8")
    results.append(test_endpoint(
        "Rearing Recommendations (/api/v1/recommendations)",
        f"{backend_base}/api/v1/recommendations",
        method="POST",
        data=recom_payload,
        headers={"Content-Type": "application/json"}
    ))

    # 5. Leaf Analysis & Disease Detection
    img = Image.new("RGB", (256, 256), color=(34, 139, 34))
    buf = io.BytesIO()
    img.save(buf, format="JPEG", quality=85)
    img_bytes = buf.getvalue()
    boundary = "----SilkmitraPublicTestBoundaryXYZ"
    multipart_body = (
        f"--{boundary}\r\n"
        f'Content-Disposition: form-data; name="file"; filename="test_leaf.jpg"\r\n'
        f"Content-Type: image/jpeg\r\n\r\n"
    ).encode("utf-8") + img_bytes + f"\r\n--{boundary}--\r\n".encode("utf-8")

    results.append(test_endpoint(
        "Leaf Analysis & Disease (/api/v1/leaf-analysis)",
        f"{backend_base}/api/v1/leaf-analysis",
        method="POST",
        data=multipart_body,
        headers={"Content-Type": f"multipart/form-data; boundary={boundary}"}
    ))

    # 6. Frontend Major Routes
    frontend_routes = [
        ("Homepage (/)", f"{frontend_base}/"),
        ("Leaf Analysis Studio (/leaf-analysis)", f"{frontend_base}/leaf-analysis"),
        ("Climate Monitor (/climate-analysis)", f"{frontend_base}/climate-analysis"),
        ("Yield Workbench (/yield-prediction)", f"{frontend_base}/yield-prediction"),
        ("Rearing Advisory (/recommendations)", f"{frontend_base}/recommendations"),
        ("About / Chronicle (/about)", f"{frontend_base}/about"),
        ("Architecture (/how-it-works)", f"{frontend_base}/how-it-works")
    ]
    for label, route_url in frontend_routes:
        results.append(test_endpoint(label, route_url))

    # Summary Output
    passed = sum(1 for r in results if r["ok"])
    total = len(results)

    for r in results:
        status_symbol = "✓ PASS" if r["ok"] else "✗ FAIL"
        print(f"[{status_symbol}] {r['name']:<40} -> Status: {r['status']}")
        if not r["ok"]:
            print(f"       Error: {r.get('error', 'Non-200 response')}")

    print("\n--------------------------------------------------------------------------")
    print(f"Public Verification Score: {passed} / {total} Passed ({passed/total*100:.1f}%)")
    print("--------------------------------------------------------------------------")

    if passed == total:
        print("ALL PUBLIC PRODUCTION ENDPOINTS ARE FULLY OPERATIONAL!")
        sys.exit(0)
    else:
        print("WARNING: Some endpoints did not return HTTP 200. Check logs.")
        sys.exit(1)

if __name__ == "__main__":
    main()
