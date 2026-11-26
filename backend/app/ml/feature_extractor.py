"""
SILKMITRA AI — Mulberry Leaf 48-Dimensional Agronomic Feature Extractor
Extracts clinically grounded, explainable computer vision features:
  - 18 Color Moments (HSV + CIE-Lab)
  - 16 GLCM Texture Descriptors (Contrast, Dissimilarity, Homogeneity, Energy)
  - 7 Hu Invariant Shape & Contour Moments
  - 7 Vegetation, Chlorophyll & Necrosis Reflectance Indices
Total: 48 numerical descriptors
"""
import numpy as np
import cv2
from scipy.stats import skew
from skimage.feature import graycomatrix, graycoprops

FEATURE_NAMES = [
    # Color Moments (18)
    "hsv_h_mean", "hsv_h_std", "hsv_h_skew",
    "hsv_s_mean", "hsv_s_std", "hsv_s_skew",
    "hsv_v_mean", "hsv_v_std", "hsv_v_skew",
    "lab_l_mean", "lab_l_std", "lab_l_skew",
    "lab_a_mean", "lab_a_std", "lab_a_skew",
    "lab_b_mean", "lab_b_std", "lab_b_skew",
    # GLCM Texture (16)
    "glcm_d1_contrast_mean", "glcm_d1_contrast_range",
    "glcm_d1_dissimilarity_mean", "glcm_d1_dissimilarity_range",
    "glcm_d1_homogeneity_mean", "glcm_d1_homogeneity_range",
    "glcm_d1_energy_mean", "glcm_d1_energy_range",
    "glcm_d2_contrast_mean", "glcm_d2_contrast_range",
    "glcm_d2_dissimilarity_mean", "glcm_d2_dissimilarity_range",
    "glcm_d2_homogeneity_mean", "glcm_d2_homogeneity_range",
    "glcm_d2_energy_mean", "glcm_d2_energy_range",
    # Hu Invariant Moments (7)
    "hu_moment_1", "hu_moment_2", "hu_moment_3", "hu_moment_4",
    "hu_moment_5", "hu_moment_6", "hu_moment_7",
    # Vegetation & Reflectance Indices (7)
    "veg_exg_mean", "veg_exr_mean", "veg_cive_mean", "veg_ndvi_proxy",
    "ratio_chlorophyll_green", "ratio_chlorotic_yellow", "ratio_necrotic_brown"
]

def extract_color_moments(img_rgb: np.ndarray) -> list[float]:
    """Computes mean, std, and skewness across HSV and Lab color spaces (18 features)."""
    hsv = cv2.cvtColor(img_rgb, cv2.COLOR_RGB2HSV)
    lab = cv2.cvtColor(img_rgb, cv2.COLOR_RGB2LAB)
    
    moments = []
    # HSV channels (H: 0-180, S: 0-255, V: 0-255 in OpenCV)
    for c in range(3):
        channel = hsv[:, :, c].astype(np.float32)
        mean_val = float(np.mean(channel))
        std_val = float(np.std(channel))
        skew_val = float(skew(channel.ravel(), bias=False)) if std_val > 1e-4 else 0.0
        moments.extend([mean_val, std_val, skew_val])
        
    # Lab channels (L: 0-255, a: 0-255, b: 0-255)
    for c in range(3):
        channel = lab[:, :, c].astype(np.float32)
        mean_val = float(np.mean(channel))
        std_val = float(np.std(channel))
        skew_val = float(skew(channel.ravel(), bias=False)) if std_val > 1e-4 else 0.0
        moments.extend([mean_val, std_val, skew_val])
        
    return moments

def extract_glcm_features(img_gray: np.ndarray) -> list[float]:
    """Computes Gray-Level Co-occurrence Matrix texture descriptors across 2 distances and 4 angles (16 features)."""
    # Quantize to 64 gray levels for computational efficiency and robust co-occurrence statistics
    quantized = (img_gray // 4).astype(np.uint8)
    angles = [0, np.pi/4, np.pi/2, 3*np.pi/4]
    
    features = []
    for dist in [1, 2]:
        glcm = graycomatrix(quantized, distances=[dist], angles=angles, levels=64, symmetric=True, normed=True)
        for prop in ['contrast', 'dissimilarity', 'homogeneity', 'energy']:
            vals = graycoprops(glcm, prop)[0] # values across 4 angles
            features.append(float(np.mean(vals)))
            features.append(float(np.ptp(vals))) # range (max - min)
            
    return features

def extract_hu_moments(img_gray: np.ndarray) -> list[float]:
    """Computes 7 log-transformed Hu invariant shape/contour moments from Otsu binary mask (7 features)."""
    _, thresh = cv2.threshold(img_gray, 0, 255, cv2.THRESH_BINARY + cv2.THRESH_OTSU)
    m = cv2.moments(thresh)
    hu = cv2.HuMoments(m).flatten()
    # Log transform with sign preservation: -sign(h) * log10(|h| + epsilon)
    log_hu = []
    for h in hu:
        sign = 1.0 if h >= 0 else -1.0
        val = -sign * np.log10(np.abs(h) + 1e-12)
        log_hu.append(float(val))
    return log_hu

def extract_vegetation_features(img_rgb: np.ndarray) -> list[float]:
    """Computes agronomical reflectance indices and lesion color area ratios (7 features)."""
    arr = img_rgb.astype(np.float32) / 255.0
    r = arr[:, :, 0]
    g = arr[:, :, 1]
    b = arr[:, :, 2]
    
    # Excess Green (ExG) and Excess Red (ExR)
    exg = 2.0 * g - r - b
    exr = 1.4 * r - g
    # CIVE (Color Index of Vegetation Extraction)
    cive = 0.441 * r - 0.811 * g + 0.385 * b + 0.07
    # NDVI optical reflectance proxy: (G - R) / (G + R + eps)
    ndvi_proxy = (g - r) / (g + r + 1e-5)
    
    # Pathological coverage ratios
    # Chlorophyll green: high green reflectance
    green_mask = (g > r) & (g > b) & (exg > 0.05)
    ratio_green = float(np.mean(green_mask))
    
    # Chlorotic yellow: high red and green, low blue
    yellow_mask = (r > 0.4) & (g > 0.35) & (b < 0.35) & (np.abs(r - g) < 0.2)
    ratio_yellow = float(np.mean(yellow_mask))
    
    # Necrotic brown: darker, reddish-brown tones
    brown_mask = (r > g) & (g > b) & (r < 0.5) & (exr > 0.0)
    ratio_brown = float(np.mean(brown_mask))
    
    return [
        float(np.mean(exg)),
        float(np.mean(exr)),
        float(np.mean(cive)),
        float(np.mean(ndvi_proxy)),
        ratio_green,
        ratio_yellow,
        ratio_brown
    ]

def extract_features_from_image(img_rgb: np.ndarray, target_size=(384, 384)) -> np.ndarray:
    """
    Extracts the full 48-dimensional feature vector from an RGB image.
    Standardizes dimensions to target_size for consistent texture and scale invariants.
    """
    if img_rgb.shape[:2] != target_size:
        img_resized = cv2.resize(img_rgb, target_size, interpolation=cv2.INTER_AREA)
    else:
        img_resized = img_rgb
        
    img_gray = cv2.cvtColor(img_resized, cv2.COLOR_RGB2GRAY)
    
    f_color = extract_color_moments(img_resized)
    f_glcm = extract_glcm_features(img_gray)
    f_hu = extract_hu_moments(img_gray)
    f_veg = extract_vegetation_features(img_resized)
    
    feat_vec = np.array(f_color + f_glcm + f_hu + f_veg, dtype=np.float32)
    return feat_vec
