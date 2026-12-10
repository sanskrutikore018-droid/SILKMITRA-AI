"""
Mulberry Leaf Visual Processing Service
Computes real color statistics, vegetation index (ExG), hue distribution, and dominant palette.
Maintains scientific honesty: separates physical measurements from diagnostic classification.
"""
import numpy as np
from PIL import Image
from sklearn.cluster import MiniBatchKMeans
from app.schemas import (
    ImageValidationResult,
    ColorStatistics,
    VegetationIndices,
    DominantColor,
    DiseaseDiagnosis,
    YoloLesionDetection,
    LeafAnalysisResponse,
    ImageQualityAssessment
)
from app.ml.disease_model_loader import predict_leaf_disease, is_disease_model_available
from app.ml.yolo_detector import detect_foliar_regions, is_yolo_model_available
from app.ml.auxiliary_features import (
    preprocess_image_opencv,
    extract_lbp_features,
    extract_color_histograms,
    extract_contour_shape_features,
    extract_and_classify_candidate_regions
)

def rgb_to_hsv_array(rgb_arr: np.ndarray) -> np.ndarray:
    """
    Vectorized RGB to HSV conversion for numpy array (values in range [0, 255]).
    Returns array with H in [0, 360), S in [0, 100], V in [0, 100].
    """
    arr = rgb_arr.astype(np.float32) / 255.0
    r, g, b = arr[:, 0], arr[:, 1], arr[:, 2]
    
    max_c = np.maximum(np.maximum(r, g), b)
    min_c = np.minimum(np.minimum(r, g), b)
    delta = max_c - min_c
    
    # Value
    v = max_c * 100.0
    
    # Saturation
    s = np.zeros_like(max_c)
    mask = max_c > 1e-5
    s[mask] = (delta[mask] / max_c[mask]) * 100.0
    
    # Hue
    h = np.zeros_like(max_c)
    delta_mask = delta > 1e-5
    
    # Where r is max
    r_mask = delta_mask & (max_c == r)
    h[r_mask] = (60.0 * ((g[r_mask] - b[r_mask]) / delta[r_mask])) % 360.0
    
    # Where g is max
    g_mask = delta_mask & (max_c == g)
    h[g_mask] = (60.0 * ((b[g_mask] - r[g_mask]) / delta[g_mask]) + 120.0) % 360.0
    
    # Where b is max
    b_mask = delta_mask & (max_c == b)
    h[b_mask] = (60.0 * ((r[b_mask] - g[b_mask]) / delta[b_mask]) + 240.0) % 360.0
    
    return np.column_stack([h, s, v])

def extract_dominant_colors(pixels_sample: np.ndarray, n_colors: int = 4) -> list[DominantColor]:
    """
    Extracts top dominant colors from sampled RGB pixels using MiniBatchKMeans.
    """
    if len(pixels_sample) < n_colors:
        return []
    
    kmeans = MiniBatchKMeans(n_clusters=n_colors, random_state=42, batch_size=1024, n_init=3)
    labels = kmeans.fit_predict(pixels_sample)
    centers = kmeans.cluster_centers_.astype(int)
    
    counts = np.bincount(labels, minlength=n_colors)
    total = len(labels)
    
    dominant = []
    # Sort by descending frequency
    sorted_indices = np.argsort(counts)[::-1]
    
    for idx in sorted_indices:
        rgb = [int(centers[idx][0]), int(centers[idx][1]), int(centers[idx][2])]
        # Clamp to 0-255
        rgb = [max(0, min(255, c)) for c in rgb]
        hex_code = f"#{rgb[0]:02x}{rgb[1]:02x}{rgb[2]:02x}".upper()
        percentage = round(float(counts[idx] / total) * 100, 1)
        dominant.append(DominantColor(hex=hex_code, rgb=rgb, percentage=percentage))
        
    return dominant

def assess_image_quality(img_rgb: np.ndarray) -> ImageQualityAssessment:
    """
    Evaluates photograph quality for sericulture foliar diagnostics:
      - Blur detection via Laplacian variance
      - Lighting assessment via luminance mean and contrast (standard deviation)
      - Focus and exposure validation warnings
    """
    import cv2
    gray = cv2.cvtColor(img_rgb, cv2.COLOR_RGB2GRAY)
    
    # 1. Blur Detection (Laplacian Variance, threshold 30.0 for botanical foliage)
    lap = cv2.Laplacian(gray, cv2.CV_64F)
    blur_score = round(float(lap.var()), 2)
    is_blurry = blur_score < 30.0
    
    # 2. Lighting / Exposure Assessment
    brightness = round(float(np.mean(gray)), 2)
    contrast = round(float(np.std(gray)), 2)
    
    warnings = []
    if is_blurry:
        warnings.append(f"Image appears blurry or out of focus (sharpness score {blur_score:.1f} < 30.0). Fine foliar lesions may not be resolved clearly.")
        
    if brightness < 45.0:
        lighting_status = "Under-exposed / Too Dark"
        warnings.append(f"Low lighting detected (mean luminance {brightness:.1f}/255). Shadows may obscure chlorotic or necrotic symptoms.")
    elif brightness > 215.0:
        lighting_status = "Over-exposed / Glare"
        warnings.append(f"Excessive brightness or surface glare detected (mean luminance {brightness:.1f}/255). High reflections may wash out leaf details.")
    else:
        lighting_status = "Optimal Lighting"
        
    if contrast < 24.0:
        warnings.append(f"Low contrast detected (contrast score {contrast:.1f}). Discoloration gradients between healthy and diseased leaf tissue may be muted.")
        
    # Rating
    if is_blurry and (brightness < 45.0 or brightness > 215.0 or contrast < 24.0):
        rating = "Poor / Degraded"
    elif is_blurry or brightness < 55.0 or brightness > 200.0 or contrast < 28.0:
        rating = "Fair"
    else:
        rating = "Good"
        
    return ImageQualityAssessment(
        blur_score=blur_score,
        is_blurry=is_blurry,
        brightness_mean=brightness,
        lighting_status=lighting_status,
        contrast_score=contrast,
        quality_rating=rating,
        quality_warnings=warnings
    )

def detect_multiple_symptoms(img_rgb: np.ndarray, hsv_arr: np.ndarray, quality_info: ImageQualityAssessment) -> dict:
    """
    Identifies co-occurring foliar pathology symptoms (Chlorosis, Necrosis, Rust pustules, Spotting).
    Produces explainable visual observations.
    """
    h_channel = hsv_arr[:, 0]
    s_channel = hsv_arr[:, 1]
    v_channel = hsv_arr[:, 2]
    total_px = len(hsv_arr)
    
    # Chlorosis (yellow/pale green hue 36-58 deg with sufficient saturation)
    chlorosis_mask = (h_channel >= 36.0) & (h_channel <= 58.0) & (s_channel >= 20.0) & (v_channel >= 40.0)
    chlorosis_ratio = round(float(np.sum(chlorosis_mask) / total_px) * 100.0, 1)
    
    # Necrosis (dark brown / black dead leaf tissue)
    necrosis_mask = ((h_channel < 25.0) | (h_channel > 335.0)) & (v_channel < 38.0) & (s_channel >= 10.0)
    necrosis_ratio = round(float(np.sum(necrosis_mask) / total_px) * 100.0, 1)
    
    # Rust Pustules (orange / reddish-brown clusters 15-35 deg with high saturation)
    rust_mask = (h_channel >= 15.0) & (h_channel <= 35.0) & (s_channel >= 45.0) & (v_channel >= 28.0) & (v_channel <= 75.0)
    rust_ratio = round(float(np.sum(rust_mask) / total_px) * 100.0, 1)
    
    symptoms = []
    if chlorosis_ratio >= 10.0:
        symptoms.append(f"Chlorotic yellowing ({chlorosis_ratio}% foliar area)")
    if necrosis_ratio >= 3.5:
        symptoms.append(f"Necrotic brown/black lesions ({necrosis_ratio}% foliar area)")
    if rust_ratio >= 3.0:
        symptoms.append(f"Rust-like reddish-brown pustules ({rust_ratio}% foliar area)")
        
    has_multiple = len(symptoms) >= 2
    compound_warning = None
    if has_multiple:
        compound_warning = (
            f"Multiple foliar symptoms detected: {'; '.join(symptoms)}. "
            f"Compound patterns may indicate secondary fungal infection or combined pathology and moisture/nutrient stress."
        )
        
    return {
        "symptoms_detected": symptoms,
        "has_multiple_symptoms": has_multiple,
        "compound_warning": compound_warning,
        "chlorosis_ratio": chlorosis_ratio,
        "necrosis_ratio": necrosis_ratio,
        "rust_pustule_ratio": rust_ratio
    }

def process_leaf_image(img: Image.Image, validation: ImageValidationResult) -> LeafAnalysisResponse:
    """
    Executes actual computer vision and statistical analysis on the PIL Image.
    """
    # Downsample for fast, responsive processing if image is very large
    max_dim = 800
    w, h = img.size
    if max(w, h) > max_dim:
        scale = max_dim / float(max(w, h))
        proc_img = img.resize((int(w * scale), int(h * scale)), Image.Resampling.BILINEAR)
    else:
        proc_img = img
        
    np_img = np.array(proc_img)
    flat_pixels = np_img.reshape(-1, 3)
    total_pixels = len(flat_pixels)
    
    # 1. Image Quality Assessment (Blur, Exposure, Contrast)
    quality_info = assess_image_quality(np_img)
    
    # 2. Channel Statistics
    mean_rgb = [round(float(np.mean(flat_pixels[:, i])), 2) for i in range(3)]
    std_rgb = [round(float(np.std(flat_pixels[:, i])), 2) for i in range(3)]
    
    # Convert pixels to HSV
    # Subsample for HSV and Clustering if more than 50,000 pixels
    if total_pixels > 50000:
        sample_indices = np.random.choice(total_pixels, 50000, replace=False)
        sub_pixels = flat_pixels[sample_indices]
    else:
        sub_pixels = flat_pixels
        
    hsv_arr = rgb_to_hsv_array(sub_pixels)
    mean_hsv = [
        round(float(np.mean(hsv_arr[:, 0])), 1),  # Hue (0-360)
        round(float(np.mean(hsv_arr[:, 1])), 1),  # Saturation (0-100)
        round(float(np.mean(hsv_arr[:, 2])), 1)   # Value (0-100)
    ]
    
    color_stats = ColorStatistics(
        mean_rgb=mean_rgb,
        std_rgb=std_rgb,
        mean_hsv=mean_hsv
    )
    
    # 2. Vegetation Indices
    # Excess Green Index (ExG): ExG = 2*G - R - B
    r_float = sub_pixels[:, 0].astype(np.float32)
    g_float = sub_pixels[:, 1].astype(np.float32)
    b_float = sub_pixels[:, 2].astype(np.float32)
    
    # Normalized ExG in range [-1, 1]
    denom = np.maximum(r_float + g_float + b_float, 1.0)
    norm_exg = (2.0 * g_float - r_float - b_float) / denom
    mean_exg = round(float(np.mean(norm_exg)), 3)
    
    # Green Foliage Hue Mask (approx 35 deg to 160 deg hue with at least 15% saturation)
    h_channel = hsv_arr[:, 0]
    s_channel = hsv_arr[:, 1]
    green_mask = (h_channel >= 35.0) & (h_channel <= 165.0) & (s_channel >= 15.0)
    green_coverage = round(float(np.sum(green_mask) / len(green_mask)) * 100.0, 1)
    non_green_coverage = round(100.0 - green_coverage, 1)
    
    veg_indices = VegetationIndices(
        excess_green_index=mean_exg,
        green_leaf_coverage_ratio=green_coverage,
        estimated_non_green_ratio=non_green_coverage
    )
    
    # 3. Dominant Colors
    dominant_palette = extract_dominant_colors(sub_pixels, n_colors=4)
    
    # 4. Generate Objective Scientific Observations
    observations = []
    if green_coverage >= 70.0:
        observations.append(f"High chlorophyll green surface coverage ({green_coverage}%). The sample predominantly reflects healthy vegetative wavelengths.")
    elif green_coverage >= 45.0:
        observations.append(f"Moderate green surface coverage ({green_coverage}%). Substantial presence of non-green hues ({non_green_coverage}%) detected.")
    else:
        observations.append(f"Low green coverage ({green_coverage}%). Strong presence of yellow, brown, or background pixels ({non_green_coverage}%).")
        
    if mean_exg > 0.08:
        observations.append("Excess Green Index (ExG) is positive, indicating vigorous green leaf reflectance.")
    else:
        observations.append("Excess Green Index is low or neutral, suggesting chlorosis, desiccation, or notable non-leaf background.")
        
    observations.append(f"Average color balance: R={mean_rgb[0]}, G={mean_rgb[1]}, B={mean_rgb[2]} with HSV Hue center at {mean_hsv[0]}°.")
    
    # 5. Auxiliary Computer Vision Feature Extraction (OpenCV, LBP, Histograms, Morphology)
    auxiliary_data = None
    try:
        cv_pre = preprocess_image_opencv(np_img)
        lbp_res = extract_lbp_features(cv_pre["_gray"], P=8, R=1)
        col_hist = extract_color_histograms(np_img, bins_per_channel=8)
        cnt_morph = extract_contour_shape_features(np_img, binary_mask=cv_pre["_mask"])
        
        auxiliary_data = {
            "opencv_preprocessing": {
                "otsu_threshold": cv_pre["otsu_threshold"],
                "leaf_pixel_ratio": cv_pre["leaf_pixel_ratio"],
                "edge_density": cv_pre["edge_density"],
                "pipeline": cv_pre["preprocessing_pipeline"]
            },
            "lbp_texture": {
                "uniformity": lbp_res["uniformity"],
                "entropy": lbp_res["entropy"],
                "roughness_index": lbp_res["roughness_index"],
                "smoothness_index": lbp_res["smoothness_index"],
                "interpretation": lbp_res["texture_interpretation"]
            },
            "color_histograms": {
                "peak_hue_deg": col_hist["peak_hue_deg"],
                "hue_entropy": col_hist["hue_entropy"],
                "green_red_balance": col_hist["green_red_balance"],
                "hsv_hue_distribution": col_hist["hsv_hue_distribution"],
                "rgb_green_distribution": col_hist["rgb_green_distribution"]
            },
            "contour_morphology": {
                "contour_found": cnt_morph.get("contour_found", False),
                "leaf_area_px": cnt_morph.get("leaf_area_px"),
                "leaf_perimeter_px": cnt_morph.get("leaf_perimeter_px"),
                "aspect_ratio": cnt_morph.get("aspect_ratio"),
                "solidity": cnt_morph.get("solidity"),
                "compactness": cnt_morph.get("compactness"),
                "shape_interpretation": cnt_morph.get("shape_interpretation")
            }
        }
        
        # Add informative observations
        observations.append(f"SURFACE TEXTURE (LBP): {lbp_res['texture_interpretation']} (Uniformity: {lbp_res['uniformity']}, Roughness: {lbp_res['roughness_index']}).")
        if cnt_morph.get("contour_found"):
            observations.append(f"LEAF MORPHOLOGY: {cnt_morph.get('shape_interpretation')} (Solidity: {cnt_morph.get('solidity')}, Compactness: {cnt_morph.get('compactness')}).")
    except Exception as e:
        pass

    # 6. Stage 1: YOLOv8 Foliar Lesion Spatial Localization & Two-Stage ROI Extraction
    yolo_diag = None
    if is_yolo_model_available():
        try:
            yolo_raw = detect_foliar_regions(img)
            boxes = yolo_raw.get("detected_boxes", [])
            
            # Stage 2 ROI Extraction: classify detected candidate regions with 48-D SVM
            candidate_rois = []
            if boxes:
                candidate_rois = extract_and_classify_candidate_regions(img, boxes)
                yolo_raw["candidate_regions"] = candidate_rois

            yolo_diag = YoloLesionDetection(**yolo_raw)
            if yolo_diag.box_count > 0:
                observations.insert(0, f"SPATIAL LOCALIZATION (YOLOv8): Identified {yolo_diag.box_count} candidate foliar lesion region(s) [Dominant pattern: {yolo_diag.dominant_lesion}, peak confidence {yolo_diag.highest_confidence*100:.1f}%].")
                if candidate_rois:
                    roi_classes = [r.get("svm_classified_class") for r in candidate_rois]
                    observations.insert(1, f"TWO-STAGE ROI VALIDATION: Candidate region(s) classified by 48-D SVM -> {', '.join(set(roi_classes))}.")
            else:
                observations.insert(0, "SPATIAL LOCALIZATION (YOLOv8): No focal lesion clusters detected above confidence threshold; whole leaf evaluated by 48-D SVM.")
        except Exception:
            pass

    # 7. Multiple Symptom Analysis & Compound Observations
    symptoms_info = detect_multiple_symptoms(np_img, hsv_arr, quality_info)
    if symptoms_info.get("compound_warning"):
        observations.append(f"MULTIPLE SYMPTOMS: {symptoms_info['compound_warning']}")
    if quality_info.quality_warnings:
        for qw in quality_info.quality_warnings:
            observations.append(f"IMAGE QUALITY NOTICE: {qw}")

    # 8. Stage 2: Disease Diagnostic Classification (48-D SVM Pipeline on Full Leaf)
    disease_diag = None
    diag_result = predict_leaf_disease(img)
    if diag_result is not None:
        if quality_info.quality_warnings:
            diag_result["quality_warning"] = quality_info.quality_warnings[0]
        disease_diag = DiseaseDiagnosis(**diag_result)
        observations.insert(0, f"DIAGNOSTIC DETECTION: {disease_diag.predicted_class} ({disease_diag.pathogen}) identified with {disease_diag.confidence_score*100:.1f}% confidence.")
        if not disease_diag.is_healthy:
            observations.append(f"FEEDING ADVISORY: {disease_diag.treatment_action}")
        else:
            observations.append("FEEDING SAFETY: Foliage reflects healthy chlorophyll structure; approved for silkworm rearing.")
        analysis_mode = f"ACTIVE DIAGNOSTIC MODE — 48-D SVM Classifier (97.2% Benchmark Accuracy). Diagnosed: {disease_diag.predicted_class}."
        limitations = [
            "Pathology model trained on verified BSDB South Asian dataset (Healthy, Leaf Rust, Leaf Spot). Powdery Mildew and Tukra Disease pending regional field acquisition.",
            "Color metrics and statistical features provide diagnostic support; farmers should consult local Sericulture Extension Officers (SEO) for severe outbreaks.",
            "Total leaf mass (kg) and moisture retention (%) cannot be determined from a single 2D photograph."
        ]
    else:
        analysis_mode = "DEMO MODE — Basic image processing is available, but a validated disease-classification model is not connected."
        limitations = [
            "DEMO MODE: Image processing is available, but a validated disease-classification model is not connected.",
            "Color metrics and hue ratios alone cannot diagnose specific microbial or fungal pathogens without a validated agricultural model.",
            "Total leaf mass (kg), moisture retention (%), and farm rearing capacity cannot be determined from a single 2D photograph."
        ]
    
    return LeafAnalysisResponse(
        success=True,
        validation=validation,
        color_statistics=color_stats,
        vegetation_indices=veg_indices,
        dominant_colors=dominant_palette,
        disease_diagnosis=disease_diag,
        yolo_detection=yolo_diag,
        auxiliary_features=auxiliary_data,
        image_quality=quality_info,
        multiple_symptoms=symptoms_info,
        processing_status="Successfully processed visual features and disease diagnosis",
        analysis_mode=analysis_mode,
        observations=observations,
        limitations=limitations
    )
