"""
Compatibility Wrapper for Legacy Yield Prediction Import Path
Routes prediction calls to the centralized user-defined Silkworm Rearing Capacity engine
while preserving existing legacy model artifacts (yield_model.joblib) untouched on disk.
"""
from app.schemas import RearingCapacityRequest, RearingCapacityResponse
from app.services.rearing_capacity import predict_rearing_capacity


def predict_silk_yield(request: RearingCapacityRequest) -> RearingCapacityResponse:
    """
    Delegates to the centralized user-defined Silkworm Rearing Capacity engine.
    """
    return predict_rearing_capacity(request)
