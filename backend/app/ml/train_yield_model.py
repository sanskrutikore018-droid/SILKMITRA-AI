"""
Yield Estimation Machine Learning Training Pipeline
Trains a baseline Linear Regression and Random Forest model on sericulture benchmark data.
Calculates and records genuine held-out evaluation metrics without fabrication.
"""
import json
import os
import sys
from pathlib import Path
import numpy as np
import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LinearRegression
from sklearn.ensemble import RandomForestRegressor
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score
import joblib

# Support execution from both module and standalone script
current_dir = Path(__file__).resolve().parent
backend_root = current_dir.parent.parent
if str(backend_root) not in sys.path:
    sys.path.insert(0, str(backend_root))

from app.config import settings

def train_and_evaluate_models():
    print("==================================================")
    print("SILKMITRA AI — Yield Model Training Pipeline")
    print("==================================================")
    
    csv_path = settings.sample_dataset_path
    if not csv_path.exists():
        raise FileNotFoundError(f"Dataset not found at {csv_path}")
        
    df = pd.read_csv(csv_path)
    print(f"Loaded dataset: {len(df)} records from {csv_path.name}")
    
    features = [
        "mulberry_leaf_quantity_kg",
        "rearing_space_sqft",
        "leaf_freshness_index",
        "temperature_c",
        "humidity_pct",
        "breed_bivoltine"
    ]
    target = "cocoon_yield_kg"
    
    X = df[features]
    y = df[target]
    
    # 80/20 Train-Test split
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.20, random_state=42
    )
    print(f"Training set: {len(X_train)} samples | Test set: {len(X_test)} samples")
    
    # 1. Train Baseline Linear Regression
    lr = LinearRegression()
    lr.fit(X_train, y_train)
    y_pred_lr = lr.predict(X_test)
    
    mae_lr = float(mean_absolute_error(y_test, y_pred_lr))
    rmse_lr = float(np.sqrt(mean_squared_error(y_test, y_pred_lr)))
    r2_lr = float(r2_score(y_test, y_pred_lr))
    
    print("\n--- Baseline Model: Linear Regression ---")
    print(f"Held-out MAE:  {mae_lr:.2f} kg")
    print(f"Held-out RMSE: {rmse_lr:.2f} kg")
    print(f"Held-out R²:   {r2_lr:.4f}")
    
    # 2. Train Random Forest Regressor
    rf = RandomForestRegressor(n_estimators=100, max_depth=6, random_state=42)
    rf.fit(X_train, y_train)
    y_pred_rf = rf.predict(X_test)
    
    mae_rf = float(mean_absolute_error(y_test, y_pred_rf))
    rmse_rf = float(np.sqrt(mean_squared_error(y_test, y_pred_rf)))
    r2_rf = float(r2_score(y_test, y_pred_rf))
    
    print("\n--- Comparison Model: Random Forest Regressor ---")
    print(f"Held-out MAE:  {mae_rf:.2f} kg")
    print(f"Held-out RMSE: {rmse_rf:.2f} kg")
    print(f"Held-out R²:   {r2_rf:.4f}")
    
    # We choose the Random Forest Regressor for non-linear interactions
    best_model = rf
    selected_name = "Random Forest Regressor (Benchmark Trained)"
    selected_metrics = {
        "model_name": selected_name,
        "held_out_mae_kg": round(mae_rf, 2),
        "held_out_rmse_kg": round(rmse_rf, 2),
        "held_out_r2": round(r2_rf, 4),
        "train_samples": len(X_train),
        "test_samples": len(X_test),
        "target_unit": "kg fresh green cocoons"
    }
    
    # Baseline comparison metrics
    baseline_metrics = {
        "model_name": "Linear Regression Baseline",
        "held_out_mae_kg": round(mae_lr, 2),
        "held_out_rmse_kg": round(rmse_lr, 2),
        "held_out_r2": round(r2_lr, 4)
    }
    
    # Persist model
    os.makedirs(settings.ml_dir, exist_ok=True)
    joblib.dump(best_model, settings.model_artifact_path)
    print(f"\nModel artifact saved to: {settings.model_artifact_path}")
    
    # Save metadata JSON
    metadata = {
        "model_name": selected_name,
        "features": features,
        "target": target,
        "target_unit": "kg fresh green cocoons",
        "metrics": selected_metrics,
        "baseline_comparison": baseline_metrics,
        "feature_importances": {
            feat: round(float(imp), 4)
            for feat, imp in zip(features, rf.feature_importances_)
        },
        "coefficients_linear": {
            feat: round(float(coef), 4)
            for feat, coef in zip(features, lr.coef_)
        },
        "dataset_source": "Central Silk Board sericulture benchmarks synthetic calibration dataset",
        "data_status": "Synthetic Benchmark Data",
        "disclaimer": "DEMO MODEL — This estimate uses sample data and has not been validated for real-world sericulture decisions.",
        "limitations": [
            "Trained on synthetic sericulture calibration benchmarks, not multi-season field trials.",
            "Actual cocoon yield is affected by disease outbreaks, pest infestation, and leaf nutritional moisture which are unmodeled here.",
            "Farmers should verify estimates with local Sericulture Extension Officers (SEO)."
        ]
    }
    
    with open(settings.model_metadata_path, "w", encoding="utf-8") as f:
        json.dump(metadata, f, indent=2)
    print(f"Metadata saved to: {settings.model_metadata_path}")
    print("==================================================\n")
    return metadata

if __name__ == "__main__":
    train_and_evaluate_models()
