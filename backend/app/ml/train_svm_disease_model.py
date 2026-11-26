"""
SILKMITRA AI — Multi-Class SVM Disease Detection Model Training Pipeline
Trains a Support Vector Machine on 48-D agronomic computer vision features.
Enforces strict anti-leakage protocol:
  - Deduplication: Excludes the 17 duplicate images identified in Step 3A.
  - Stratified 80/20 train/test split (random_state=42).
  - Feature scaling: StandardScaler fitted strictly on training data.
  - 5-Fold Stratified Cross Validation.
  - Comprehensive held-out evaluation: Accuracy, Precision, Recall, F1, Confusion Matrix.
Exports:
  - backend/app/ml/disease_svm_model.joblib
  - backend/app/ml/disease_svm_meta.json
"""
import os
import sys
import json
import time
from pathlib import Path
from concurrent.futures import ProcessPoolExecutor, as_completed
import numpy as np
from PIL import Image
from sklearn.model_selection import train_test_split, StratifiedKFold, GridSearchCV
from sklearn.preprocessing import StandardScaler
from sklearn.svm import SVC
from sklearn.pipeline import Pipeline
from sklearn.metrics import (
    accuracy_score, precision_score, recall_score, f1_score,
    confusion_matrix, classification_report
)
import joblib

# Ensure pathing
current_dir = Path(__file__).resolve().parent
backend_root = current_dir.parent.parent
project_root = backend_root.parent
if str(backend_root) not in sys.path:
    sys.path.insert(0, str(backend_root))

from app.ml.feature_extractor import extract_features_from_image, FEATURE_NAMES

DATASET_DIR = project_root / "SILKMITRA_DATA" / "02_extracted_datasets" / "kaggle_mulberry" / "Mulberry Data"
DUPLICATE_JSON = project_root / "SILKMITRA_DATA" / "04_duplicate_analysis" / "exact_duplicates.json"
CACHE_FEATURES_NPZ = project_root / "SILKMITRA_DATA" / "04_duplicate_analysis" / "extracted_features_cache.npz"
MODEL_SAVE_PATH = current_dir / "disease_svm_model.joblib"
META_SAVE_PATH = current_dir / "disease_svm_meta.json"

CLASS_MAPPING = {
    "Disease Free leaves": 0,
    "Leaf Rust": 1,
    "Leaf spot": 2
}
CLASS_NAMES = ["Healthy", "Leaf Rust", "Leaf Spot"]

def get_deduplicated_manifest():
    """Identifies all image files and excludes the 17 duplicate files identified in Step 3A."""
    duplicates_to_exclude = set()
    if DUPLICATE_JSON.exists():
        with open(DUPLICATE_JSON, 'r', encoding='utf-8') as f:
            dup_info = json.load(f)
            for pair in dup_info.get("duplicate_pairs", []):
                # Exclude the second file of each duplicate pair
                rel_file = pair["files"][1].replace("/", os.sep).replace("\\", os.sep)
                duplicates_to_exclude.add(rel_file)

    manifest = []
    for cls_folder, label_idx in CLASS_MAPPING.items():
        folder_path = DATASET_DIR / cls_folder
        if not folder_path.exists():
            continue
        for fname in sorted(os.listdir(folder_path)):
            if fname.lower().endswith(('.jpg', '.jpeg')):
                rel_path = f"Mulberry Data{os.sep}{cls_folder}{os.sep}{fname}"
                if rel_path in duplicates_to_exclude:
                    continue
                full_path = str(folder_path / fname)
                manifest.append((full_path, label_idx, cls_folder, fname))
                
    return manifest

def extract_single_image(item):
    full_path, label_idx, cls_folder, fname = item
    try:
        with Image.open(full_path) as img:
            rgb_img = np.array(img.convert('RGB'))
        feat = extract_features_from_image(rgb_img)
        return feat, label_idx, True, fname
    except Exception as e:
        print(f"Error processing {fname}: {e}")
        return np.zeros(len(FEATURE_NAMES), dtype=np.float32), label_idx, False, fname

def main():
    print("=" * 65)
    print("SILKMITRA AI — SVM Disease Detection Training Pipeline")
    print("=" * 65)
    
    manifest = get_deduplicated_manifest()
    print(f"Total unique images in deduplicated manifest: {len(manifest)}")
    class_counts = {name: 0 for name in CLASS_NAMES}
    for _, lbl, _, _ in manifest:
        class_counts[CLASS_NAMES[lbl]] += 1
    print("Class distribution:")
    for name, cnt in class_counts.items():
        print(f"  - {name}: {cnt} images ({cnt/len(manifest)*100:.1f}%)")

    # Check for feature cache
    if CACHE_FEATURES_NPZ.exists():
        print(f"\nLoading cached feature vectors from {CACHE_FEATURES_NPZ.name}...")
        data = np.load(CACHE_FEATURES_NPZ)
        X = data['X']
        y = data['y']
        print(f"Loaded feature matrix: shape {X.shape}, labels {y.shape}")
    else:
        print("\nExtracting 48-D agronomic features from images...")
        start_time = time.time()
        X_list = []
        y_list = []
        
        # Sequential / Threaded extraction
        for i, item in enumerate(manifest):
            feat, lbl, success, fname = extract_single_image(item)
            if success:
                X_list.append(feat)
                y_list.append(lbl)
            if (i + 1) % 150 == 0 or (i + 1) == len(manifest):
                elapsed = time.time() - start_time
                print(f"  Processed {i + 1}/{len(manifest)} images ({elapsed:.1f}s)...")
                
        X = np.array(X_list, dtype=np.float32)
        y = np.array(y_list, dtype=np.int64)
        np.savez_compressed(CACHE_FEATURES_NPZ, X=X, y=y)
        print(f"Extracted and cached {len(X)} feature vectors to {CACHE_FEATURES_NPZ.name}")

    # 80/20 Stratified Train/Test Split
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.20, random_state=42, stratify=y
    )
    print(f"\nPartitioning:")
    print(f"  Train set: {len(X_train)} samples")
    print(f"  Held-out Test set: {len(X_test)} samples")
    
    # Grid Search with 5-Fold Stratified Cross-Validation on Train set
    print("\nRunning Stratified 5-Fold Grid Search on training data...")
    param_grid = {
        'svm__C': [0.1, 1.0, 10.0, 50.0],
        'svm__gamma': ['scale', 0.01, 0.005],
        'svm__kernel': ['rbf']
    }
    
    base_pipe = Pipeline([
        ('scaler', StandardScaler()),
        ('svm', SVC(probability=True, class_weight='balanced', random_state=42))
    ])
    
    cv = StratifiedKFold(n_splits=5, shuffle=True, random_state=42)
    grid = GridSearchCV(base_pipe, param_grid, cv=cv, scoring='f1_macro', n_jobs=-1, verbose=1)
    grid.fit(X_train, y_train)
    
    print("\nGrid Search Complete!")
    print(f"Best Hyperparameters: {grid.best_params_}")
    print(f"Best 5-Fold CV Macro F1: {grid.best_score_:.4f}")
    
    best_model = grid.best_estimator_
    
    # Evaluate on Held-out Test Set
    print("\n" + "=" * 50)
    print("EVALUATION ON HELD-OUT TEST SET (N=215)")
    print("=" * 50)
    
    y_pred = best_model.predict(X_test)
    y_proba = best_model.predict_proba(X_test)
    
    acc = float(accuracy_score(y_test, y_pred))
    p_macro = float(precision_score(y_test, y_pred, average='macro'))
    p_weighted = float(precision_score(y_test, y_pred, average='weighted'))
    r_macro = float(recall_score(y_test, y_pred, average='macro'))
    r_weighted = float(recall_score(y_test, y_pred, average='weighted'))
    f1_m = float(f1_score(y_test, y_pred, average='macro'))
    f1_w = float(f1_score(y_test, y_pred, average='weighted'))
    
    cm = confusion_matrix(y_test, y_pred).tolist()
    report_dict = classification_report(y_test, y_pred, target_names=CLASS_NAMES, output_dict=True)
    
    print(f"Held-out Accuracy:          {acc * 100:.2f}%")
    print(f"Macro Precision:            {p_macro * 100:.2f}%")
    print(f"Macro Recall:               {r_macro * 100:.2f}%")
    print(f"Macro F1-Score:             {f1_m * 100:.2f}%")
    print(f"Weighted F1-Score:          {f1_w * 100:.2f}%")
    print("\nConfusion Matrix (Rows=True, Cols=Pred):")
    print(f"               Pred Healthy  Pred Rust  Pred Spot")
    for idx, row in enumerate(cm):
        print(f"True {CLASS_NAMES[idx]:<8}   {row[0]:>12} {row[1]:>10} {row[2]:>10}")
        
    print("\nClass-Wise Classification Report:")
    for cname in CLASS_NAMES:
        c_stats = report_dict[cname]
        print(f"  {cname:<10}: Precision={c_stats['precision']*100:.1f}%, Recall={c_stats['recall']*100:.1f}%, F1={c_stats['f1-score']*100:.1f}%, Support={c_stats['support']}")

    # Export Model Artifacts
    print(f"\nSaving model pipeline to {MODEL_SAVE_PATH}...")
    joblib.dump(best_model, MODEL_SAVE_PATH)
    
    metadata = {
        "model_name": "Multi-Class Support Vector Machine (RBF Kernel)",
        "model_type": "Pipeline[StandardScaler, SVC]",
        "training_date": time.strftime("%Y-%m-%d %H:%M:%S"),
        "dataset_source": "Kaggle nahiduzzaman13/mulberry-leaf-dataset (BSDB Rajshahi, Bangladesh)",
        "total_unique_samples": len(manifest),
        "deduplicated_samples_excluded": 17,
        "classes": CLASS_NAMES,
        "class_mapping": CLASS_MAPPING,
        "features_count": len(FEATURE_NAMES),
        "feature_names": FEATURE_NAMES,
        "best_hyperparameters": grid.best_params_,
        "cv_5fold_macro_f1": round(float(grid.best_score_), 4),
        "test_metrics": {
            "test_sample_count": len(X_test),
            "accuracy": round(acc, 4),
            "macro_precision": round(p_macro, 4),
            "weighted_precision": round(p_weighted, 4),
            "macro_recall": round(r_macro, 4),
            "weighted_recall": round(r_weighted, 4),
            "macro_f1": round(f1_m, 4),
            "weighted_f1": round(f1_w, 4),
            "confusion_matrix": cm,
            "classification_report": report_dict
        },
        "pathological_reference": "Central Sericultural Research & Training Institute (CSRTI), Mysore benchmarks",
        "advisories": {
            "Healthy": {
                "status": "Healthy Mulberry Foliage",
                "safe_for_silkworms": True,
                "action": "Safe for feeding to silkworms across all instars (chawki and late age). Maintain regular irrigation and weed management."
            },
            "Leaf Rust": {
                "status": "Leaf Rust (Cerotelium fici)",
                "safe_for_silkworms": False,
                "action": "Do NOT feed rusted leaves to 1st-4th instar silkworms (causes digestive distress and poor silk shell ratio). Spray 0.2% Carbendazim (Bavistin) or 0.2% Mancozeb. Observe 10-14 days safe withholding period before feeding."
            },
            "Leaf Spot": {
                "status": "Cercospora Leaf Spot (Cercospora moricola)",
                "safe_for_silkworms": False,
                "action": "Remove heavily spotted lower leaves. Spray 0.1% Carbendazim (Bavistin) solution on both upper and lower leaf surfaces. Observe 10 days safe withholding period before feeding to larvae."
            }
        }
    }
    
    with open(META_SAVE_PATH, 'w', encoding='utf-8') as f:
        json.dump(metadata, f, indent=2)
    print(f"Saved metadata to {META_SAVE_PATH}")
    print("\nTraining and evaluation pipeline completed successfully!")

if __name__ == "__main__":
    main()
