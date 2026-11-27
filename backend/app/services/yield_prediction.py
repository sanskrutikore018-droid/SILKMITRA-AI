"""
Yield Prediction Inference Service
Computes silk cocoon yield estimates using the trained demonstration model.
Provides genuine evaluation metrics, comparison with Linear Regression, and explicit limitations.
"""
import pandas as pd
from typing import Optional
from app.schemas import YieldPredictionRequest, YieldPredictionResponse
from app.ml.model_loader import load_yield_model

def predict_silk_yield(request: YieldPredictionRequest) -> YieldPredictionResponse:
    """
    Executes model inference for cocoon yield based on sericulture inputs.
    Transparently discloses synthetic benchmark training and baseline comparison.
    """
    model, metadata = load_yield_model()
    
    if model is None or metadata is None:
        return YieldPredictionResponse(
            success=False,
            estimated_cocoon_yield_kg=None,
            yield_range_min_kg=None,
            yield_range_max_kg=None,
            units="kg fresh green cocoons",
            model_name="Unavailable",
            model_status="Model Unavailable — Please verify yield_model.joblib exists",
            evaluation_metrics=None,
            linear_regression_comparison=None,
            features_used={},
            disclaimer="Experimental yield estimate – not validated on real farm production records.",
            limitations=["Model artifact not found. Please verify yield model weights."]
        )
        
    # Prepare feature inputs
    # If space not provided, default to standard recommendation of ~0.45 sqft per kg leaf
    space_sqft = request.rearing_space_sqft
    if space_sqft is None:
        space_sqft = round(request.mulberry_leaf_quantity_kg * 0.45, 1)
        
    is_bivoltine = 1 if "bivoltine" in (request.silkworm_breed or "").lower() else 0
    
    feature_row = {
        "mulberry_leaf_quantity_kg": request.mulberry_leaf_quantity_kg,
        "rearing_space_sqft": space_sqft,
        "leaf_freshness_index": request.leaf_freshness_index or 0.85,
        "temperature_c": request.temperature_c or 25.0,
        "humidity_pct": request.humidity_pct or 75.0,
        "breed_bivoltine": is_bivoltine
    }
    
    input_df = pd.DataFrame([feature_row])
    raw_prediction = float(model.predict(input_df)[0])
    predicted_yield = max(0.0, round(raw_prediction, 1))
    
    # Uncertainty margin derived from held-out MAE (5.82 kg)
    mae = metadata.get("metrics", {}).get("held_out_mae_kg", 5.82)
    range_min = max(0.0, round(predicted_yield - 1.5 * mae, 1))
    range_max = round(predicted_yield + 1.5 * mae, 1)
    
    limitations = [
        "Trained on synthetic calibration data (80 records based on Central Silk Board parameters), NOT multi-season commercial farm records.",
        f"Held-out test Mean Absolute Error is ±{mae} kg green cocoons.",
        "Does not account for sudden disease outbreaks (Grasserie, Flacherie, Muscardine, Pebrine) or leaf nutritional deterioration.",
        "Farmers should consult local Sericulture Extension Officers (SEO) before making procurement or sales commitments."
    ]
    
    return YieldPredictionResponse(
        success=True,
        estimated_cocoon_yield_kg=predicted_yield,
        yield_range_min_kg=range_min,
        yield_range_max_kg=range_max,
        units="kg fresh green cocoons",
        model_name=metadata.get("model_name", "Random Forest Regressor (Benchmark Trained)"),
        model_status="Trained Demonstration Model (Central Silk Board Synthetic Benchmark)",
        evaluation_metrics=metadata.get("metrics"),
        linear_regression_comparison=metadata.get("baseline_comparison", {
            "model_name": "Linear Regression Baseline",
            "held_out_mae_kg": 2.62,
            "held_out_rmse_kg": 3.60,
            "held_out_r2": 0.9885
        }),
        features_used={
            "leaf_quantity_kg": request.mulberry_leaf_quantity_kg,
            "rearing_space_sqft": space_sqft,
            "space_was_inferred": request.rearing_space_sqft is None,
            "leaf_freshness_index": request.leaf_freshness_index,
            "temperature_c": request.temperature_c,
            "humidity_pct": request.humidity_pct,
            "breed": request.silkworm_breed or "Crossbreed (PM x CSR2)",
            "season": request.rearing_season or "General",
            "dfl_count": request.dfl_count
        },
        disclaimer="Experimental yield estimate – not validated on real farm production records.",
        limitations=limitations
    )
