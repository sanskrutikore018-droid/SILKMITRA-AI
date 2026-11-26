"""
SILKMITRA AI — Auxiliary Computer Vision & Feature Extraction Engine
Provides clinically grounded, non-invasive image processing modules:
  1. OpenCV Image Preprocessing (Denoising, CLAHE, Canny Edge Detection, Otsu Masking)
  2. Local Binary Patterns (LBP) Micro-Texture Analysis (Radius R, Points P, Uniform Patterns)
  3. Multi-Channel Color Histograms (HSV + RGB channel distributions, Entropy, Peak Hue)
  4. Contour-Based Leaf Shape & Morphology Analysis (Area, Perimeter, Solidity, Compactness, Eccentricity)
  5. YOLO Candidate Region Extraction & Two-Stage ROI Crop Handler

CRITICAL ARCHITECTURAL CONTRACT:
These auxiliary descriptors complement the existing 48-D SVM feature vector.
They DO NOT modify the 48-D contract used by disease_svm_model.joblib, ensuring 100% backward compatibility.
"""

import math
from typing import Dict, Any, List, Optional, Tuple
import numpy as np
import cv2
from PIL import Image
from skimage.feature import local_binary_pattern


# ============================================================================
# 1. OpenCV Image Preprocessing
# ============================================================================

def preprocess_image_opencv(img_rgb: np.ndarray) -> Dict[str, Any]:
    """
    Performs standardized agronomic image preprocessing:
      - Contrast-Limited Adaptive Histogram Equalization (CLAHE) on CIE-Lab luminance
      - Bilateral filtering for edge-preserving denoising
      - Otsu thresholding for automated leaf-background segmentation
      - Canny edge detection for foliar margin and venation tracing
    """
    h, w = img_rgb.shape[:2]
    
    # 1. Bilateral filter (edge-preserving smoothing)
    denoised_rgb = cv2.bilateralFilter(img_rgb, d=5, sigmaColor=50, sigmaSpace=50)
    
    # 2. CLAHE enhancement in Lab color space
    lab = cv2.cvtColor(denoised_rgb, cv2.COLOR_RGB2LAB)
    l_channel, a_channel, b_channel = cv2.split(lab)
    clahe = cv2.createCLAHE(clipLimit=2.0, tileGridSize=(8, 8))
    enhanced_l = clahe.apply(l_channel)
    enhanced_lab = cv2.merge([enhanced_l, a_channel, b_channel])
    enhanced_rgb = cv2.cvtColor(enhanced_lab, cv2.COLOR_LAB2RGB)
    
    # 3. Grayscale conversion & Otsu thresholding
    gray = cv2.cvtColor(denoised_rgb, cv2.COLOR_RGB2GRAY)
    otsu_thresh_val, otsu_mask = cv2.threshold(gray, 0, 255, cv2.THRESH_BINARY + cv2.THRESH_OTSU)
    
    # Invert mask if background is brighter than leaf
    mask_mean = np.mean(otsu_mask)
    if mask_mean > 128:
        otsu_mask = cv2.bitwise_not(otsu_mask)
        
    # Morphological cleanup (close small holes, remove speckles)
    kernel_3x3 = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (3, 3))
    cleaned_mask = cv2.morphologyEx(otsu_mask, cv2.MORPH_OPEN, kernel_3x3)
    cleaned_mask = cv2.morphologyEx(cleaned_mask, cv2.MORPH_CLOSE, kernel_3x3)
    
    # 4. Canny edge detection
    canny_edges = cv2.Canny(gray, threshold1=50, threshold2=150)
    edge_density = float(np.count_nonzero(canny_edges) / max(h * w, 1))
    
    return {
        "image_shape": [int(h), int(w)],
        "otsu_threshold": float(round(otsu_thresh_val, 2)),
        "leaf_pixel_ratio": float(round(float(np.count_nonzero(cleaned_mask)) / max(h * w, 1), 4)),
        "edge_density": float(round(edge_density, 4)),
        "preprocessing_pipeline": "BilateralFilter(d=5) -> CLAHE(clip=2.0) -> OtsuThreshold -> MorphologicalClose -> Canny(50, 150)",
        "_mask": cleaned_mask,
        "_gray": gray,
        "_enhanced_rgb": enhanced_rgb
    }


# ============================================================================
# 2. Local Binary Patterns (LBP) Texture Analysis
# ============================================================================

def extract_lbp_features(img_gray: np.ndarray, P: int = 8, R: int = 1) -> Dict[str, Any]:
    """
    Extracts circular Local Binary Patterns (LBP) using rotation-invariant uniform patterns.
    Quantifies fine surface texture alterations characteristic of fungal pustules (Leaf Rust)
    and necrotic tissue collapse (Leaf Spot).
    
    Parameters:
      - P: Number of circularly symmetric neighbor points (default 8)
      - R: Radius of circle in pixels (default 1)
    """
    lbp = local_binary_pattern(img_gray, P=P, R=R, method="uniform")
    
    # Uniform LBP produces P + 2 distinct output values (0 to P+1)
    n_bins = P + 2
    hist, _ = np.histogram(lbp.ravel(), bins=n_bins, range=(0, n_bins), density=True)
    hist = hist.astype(np.float64)
    
    # Texture metrics
    # Uniformity (Energy): sum of squared probabilities
    uniformity = float(np.sum(hist ** 2))
    
    # Entropy: Shannon entropy of the pattern distribution
    non_zero = hist[hist > 1e-7]
    entropy = float(-np.sum(non_zero * np.log2(non_zero))) if len(non_zero) > 0 else 0.0
    
    # Roughness index: proportion of non-uniform edge / corner patterns (last bin)
    roughness = float(hist[-1])
    
    # Smoothness index: proportion of uniform flat regions (bins 0 and P)
    flatness = float(hist[0] + (hist[P] if P < len(hist) else 0.0))
    
    return {
        "points_p": P,
        "radius_r": R,
        "n_bins": n_bins,
        "uniformity": round(uniformity, 4),
        "entropy": round(entropy, 4),
        "roughness_index": round(roughness, 4),
        "smoothness_index": round(flatness, 4),
        "histogram": [round(float(v), 4) for v in hist.tolist()],
        "texture_interpretation": (
            "Smooth vegetative surface" if uniformity > 0.35 and roughness < 0.20
            else "Irregular textured surface with micro-lesions" if roughness >= 0.20
            else "Moderately textured foliar surface"
        )
    }


# ============================================================================
# 3. Multi-Channel Color Histograms
# ============================================================================

def extract_color_histograms(img_rgb: np.ndarray, bins_per_channel: int = 8) -> Dict[str, Any]:
    """
    Computes normalized color histograms across HSV and RGB color spaces.
    Identifies chlorophyll shifts, chlorosis (yellowing), and necrotic browning.
    """
    hsv = cv2.cvtColor(img_rgb, cv2.COLOR_RGB2HSV)
    
    # 1. HSV channel histograms
    # H: 0-180, S: 0-256, V: 0-256 in OpenCV
    hist_h, _ = np.histogram(hsv[:, :, 0], bins=bins_per_channel, range=(0, 180), density=True)
    hist_s, _ = np.histogram(hsv[:, :, 1], bins=bins_per_channel, range=(0, 256), density=True)
    hist_v, _ = np.histogram(hsv[:, :, 2], bins=bins_per_channel, range=(0, 256), density=True)
    
    # 2. RGB channel histograms
    hist_r, _ = np.histogram(img_rgb[:, :, 0], bins=bins_per_channel, range=(0, 256), density=True)
    hist_g, _ = np.histogram(img_rgb[:, :, 1], bins=bins_per_channel, range=(0, 256), density=True)
    hist_b, _ = np.histogram(img_rgb[:, :, 2], bins=bins_per_channel, range=(0, 256), density=True)
    
    # Dominant Hue angle in degrees (OpenCV H is 0-180 -> scale to 0-360)
    peak_h_bin = int(np.argmax(hist_h))
    peak_hue_deg = round((peak_h_bin + 0.5) * (360.0 / bins_per_channel), 1)
    
    # Color distribution entropy across Hue
    non_zero_h = hist_h[hist_h > 1e-7]
    hue_entropy = float(-np.sum(non_zero_h * np.log2(non_zero_h))) if len(non_zero_h) > 0 else 0.0
    
    # Green-to-Red dominant ratio
    mean_g = float(np.mean(img_rgb[:, :, 1]))
    mean_r = float(np.mean(img_rgb[:, :, 0]))
    green_red_balance = round(mean_g / max(mean_r, 1.0), 3)
    
    return {
        "bins_per_channel": bins_per_channel,
        "peak_hue_deg": peak_hue_deg,
        "hue_entropy": round(hue_entropy, 3),
        "green_red_balance": green_red_balance,
        "hsv_hue_distribution": [round(float(v), 4) for v in hist_h.tolist()],
        "hsv_sat_distribution": [round(float(v), 4) for v in hist_s.tolist()],
        "hsv_val_distribution": [round(float(v), 4) for v in hist_v.tolist()],
        "rgb_red_distribution": [round(float(v), 4) for v in hist_r.tolist()],
        "rgb_green_distribution": [round(float(v), 4) for v in hist_g.tolist()],
        "rgb_blue_distribution": [round(float(v), 4) for v in hist_b.tolist()]
    }


# ============================================================================
# 4. Contour-Based Leaf Shape & Morphology Analysis
# ============================================================================

def extract_contour_shape_features(img_rgb: np.ndarray, binary_mask: Optional[np.ndarray] = None) -> Dict[str, Any]:
    """
    Extracts morphological contours to compute geometric properties of the mulberry leaf:
      - Leaf Area, Perimeter, and Equivalent Diameter
      - Aspect Ratio (Bounding Box)
      - Compactness (Circularity: 4 * pi * Area / Perimeter^2)
      - Solidity (Area / Convex Hull Area)
      - Extent (Area / Bounding Rectangle Area)
      - Eccentricity (via fitted ellipse)
    """
    h, w = img_rgb.shape[:2]
    
    if binary_mask is None:
        gray = cv2.cvtColor(img_rgb, cv2.COLOR_RGB2GRAY)
        _, binary_mask = cv2.threshold(gray, 0, 255, cv2.THRESH_BINARY + cv2.THRESH_OTSU)
        if np.mean(binary_mask) > 128:
            binary_mask = cv2.bitwise_not(binary_mask)
            
    # Find contours
    contours, _ = cv2.findContours(binary_mask, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
    
    if not contours:
        return {
            "contour_found": False,
            "message": "No discernible leaf contours detected in image."
        }
        
    # Largest contour corresponds to main leaf body
    main_contour = max(contours, key=cv2.contourArea)
    area = float(cv2.contourArea(main_contour))
    perimeter = float(cv2.arcLength(main_contour, closed=True))
    
    if area < 50.0 or perimeter < 10.0:
        return {
            "contour_found": False,
            "message": "Leaf contour too small for reliable morphology calculation."
        }
        
    # 1. Bounding rectangle & Aspect ratio
    bx, by, bw, bh = cv2.boundingRect(main_contour)
    aspect_ratio = float(bw) / float(max(bh, 1))
    rect_area = float(bw * bh)
    extent = float(area / max(rect_area, 1.0))
    
    # 2. Convex hull & Solidity
    hull = cv2.convexHull(main_contour)
    hull_area = float(cv2.contourArea(hull))
    solidity = float(area / max(hull_area, 1.0))
    
    # 3. Compactness (circularity)
    compactness = float((4.0 * math.pi * area) / max(perimeter ** 2, 1e-5))
    
    # 4. Equivalent diameter
    eq_diameter = float(math.sqrt(4.0 * area / math.pi))
    
    # 5. Fitted ellipse & Eccentricity
    eccentricity = 0.0
    orientation_deg = 0.0
    if len(main_contour) >= 5:
        try:
            ellipse = cv2.fitEllipse(main_contour)
            (center, (major_axis, minor_axis), angle) = ellipse
            if major_axis < minor_axis:
                major_axis, minor_axis = minor_axis, major_axis
            orientation_deg = float(angle)
            if major_axis > 1e-4:
                # e = sqrt(1 - (b/a)^2)
                ratio = float(minor_axis / major_axis)
                eccentricity = float(math.sqrt(max(0.0, 1.0 - (ratio ** 2))))
        except Exception:
            pass
            
    # Shape category interpretation
    if solidity > 0.90 and compactness > 0.60:
        shape_type = "Entire, broadly ovate (Healthy intact mulberry blade)"
    elif solidity < 0.82:
        shape_type = "Irregular / Lobed margin or edge necrosis"
    else:
        shape_type = "Standard ovate-cordate mulberry leaf"
        
    return {
        "contour_found": True,
        "leaf_area_px": round(area, 1),
        "leaf_perimeter_px": round(perimeter, 1),
        "bounding_box_rect": [int(bx), int(by), int(bw), int(bh)],
        "aspect_ratio": round(aspect_ratio, 3),
        "solidity": round(solidity, 3),
        "compactness": round(compactness, 3),
        "extent": round(extent, 3),
        "eccentricity": round(eccentricity, 3),
        "orientation_deg": round(orientation_deg, 1),
        "equivalent_diameter_px": round(eq_diameter, 1),
        "shape_interpretation": shape_type
    }


# ============================================================================
# 5. YOLO Candidate Region Extraction & Two-Stage ROI Classifier
# ============================================================================

def extract_and_classify_candidate_regions(
    pil_img: Image.Image,
    detected_boxes: List[Dict[str, Any]]
) -> List[Dict[str, Any]]:
    """
    Implements Stage 2 of the two-stage vision pipeline:
      Stage 1: YOLO localized candidate disease regions [x1, y1, x2, y2].
      Stage 2: Crops each candidate ROI and executes the 48-D SVM feature extraction
               pipeline to determine the pathology of that specific lesion.
    """
    from app.ml.feature_extractor import extract_features_from_image
    from app.ml.disease_model_loader import get_disease_model
    
    model, meta = get_disease_model()
    if model is None or meta is None or not detected_boxes:
        return []
        
    w_img, h_img = pil_img.size
    classes = meta.get("classes", ["Healthy", "Leaf Rust", "Leaf Spot"])
    candidate_diagnoses = []
    
    for idx, box in enumerate(detected_boxes):
        pixels = box.get("box_pixels", [])
        if len(pixels) != 4:
            continue
            
        x1 = max(0, int(pixels[0]))
        y1 = max(0, int(pixels[1]))
        x2 = min(w_img, int(pixels[2]))
        y2 = min(h_img, int(pixels[3]))
        
        crop_w = x2 - x1
        crop_h = y2 - y1
        
        # Require minimum dimensions for valid feature extraction
        if crop_w < 20 or crop_h < 20:
            continue
            
        try:
            cropped_roi = pil_img.crop((x1, y1, x2, y2))
            crop_rgb = np.array(cropped_roi.convert("RGB"))
            
            # Extract 48-D features on the cropped candidate region
            features = extract_features_from_image(crop_rgb)
            pred_idx = int(model.predict(features.reshape(1, -1))[0])
            probabilities = model.predict_proba(features.reshape(1, -1))[0]
            
            pred_class = classes[pred_idx]
            conf = float(probabilities[pred_idx])
            
            candidate_diagnoses.append({
                "region_index": idx + 1,
                "yolo_detected_class": box.get("class_name", "Candidate Lesion"),
                "yolo_confidence": box.get("confidence", 0.0),
                "box_pixels": [x1, y1, x2, y2],
                "roi_dimensions": [crop_w, crop_h],
                "svm_classified_class": pred_class,
                "svm_confidence": round(conf, 4),
                "safe_for_silkworms": pred_class == "Healthy"
            })
        except Exception:
            continue
            
    return candidate_diagnoses
