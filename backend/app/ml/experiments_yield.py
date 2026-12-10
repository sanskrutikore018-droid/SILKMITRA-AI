"""
Phase 4: Cocoon Yield Regression Model Comparison on Benchmark Data.

Compares Linear Regression, Ridge, Lasso, Random Forest variants, ExtraTrees,
Gradient Boosting, and SVR using identical 80/20 train/test splits and 5-fold CV
on backend/app/data/sample_yield_data.csv, while explicitly marking the dataset as
synthetic benchmark only (never real-world validated).
"""

import json
from pathlib import Path
from typing import Dict

import numpy as np
import pandas as pd
from sklearn.ensemble import ExtraTreesRegressor, GradientBoostingRegressor, RandomForestRegressor
from sklearn.linear_model import Lasso, LinearRegression, Ridge
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score
from sklearn.model_selection import KFold, train_test_split
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.svm import SVR

from yield_data_validator import validate_yield_csv

BASE_DIR = Path(__file__).resolve().parents[3]
DATA_CSV = BASE_DIR / "backend" / "app" / "data" / "sample_yield_data.csv"
OUT_JSON = Path(__file__).resolve().parent / "yield_experiment_results.json"

FEATURE_COLS = [
    "mulberry_leaf_quantity_kg",
    "rearing_space_sqft",
    "leaf_freshness_index",
    "temperature_c",
    "humidity_pct",
    "breed_bivoltine",
]
TARGET_COL = "cocoon_yield_kg"


def run_yield_experiments() -> Dict:
    validation = validate_yield_csv(DATA_CSV)
    df = pd.read_csv(DATA_CSV)

    X = df[FEATURE_COLS].values
    y = df[TARGET_COL].values
    breed = df["breed_bivoltine"].values

    X_train, X_test, y_train, y_test, b_train, b_test = train_test_split(
        X, y, breed, test_size=0.20, random_state=42
    )

    models = {
        "LinearRegression_OLS": Pipeline([("scaler", StandardScaler()), ("reg", LinearRegression())]),
        "Ridge_alpha1": Pipeline([("scaler", StandardScaler()), ("reg", Ridge(alpha=1.0))]),
        "Lasso_alpha01": Pipeline([("scaler", StandardScaler()), ("reg", Lasso(alpha=0.1, max_iter=5000))]),
        "RandomForest_d6_n100": RandomForestRegressor(n_estimators=100, max_depth=6, random_state=42),
        "RandomForest_d10_n200": RandomForestRegressor(n_estimators=200, max_depth=10, random_state=42),
        "ExtraTrees_n200": ExtraTreesRegressor(n_estimators=200, random_state=42),
        "GradientBoosting_n100": GradientBoostingRegressor(n_estimators=100, learning_rate=0.05, max_depth=3, random_state=42),
        "SVR_Linear_C10": Pipeline([("scaler", StandardScaler()), ("reg", SVR(kernel="linear", C=10.0))]),
        "SVR_RBF_C50": Pipeline([("scaler", StandardScaler()), ("reg", SVR(kernel="rbf", C=50.0))]),
    }

    kf = KFold(n_splits=5, shuffle=True, random_state=42)
    results = {}

    for name, builder_or_model in models.items():
        # Fresh 5-fold CV on full 80 rows using clone
        from sklearn.base import clone
        cv_maes, cv_rmses, cv_r2s = [], [], []
        for tr, va in kf.split(X, y):
            m_cv = clone(builder_or_model)
            m_cv.fit(X[tr], y[tr])
            p_va = m_cv.predict(X[va])
            cv_maes.append(mean_absolute_error(y[va], p_va))
            cv_rmses.append(np.sqrt(mean_squared_error(y[va], p_va)))
            cv_r2s.append(r2_score(y[va], p_va))

        m = clone(builder_or_model)
        m.fit(X_train, y_train)
        pred_train = m.predict(X_train)
        pred_test = m.predict(X_test)
        residuals = y_test - pred_test

        # Error breakdown by breed on test set
        breed_err = {}
        for bv, bname in [(0, "Crossbreed"), (1, "Bivoltine")]:
            mask = b_test == bv
            if np.any(mask):
                breed_err[bname] = {
                    "count": int(np.sum(mask)),
                    "mae": round(float(mean_absolute_error(y_test[mask], pred_test[mask])), 4),
                    "rmse": round(float(np.sqrt(mean_squared_error(y_test[mask], pred_test[mask]))), 4),
                }

        results[name] = {
            "train_mae": round(float(mean_absolute_error(y_train, pred_train)), 4),
            "test_mae": round(float(mean_absolute_error(y_test, pred_test)), 4),
            "test_rmse": round(float(np.sqrt(mean_squared_error(y_test, pred_test))), 4),
            "test_r2": round(float(r2_score(y_test, pred_test)), 4),
            "cv5_mae_mean": round(float(np.mean(cv_maes)), 4),
            "cv5_rmse_mean": round(float(np.mean(cv_rmses)), 4),
            "cv5_r2_mean": round(float(np.mean(cv_r2s)), 4),
            "residual_summary": {
                "mean": round(float(np.mean(residuals)), 4),
                "std": round(float(np.std(residuals)), 4),
                "min": round(float(np.min(residuals)), 4),
                "max": round(float(np.max(residuals)), 4),
            },
            "error_by_breed": breed_err,
            "test_actual_vs_pred": [
                {"actual": round(float(a), 2), "predicted": round(float(p), 2), "breed": "Bivoltine" if int(bv) == 1 else "Crossbreed"}
                for a, p, bv in zip(y_test, pred_test, b_test)
            ],
        }

    # Check linear model coefficients to inspect synthetic generation structure
    ols = Pipeline([("scaler", StandardScaler()), ("reg", LinearRegression())])
    ols.fit(X_train, y_train)
    unscaled_ols = LinearRegression().fit(X_train, y_train)
    ols_coefficients = {
        FEATURE_COLS[i]: round(float(unscaled_ols.coef_[i]), 5)
        for i in range(len(FEATURE_COLS))
    }

    summary = {
        "data_provenance": "SYNTHETIC BENCHMARK ONLY (0 real farm records)",
        "production_recommendation": "RETAIN ARCHIVED/EXPERIMENTAL STATUS; do NOT deploy as real-world farm yield predictor until real farmer harvest data >= 30+ independent farms is collected.",
        "validation_audit": validation,
        "split_sizes": {"total": len(df), "train": len(X_train), "test": len(X_test)},
        "unscaled_ols_coefficients": ols_coefficients,
        "unscaled_ols_intercept": round(float(unscaled_ols.intercept_), 4),
        "model_comparison": results,
    }

    with open(OUT_JSON, "w", encoding="utf-8") as f:
        json.dump(summary, f, indent=2)

    print(json.dumps({
        k: {
            "test_mae": v["test_mae"],
            "test_rmse": v["test_rmse"],
            "test_r2": v["test_r2"],
            "cv5_mae": v["cv5_mae_mean"],
            "cv5_r2": v["cv5_r2_mean"],
        }
        for k, v in results.items()
    }, indent=2))
    return summary


if __name__ == "__main__":
    run_yield_experiments()
