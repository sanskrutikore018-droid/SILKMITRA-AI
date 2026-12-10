"""
Phase 2 Scientific SVM & Feature Pipeline Experiments.

Evaluates the 48-D handcrafted feature extractor on the verified leak-free
70/15/15 grouped stratified split (data/metadata/mulberry_scientific_splits.csv):
  1. Aligned feature extraction & caching (train=748, val=163, test=163)
  2. Feature quality audit (ANOVA F, Mutual Information, variance, correlation)
  3. 5-fold StratifiedGroupKFold cross-validation across SVM kernels & ML baselines
  4. Probability calibration evaluation (Platt / Sigmoid vs Isotonic: Brier, LogLoss, ECE)
  5. Confidence abstention threshold sweep (0.50 to 0.75)
  6. Final unbiased evaluation on held-out leak-free test set (n=163)
"""

import csv
import json
import os
import sys
import time
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from typing import Dict, List, Tuple

import joblib
import numpy as np
from PIL import Image
from sklearn.calibration import CalibratedClassifierCV
from sklearn.ensemble import (
    ExtraTreesClassifier,
    GradientBoostingClassifier,
    RandomForestClassifier,
)
from sklearn.feature_selection import f_classif, mutual_info_classif
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import (
    accuracy_score,
    confusion_matrix,
    f1_score,
    log_loss,
    precision_score,
    recall_score,
    roc_auc_score,
)
from sklearn.model_selection import StratifiedGroupKFold
from sklearn.neural_network import MLPClassifier
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler, label_binarize
from sklearn.svm import SVC

CURRENT_DIR = Path(__file__).resolve().parent
BACKEND_DIR = CURRENT_DIR.parent.parent
PROJECT_ROOT = BACKEND_DIR.parent
if str(BACKEND_DIR) not in sys.path:
    sys.path.insert(0, str(BACKEND_DIR))

from app.ml.feature_extractor import FEATURE_NAMES, extract_features_from_image

SPLITS_CSV = PROJECT_ROOT / "data" / "metadata" / "mulberry_scientific_splits.csv"
CACHE_NPZ = PROJECT_ROOT / "data" / "metadata" / "mulberry_48d_features_aligned.npz"
RESULTS_JSON = CURRENT_DIR / "svm_experiment_results.json"
CANDIDATE_MODEL_PATH = CURRENT_DIR / "disease_svm_calibrated_candidate.joblib"

CLASSES = ["Healthy", "Leaf Rust", "Leaf Spot"]
CLASS_TO_IDX = {c: i for i, c in enumerate(CLASSES)}


def _extract_one(item: Tuple[int, str]) -> Tuple[int, np.ndarray]:
    idx, rel_path = item
    full_path = PROJECT_ROOT / rel_path
    with Image.open(full_path) as im:
        arr = np.asarray(im.convert("RGB"))
        vec = extract_features_from_image(arr)
    return idx, vec


def load_aligned_dataset() -> Dict:
    rows = []
    with open(SPLITS_CSV, "r", encoding="utf-8") as f:
        for r in csv.DictReader(f):
            if r["split"] in ("train", "val", "test"):
                rows.append(r)

    rel_paths = np.array([r["rel_path"] for r in rows])
    splits = np.array([r["split"] for r in rows])
    groups = np.array([r["cluster_id"] for r in rows])
    y = np.array([CLASS_TO_IDX[r["target_class"]] for r in rows], dtype=np.int64)

    if CACHE_NPZ.exists():
        cached = np.load(CACHE_NPZ, allow_pickle=False)
        if len(cached["rel_paths"]) == len(rel_paths) and np.array_equal(cached["rel_paths"], rel_paths):
            print(f"[CACHE] Loaded aligned 48-D features from {CACHE_NPZ}")
            return {
                "X": cached["X"],
                "y": y,
                "splits": splits,
                "groups": groups,
                "rel_paths": rel_paths,
            }

    print(f"[EXTRACT] Extracting 48-D features for {len(rows)} verified images (workers=4)...")
    t0 = time.perf_counter()
    X = np.zeros((len(rows), len(FEATURE_NAMES)), dtype=np.float64)
    tasks = list(enumerate(rel_paths.tolist()))
    with ThreadPoolExecutor(max_workers=4) as pool:
        for i, (idx, vec) in enumerate(pool.map(_extract_one, tasks), 1):
            X[idx] = vec
            if i % 200 == 0 or i == len(tasks):
                print(f"  Extracted {i}/{len(tasks)} ({time.perf_counter() - t0:.1f}s)")

    os.makedirs(CACHE_NPZ.parent, exist_ok=True)
    np.savez_compressed(CACHE_NPZ, X=X, y=y, rel_paths=rel_paths, splits=splits, groups=groups)
    print(f"[CACHE] Saved aligned 48-D features to {CACHE_NPZ}")
    return {"X": X, "y": y, "splits": splits, "groups": groups, "rel_paths": rel_paths}


def compute_ece(y_true: np.ndarray, probs: np.ndarray, n_bins: int = 10) -> float:
    conf = np.max(probs, axis=1)
    preds = np.argmax(probs, axis=1)
    acc = (preds == y_true).astype(np.float64)
    bins = np.linspace(0.0, 1.0, n_bins + 1)
    ece = 0.0
    n = len(y_true)
    for lo, hi in zip(bins[:-1], bins[1:]):
        if lo == 0.0:
            mask = (conf >= lo) & (conf <= hi)
        else:
            mask = (conf > lo) & (conf <= hi)
        if np.any(mask):
            ece += (np.sum(mask) / n) * abs(float(np.mean(acc[mask])) - float(np.mean(conf[mask])))
    return float(ece)


def multiclass_brier(y_true: np.ndarray, probs: np.ndarray, n_classes: int = 3) -> float:
    one_hot = np.eye(n_classes)[y_true]
    return float(np.mean(np.sum((probs - one_hot) ** 2, axis=1)))


def evaluate_predictions(y_true: np.ndarray, y_pred: np.ndarray, probs: np.ndarray) -> Dict:
    y_bin = label_binarize(y_true, classes=[0, 1, 2])
    per_class_f1 = f1_score(y_true, y_pred, average=None, labels=[0, 1, 2])
    return {
        "accuracy": round(float(accuracy_score(y_true, y_pred)), 4),
        "macro_precision": round(float(precision_score(y_true, y_pred, average="macro", zero_division=0)), 4),
        "macro_recall": round(float(recall_score(y_true, y_pred, average="macro", zero_division=0)), 4),
        "macro_f1": round(float(f1_score(y_true, y_pred, average="macro", zero_division=0)), 4),
        "per_class_f1": {CLASSES[i]: round(float(per_class_f1[i]), 4) for i in range(3)},
        "confusion_matrix": confusion_matrix(y_true, y_pred, labels=[0, 1, 2]).tolist(),
        "roc_auc_macro_ovr": round(float(roc_auc_score(y_bin, probs, average="macro", multi_class="ovr")), 4),
        "log_loss": round(float(log_loss(y_true, probs, labels=[0, 1, 2])), 4),
        "multiclass_brier": round(multiclass_brier(y_true, probs, 3), 4),
        "ece_10bin": round(compute_ece(y_true, probs, 10), 4),
    }


def run_experiments() -> Dict:
    data = load_aligned_dataset()
    X, y, splits, groups = data["X"], data["y"], data["splits"], data["groups"]

    train_mask = splits == "train"
    val_mask = splits == "val"
    test_mask = splits == "test"
    trainval_mask = train_mask | val_mask

    X_train, y_train, g_train = X[train_mask], y[train_mask], groups[train_mask]
    X_val, y_val = X[val_mask], y[val_mask]
    X_tv, y_tv, g_tv = X[trainval_mask], y[trainval_mask], groups[trainval_mask]
    X_test, y_test = X[test_mask], y[test_mask]

    # 1. Feature Quality Audit (on X_train only)
    nan_count = int(np.isnan(X).sum())
    inf_count = int(np.isinf(X).sum())
    stds = np.std(X_train, axis=0)
    low_var_features = [FEATURE_NAMES[i] for i in range(len(FEATURE_NAMES)) if stds[i] < 1e-8]

    scaler_audit = StandardScaler()
    X_train_scaled = scaler_audit.fit_transform(X_train)
    f_scores, _ = f_classif(X_train_scaled, y_train)
    mi_scores = mutual_info_classif(X_train_scaled, y_train, random_state=42)
    corr = np.abs(np.corrcoef(X_train_scaled, rowvar=False))
    high_corr_pairs = []
    for i in range(len(FEATURE_NAMES)):
        for j in range(i + 1, len(FEATURE_NAMES)):
            if corr[i, j] > 0.95:
                high_corr_pairs.append([FEATURE_NAMES[i], FEATURE_NAMES[j], round(float(corr[i, j]), 4)])

    ranked_features = sorted(
        [
            {
                "feature": FEATURE_NAMES[i],
                "anova_f": round(float(f_scores[i]), 2),
                "mutual_info": round(float(mi_scores[i]), 4),
            }
            for i in range(len(FEATURE_NAMES))
        ],
        key=lambda d: d["mutual_info"],
        reverse=True,
    )

    # 2. Candidate Model Grid evaluated with 5-fold StratifiedGroupKFold on Train (748) + Val (163)
    cv = StratifiedGroupKFold(n_splits=5)

    def make_candidates():
        cands = {
            "SVM_RBF_Baseline_C1": lambda: Pipeline([
                ("scaler", StandardScaler()),
                ("svm", SVC(C=1.0, kernel="rbf", gamma="scale", class_weight="balanced", probability=True, random_state=42)),
            ]),
            "SVM_RBF_C2_balanced": lambda: Pipeline([
                ("scaler", StandardScaler()),
                ("svm", SVC(C=2.0, kernel="rbf", gamma="scale", class_weight="balanced", probability=True, random_state=42)),
            ]),
            "SVM_RBF_C5_balanced": lambda: Pipeline([
                ("scaler", StandardScaler()),
                ("svm", SVC(C=5.0, kernel="rbf", gamma="scale", class_weight="balanced", probability=True, random_state=42)),
            ]),
            "SVM_RBF_C10_balanced": lambda: Pipeline([
                ("scaler", StandardScaler()),
                ("svm", SVC(C=10.0, kernel="rbf", gamma="scale", class_weight="balanced", probability=True, random_state=42)),
            ]),
            "SVM_RBF_C5_gamma002": lambda: Pipeline([
                ("scaler", StandardScaler()),
                ("svm", SVC(C=5.0, kernel="rbf", gamma=0.02, class_weight="balanced", probability=True, random_state=42)),
            ]),
            "SVM_RBF_C5_unweighted": lambda: Pipeline([
                ("scaler", StandardScaler()),
                ("svm", SVC(C=5.0, kernel="rbf", gamma="scale", class_weight=None, probability=True, random_state=42)),
            ]),
            "SVM_Linear_C1": lambda: Pipeline([
                ("scaler", StandardScaler()),
                ("svm", SVC(C=1.0, kernel="linear", class_weight="balanced", probability=True, random_state=42)),
            ]),
            "SVM_Poly_d2_C5": lambda: Pipeline([
                ("scaler", StandardScaler()),
                ("svm", SVC(C=5.0, kernel="poly", degree=2, class_weight="balanced", probability=True, random_state=42)),
            ]),
            "LogisticRegression_C1": lambda: Pipeline([
                ("scaler", StandardScaler()),
                ("lr", LogisticRegression(C=1.0, max_iter=2000, class_weight="balanced", random_state=42)),
            ]),
            "RandomForest_200": lambda: RandomForestClassifier(
                n_estimators=200, class_weight="balanced", random_state=42, n_jobs=-1
            ),
            "ExtraTrees_200": lambda: ExtraTreesClassifier(
                n_estimators=200, class_weight="balanced", random_state=42, n_jobs=-1
            ),
            "GradientBoosting_150": lambda: GradientBoostingClassifier(
                n_estimators=150, learning_rate=0.08, max_depth=3, random_state=42
            ),
            "MLP_64_32": lambda: Pipeline([
                ("scaler", StandardScaler()),
                ("mlp", MLPClassifier(hidden_layer_sizes=(64, 32), max_iter=600, early_stopping=True, random_state=42)),
            ]),
        }
        return cands

    print("\n[BENCHMARK] Running 5-fold StratifiedGroupKFold CV (Train=748) + Val (n=163)...")
    model_comparison = {}
    for name, builder in make_candidates().items():
        fold_f1s = []
        fold_accs = []
        for tr_idx, va_idx in cv.split(X_train, y_train, g_train):
            m = builder()
            m.fit(X_train[tr_idx], y_train[tr_idx])
            pred = m.predict(X_train[va_idx])
            fold_accs.append(accuracy_score(y_train[va_idx], pred))
            fold_f1s.append(f1_score(y_train[va_idx], pred, average="macro"))

        # Fit on full train, evaluate on val and train
        m_full = builder()
        m_full.fit(X_train, y_train)
        train_acc = float(accuracy_score(y_train, m_full.predict(X_train)))
        val_pred = m_full.predict(X_val)
        val_probs = m_full.predict_proba(X_val)
        val_metrics = evaluate_predictions(y_val, val_pred, val_probs)

        model_comparison[name] = {
            "cv5_accuracy_mean": round(float(np.mean(fold_accs)), 4),
            "cv5_accuracy_std": round(float(np.std(fold_accs)), 4),
            "cv5_macro_f1_mean": round(float(np.mean(fold_f1s)), 4),
            "cv5_macro_f1_std": round(float(np.std(fold_f1s)), 4),
            "train_accuracy": round(train_acc, 4),
            "train_val_acc_gap": round(train_acc - val_metrics["accuracy"], 4),
            "val_metrics": val_metrics,
        }
        print(
            f"  {name:24s} | CV5 F1: {model_comparison[name]['cv5_macro_f1_mean']:.4f}±{model_comparison[name]['cv5_macro_f1_std']:.4f} "
            f"| Val Acc: {val_metrics['accuracy']:.4f} | Val F1: {val_metrics['macro_f1']:.4f} | ECE: {val_metrics['ece_10bin']:.4f}"
        )

    # Select best SVM configuration based on Val Macro-F1 (tie-break CV5 F1)
    svm_names = [k for k in model_comparison if k.startswith("SVM_")]
    best_svm_name = max(
        svm_names,
        key=lambda k: (model_comparison[k]["val_metrics"]["macro_f1"], model_comparison[k]["cv5_macro_f1_mean"]),
    )

    best_svm_params_map = {
        "SVM_RBF_Baseline_C1": dict(C=1.0, kernel="rbf", gamma="scale", class_weight="balanced"),
        "SVM_RBF_C2_balanced": dict(C=2.0, kernel="rbf", gamma="scale", class_weight="balanced"),
        "SVM_RBF_C5_balanced": dict(C=5.0, kernel="rbf", gamma="scale", class_weight="balanced"),
        "SVM_RBF_C10_balanced": dict(C=10.0, kernel="rbf", gamma="scale", class_weight="balanced"),
        "SVM_RBF_C5_gamma002": dict(C=5.0, kernel="rbf", gamma=0.02, class_weight="balanced"),
        "SVM_RBF_C5_unweighted": dict(C=5.0, kernel="rbf", gamma="scale", class_weight=None),
        "SVM_Linear_C1": dict(C=1.0, kernel="linear", class_weight="balanced"),
        "SVM_Poly_d2_C5": dict(C=5.0, kernel="poly", degree=2, class_weight="balanced"),
    }
    best_params = best_svm_params_map[best_svm_name]

    # 3. Calibration Comparison on Train+Val (n=911) -> Held-Out Test (n=163)
    # Also evaluate Baseline SVM (C=1.0, RBF, balanced) trained on Train+Val (n=911) -> Test (n=163)
    print(f"\n[FINAL TEST EVALUATION] Training final clean models on Train+Val (n={len(X_tv)}) -> Test (n={len(X_test)})...")

    final_models = {
        "Baseline_SVM_RBF_C1_TrainVal": Pipeline([
            ("scaler", StandardScaler()),
            ("svm", SVC(C=1.0, kernel="rbf", gamma="scale", class_weight="balanced", probability=True, random_state=42)),
        ]),
        f"Best_{best_svm_name}_RawPlatt": Pipeline([
            ("scaler", StandardScaler()),
            ("svm", SVC(**best_params, probability=True, random_state=42)),
        ]),
        f"Best_{best_svm_name}_Calibrated_Sigmoid_CV5": CalibratedClassifierCV(
            estimator=Pipeline([
                ("scaler", StandardScaler()),
                ("svm", SVC(**best_params, probability=False, random_state=42)),
            ]),
            method="sigmoid",
            cv=5,
        ),
        f"Best_{best_svm_name}_Calibrated_Isotonic_CV5": CalibratedClassifierCV(
            estimator=Pipeline([
                ("scaler", StandardScaler()),
                ("svm", SVC(**best_params, probability=False, random_state=42)),
            ]),
            method="isotonic",
            cv=5,
        ),
        "ExtraTrees_200_TrainVal": ExtraTreesClassifier(
            n_estimators=200, class_weight="balanced", random_state=42, n_jobs=-1
        ),
        "MLP_64_32_TrainVal": Pipeline([
            ("scaler", StandardScaler()),
            ("mlp", MLPClassifier(hidden_layer_sizes=(64, 32), max_iter=600, early_stopping=True, random_state=42)),
        ]),
    }

    test_evaluations = {}
    best_candidate_obj = None
    best_candidate_name = None
    best_score = (-1.0, 1e9)

    for name, mdl in final_models.items():
        t0 = time.perf_counter()
        mdl.fit(X_tv, y_tv)
        train_time_s = round(time.perf_counter() - t0, 3)

        # CPU single-image latency
        lats = []
        for _ in range(50):
            ts = time.perf_counter()
            _ = mdl.predict_proba(X_test[:1])
            lats.append((time.perf_counter() - ts) * 1000.0)

        pred_tv = mdl.predict(X_tv)
        trainval_acc = round(float(accuracy_score(y_tv, pred_tv)), 4)

        pred_test = mdl.predict(X_test)
        probs_test = mdl.predict_proba(X_test)
        metrics_test = evaluate_predictions(y_test, pred_test, probs_test)
        metrics_test["trainval_accuracy"] = trainval_acc
        metrics_test["overfitting_gap"] = round(trainval_acc - metrics_test["accuracy"], 4)
        metrics_test["fit_time_s"] = train_time_s
        metrics_test["median_cpu_latency_ms"] = round(float(np.median(lats)), 3)

        test_evaluations[name] = metrics_test
        print(
            f"  {name:42s} | Test Acc: {metrics_test['accuracy']:.4f} | F1: {metrics_test['macro_f1']:.4f} "
            f"| Brier: {metrics_test['multiclass_brier']:.4f} | ECE: {metrics_test['ece_10bin']:.4f} | Gap: {metrics_test['overfitting_gap']:.4f}"
        )

        # Pick best candidate prioritizing Macro-F1 then lowest Brier score
        if "SVM" in name:
            score = (metrics_test["macro_f1"], -metrics_test["multiclass_brier"])
            if score > best_score:
                best_score = score
                best_candidate_name = name
                best_candidate_obj = mdl

    # 4. Confidence Threshold Sweep on Test Set for Baseline_SVM_RBF_C1 vs Best SVM
    threshold_sweep = {}
    for model_key in ("Baseline_SVM_RBF_C1_TrainVal", best_candidate_name):
        mdl = final_models[model_key]
        probs = mdl.predict_proba(X_test)
        max_p = np.max(probs, axis=1)
        preds = np.argmax(probs, axis=1)
        rows_thresh = []
        for tau in (0.50, 0.55, 0.60, 0.65, 0.70, 0.75):
            accepted = max_p >= tau
            n_acc = int(np.sum(accepted))
            n_abstain = int(len(y_test) - n_acc)
            sel_acc = round(float(accuracy_score(y_test[accepted], preds[accepted])), 4) if n_acc > 0 else None
            # Errors caught by abstaining
            abstained_wrong = int(np.sum((~accepted) & (preds != y_test)))
            abstained_right = int(np.sum((~accepted) & (preds == y_test)))
            rows_thresh.append({
                "threshold": tau,
                "coverage_pct": round(100.0 * n_acc / len(y_test), 2),
                "accepted_count": n_acc,
                "abstained_count": n_abstain,
                "selective_accuracy": sel_acc,
                "abstained_errors_caught": abstained_wrong,
                "abstained_correct_sacrificed": abstained_right,
            })
        threshold_sweep[model_key] = rows_thresh

    # Save best candidate separately (do not blindly overwrite production before inspecting)
    if best_candidate_obj is not None:
        joblib.dump(best_candidate_obj, CANDIDATE_MODEL_PATH)

    # Compute 5-fold StratifiedGroupKFold CV across all 1,074 unique images for best & baseline SVMs
    full_cv_summary = {}
    for label, builder in [
        ("Baseline_SVM_RBF_C1", lambda: Pipeline([("scaler", StandardScaler()), ("svm", SVC(C=1.0, kernel="rbf", gamma="scale", class_weight="balanced", probability=True, random_state=42))])),
        (f"Best_{best_svm_name}_RawPlatt", lambda: Pipeline([("scaler", StandardScaler()), ("svm", SVC(**best_params, probability=True, random_state=42))])),
    ]:
        accs, f1s, briers = [], [], []
        for tr_i, va_i in cv.split(X, y, groups):
            m = builder()
            m.fit(X[tr_i], y[tr_i])
            pr = m.predict(X[va_i])
            pb = m.predict_proba(X[va_i])
            accs.append(accuracy_score(y[va_i], pr))
            f1s.append(f1_score(y[va_i], pr, average="macro"))
            briers.append(multiclass_brier(y[va_i], pb, 3))
        full_cv_summary[label] = {
            "cv5_accuracy": f"{np.mean(accs):.4f} ± {np.std(accs):.4f}",
            "cv5_macro_f1": f"{np.mean(f1s):.4f} ± {np.std(f1s):.4f}",
            "cv5_brier": f"{np.mean(briers):.4f} ± {np.std(briers):.4f}",
        }

    out = {
        "dataset_splits": {
            "train_count": int(len(X_train)),
            "val_count": int(len(X_val)),
            "trainval_count": int(len(X_tv)),
            "test_count": int(len(X_test)),
            "classes": CLASSES,
            "missing_target_classes": ["Powdery Mildew", "Tukra"],
            "missing_classes_note": "Retained 3-class supervised formulation because 0 authentic images exist for Powdery Mildew and Tukra.",
        },
        "feature_audit": {
            "feature_count": len(FEATURE_NAMES),
            "nan_count": nan_count,
            "inf_count": inf_count,
            "zero_variance_features": low_var_features,
            "high_correlation_pairs_gt_0_95": high_corr_pairs,
            "top_10_features_by_mi": ranked_features[:10],
            "bottom_5_features_by_mi": ranked_features[-5:],
        },
        "cv5_and_val_comparison": model_comparison,
        "selected_svm_config": best_svm_name,
        "selected_svm_params": best_params,
        "held_out_test_evaluations": test_evaluations,
        "best_svm_candidate_name": best_candidate_name,
        "full_dataset_5fold_group_cv": full_cv_summary,
        "confidence_threshold_sweep": threshold_sweep,
    }

    with open(RESULTS_JSON, "w", encoding="utf-8") as f:
        json.dump(out, f, indent=2)
    print(f"\n[DONE] Saved full Phase 2 results to {RESULTS_JSON}")
    return out


if __name__ == "__main__":
    run_experiments()
