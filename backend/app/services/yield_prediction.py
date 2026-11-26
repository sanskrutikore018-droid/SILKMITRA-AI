"""
Yield Prediction Inference Service
Computes silk cocoon yield estimates using the trained demonstration model.
Provides genuine evaluation metrics and explicit limitations.
"""
import pandas as pd
from typing import Optional
from app.schemas import YieldPredictionRequest, YieldPredictionResponse
from app.ml.model_loader import load_yield_model

def predict_silk_yield(request: YieldPredictionRequest) -> YieldPredictionResponse:
    """
    Executes model inference for cocoon yield based on sericulture inputs.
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
            model_status="Model Unavailable — Please run train_yield_model.py to initialize",
            evaluation_metrics=None,
            features_used={},
            disclaimer="DEMO MODEL — Model artifact is currently unavailable.",
            limitations=["Model artifact not found. Please initialize model training."]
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
    
    # Uncertainty margin derived from held-out MAE
    mae = metadata.get("metrics", {}).get("held_out_mae_kg", 5.0)
    range_min = max(0.0, round(predicted_yield - 1.5 * mae, 1))
    range_max = round(predicted_yield + 1.5 * mae, 1)
    
    return YieldPredictionResponse(
        success=True,
        estimated_cocoon_yield_kg=predicted_yield,
        yield_range_min_kg=range_min,
        yield_range_max_kg=range_max,
        units="kg fresh green cocoons",
        model_name=metadata.get("model_name", "Random Forest Regressor"),
        model_status="Trained Demonstration Model (Central Silk Board Benchmark)",
        evaluation_metrics=metadata.get("metrics"),
        features_used={
            "leaf_quantity_kg": request.mulberry_leaf_quantity_kg,
            "rearing_space_sqft": space_sqft,
            "space_was_inferred": request.rearing_space_sqft is None,
            "leaf_freshness_index": request.leaf_freshness_index,
            "temperature_c": request.temperature_c,
            "humidity_pct": request.humidity_pct,
            "breed": request.silkworm_breed or "Crossbreed (PM x CSR2)"
        },
        disclaimer=metadata.get("disclaimer", "DEMO MODEL — This estimate uses sample data and has not been validated for real-world sericulture decisions."),
        limitations=metadata.get("limitations", [])
    )
