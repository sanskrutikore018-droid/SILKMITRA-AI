"""
Test image upload, validation, corrupt image handling, and feature extraction.
"""
import io
import sys
from pathlib import Path
from PIL import Image
from fastapi.testclient import TestClient

backend_dir = Path(__file__).resolve().parent.parent
if str(backend_dir) not in sys.path:
    sys.path.insert(0, str(backend_dir))

from app.main import app
from app.config import settings

client = TestClient(app)

def create_test_image(color=(34, 139, 34), size=(120, 120), format="JPEG") -> bytes:
    """Helper to generate in-memory valid image bytes."""
    buf = io.BytesIO()
    img = Image.new("RGB", size, color=color)
    img.save(buf, format=format)
    return buf.getvalue()

def test_valid_leaf_image_upload():
    img_bytes = create_test_image(color=(40, 160, 50), size=(100, 100), format="JPEG")
    files = {"file": ("mulberry_leaf.jpg", img_bytes, "image/jpeg")}
    
    response = client.post("/api/v1/leaf-analysis", files=files)
    assert response.status_code == 200
    data = response.json()
    
    assert data["success"] is True
    assert data["validation"]["is_valid"] is True
    assert data["validation"]["width"] == 100
    assert data["validation"]["height"] == 100
    assert "mean_rgb" in data["color_statistics"]
    assert "excess_green_index" in data["vegetation_indices"]
    assert "MODE" in data["analysis_mode"]
    assert "disease_diagnosis" in data
    if data["disease_diagnosis"]:
        assert "predicted_class" in data["disease_diagnosis"]
        assert "confidence_score" in data["disease_diagnosis"]
    assert len(data["dominant_colors"]) > 0

def test_disease_detection_endpoint():
    img_bytes = create_test_image(color=(35, 175, 45), size=(120, 120), format="JPEG")
    files = {"file": ("leaf.jpg", img_bytes, "image/jpeg")}
    response = client.post("/api/v1/disease-detection", files=files)
    assert response.status_code == 200
    data = response.json()
    assert data["success"] is True
    assert "disease_diagnosis" in data
    assert data["disease_diagnosis"] is not None
    assert data["disease_diagnosis"]["predicted_class"] in ["Healthy", "Leaf Rust", "Leaf Spot", "Uncertain / Inconclusive"]
    assert "known_limitations" in data["disease_diagnosis"]
    assert len(data["disease_diagnosis"]["known_limitations"]) > 0

def test_yolo_detection_in_leaf_analysis():
    img_bytes = create_test_image(color=(35, 175, 45), size=(120, 120), format="JPEG")
    files = {"file": ("leaf.jpg", img_bytes, "image/jpeg")}
    response = client.post("/api/v1/leaf-analysis", files=files)
    assert response.status_code == 200
    data = response.json()
    assert "yolo_detection" in data
    if data.get("yolo_detection"):
        assert "model_available" in data["yolo_detection"]
        assert "box_count" in data["yolo_detection"]

def test_png_image_upload():
    img_bytes = create_test_image(color=(50, 180, 70), size=(80, 80), format="PNG")
    files = {"file": ("mulberry_leaf.png", img_bytes, "image/png")}
    
    response = client.post("/api/v1/leaf-analysis", files=files)
    assert response.status_code == 200
    data = response.json()
    assert data["validation"]["format"] == "PNG"

def test_unsupported_file_format():
    fake_txt = b"This is a text document, not a mulberry leaf photo."
    files = {"file": ("document.txt", fake_txt, "text/plain")}
    
    response = client.post("/api/v1/leaf-analysis", files=files)
    assert response.status_code in [400, 415]

def test_corrupt_image_bytes():
    corrupt_bytes = b"\xFF\xD8\xFF\xE0" + b"\x00" * 200  # Partial JPEG header followed by junk
    files = {"file": ("corrupt.jpg", corrupt_bytes, "image/jpeg")}
    
    response = client.post("/api/v1/leaf-analysis", files=files)
    assert response.status_code == 400
    assert "corrupted" in response.json().get("detail", "").lower() or "invalid" in response.json().get("detail", "").lower()

def test_oversized_image():
    # 5.2 MB payload
    large_payload = b"\x00" * (settings.max_upload_size_bytes + 2048)
    files = {"file": ("too_large.jpg", large_payload, "image/jpeg")}
    
    response = client.post("/api/v1/leaf-analysis", files=files)
    assert response.status_code == 413


def test_yolo_no_general_crop_label_leakage():
    """Verify YOLO Stage-1 proposals never expose non-mulberry crop disease names."""
    from PIL import ImageDraw
    img = Image.new("RGB", (320, 320), color=(45, 130, 50))
    draw = ImageDraw.Draw(img)
    for x in range(40, 260, 45):
        draw.ellipse((x, x, x + 28, x + 28), fill=(150, 95, 35))
    buf = io.BytesIO()
    img.save(buf, format="JPEG")
    response = client.post("/api/v1/leaf-analysis", files={"file": ("spotted.jpg", buf.getvalue(), "image/jpeg")})
    assert response.status_code == 200
    yolo = response.json().get("yolo_detection")
    if yolo and yolo.get("box_count", 0) > 0:
        forbidden = ("apple", "tomato", "corn", "squash", "potato", "grape", "bell_pepper")
        dom = (yolo.get("dominant_lesion") or "").lower()
        assert not any(tok in dom for tok in forbidden), f"Forbidden crop label leaked: {dom}"
        for b in yolo.get("detected_boxes", []):
            cname = (b.get("class_name") or "").lower()
            assert not any(tok in cname for tok in forbidden), f"Forbidden box label leaked: {cname}"


def test_disease_advisories_separate_fungicide_waiting_periods():
    """Verify Carbendazim (5-7d) and Mancozeb (10d) waiting periods are cleanly separated."""
    import json
    from app.services.assistant_service import answer_farmer_question
    meta_path = Path(__file__).resolve().parent.parent / "app" / "ml" / "disease_svm_meta.json"
    with open(meta_path, "r", encoding="utf-8") as f:
        meta = json.load(f)
    rust_action = meta["advisories"]["Leaf Rust"]["action"].lower()
    assert "5-7 days" in rust_action
    assert "10 days" in rust_action

    reply = answer_farmer_question("leaf rust treatment", language="en")
    joined_steps = " ".join(reply.practical_steps).lower()
    assert "5-7 days" in joined_steps
    assert "10 days" in joined_steps


