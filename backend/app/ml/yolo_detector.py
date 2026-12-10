"""
SILKMITRA AI — YOLOv8 Foliar Lesion & Disease Detection Engine
Loads the trained YOLOv8n detector to localize foliar disease lesions and candidate regions of interest (ROI).
Integrates with Stage 2 (SVM 48-D Fine-Grained Classifier) for end-to-end clinical sericulture diagnosis.
"""
import os
import json
import logging
from pathlib import Path
from typing import Dict, Any, Optional, List
import numpy as np
from PIL import Image

logger = logging.getLogger("silkmitra-yolo-ml")

CURRENT_DIR = Path(__file__).resolve().parent
YOLO_MODEL_PATH = CURRENT_DIR / "yolo_foliar_disease.pt"
YOLO_META_PATH = CURRENT_DIR / "yolo_foliar_disease_meta.json"

_CACHED_YOLO_MODEL = None
_CACHED_YOLO_META = None

def get_yolo_model():
    """Lazy loader and in-memory cache for the trained YOLOv8 model."""
    global _CACHED_YOLO_MODEL, _CACHED_YOLO_META
    if _CACHED_YOLO_MODEL is None and YOLO_MODEL_PATH.exists():
        try:
            from ultralytics import YOLO
            _CACHED_YOLO_MODEL = YOLO(str(YOLO_MODEL_PATH))
            logger.info(f"Successfully loaded YOLOv8 disease detector from {YOLO_MODEL_PATH}")
        except Exception as e:
            logger.error(f"Failed to load YOLO model from {YOLO_MODEL_PATH}: {e}")
            _CACHED_YOLO_MODEL = None

    if _CACHED_YOLO_META is None and YOLO_META_PATH.exists():
        try:
            with open(YOLO_META_PATH, "r", encoding="utf-8") as f:
                _CACHED_YOLO_META = json.load(f)
        except Exception as e:
            logger.error(f"Failed to load YOLO metadata from {YOLO_META_PATH}: {e}")
            _CACHED_YOLO_META = None

    return _CACHED_YOLO_MODEL, _CACHED_YOLO_META

def is_yolo_model_available() -> bool:
    """Returns True if the YOLO model weights exist and can be loaded."""
    model, _ = get_yolo_model()
    return model is not None

def detect_foliar_regions(pil_img: Image.Image, conf_threshold: float = 0.20) -> Dict[str, Any]:
    """
    Runs YOLOv8 object detection on the PIL Image to localize foliar lesions.
    Returns structured detection proposal dictionary.
    """
    model, meta = get_yolo_model()
    if model is None:
        return {
            "model_available": False,
            "detected_boxes": [],
            "box_count": 0,
            "message": "YOLO foliar disease model not loaded."
        }

    try:
        w_orig, h_orig = pil_img.size
        # Predict with YOLOv8
        results = model.predict(source=pil_img, imgsz=320, conf=conf_threshold, verbose=False)
        
        detected_boxes: List[Dict[str, Any]] = []
        dominant_class = "Healthy / Unaffected"
        max_conf = 0.0

        if len(results) > 0 and results[0].boxes is not None:
            boxes = results[0].boxes
            class_names = results[0].names

            for box in boxes:
                xyxy = box.xyxy[0].tolist()  # [x1, y1, x2, y2]
                conf = float(box.conf[0])
                cls_id = int(box.cls[0])
                cls_name = class_names.get(cls_id, f"Class_{cls_id}")

                norm_box = [
                    round(xyxy[0] / max(w_orig, 1), 4),
                    round(xyxy[1] / max(h_orig, 1), 4),
                    round(xyxy[2] / max(w_orig, 1), 4),
                    round(xyxy[3] / max(h_orig, 1), 4)
                ]

                detected_boxes.append({
                    "box_pixels": [round(coord, 1) for coord in xyxy],
                    "box_normalized": norm_box,
                    "confidence": round(conf, 4),
                    "class_id": cls_id,
                    "class_name": "Candidate Foliar ROI",
                    "raw_proposal_class": cls_name
                })

                if conf > max_conf:
                    max_conf = conf

        if detected_boxes:
            dominant_class = "Candidate Foliar Region (General Plant ROI Model — Stage 1 Only)"

        return {
            "model_available": True,
            "detected_boxes": detected_boxes,
            "box_count": len(detected_boxes),
            "dominant_lesion": dominant_class,
            "highest_confidence": round(max_conf, 4) if detected_boxes else 0.0,
            "model_architecture": "YOLOv8n (3.2M params, Ultralytics) — Stage 1 ROI Proposer",
            "pipeline_stage": "Stage 1 Lesion Spatial Localization",
            "training_dataset_context": (
                "Trained on general plant foliar lesion benchmark (17 non-mulberry classes, 1,896 images). "
                "General crop labels are suppressed; Stage 1 proposes spatial candidate ROIs only while Stage 2 48-D SVM performs mulberry disease classification."
            ),
        }

    except Exception as e:
        logger.error(f"YOLO foliar detection inference failed: {e}", exc_info=True)
        return {
            "model_available": True,
            "detected_boxes": [],
            "box_count": 0,
            "error": str(e)
        }
