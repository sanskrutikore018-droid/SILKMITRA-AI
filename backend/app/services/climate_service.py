"""
Climate Service for SILKMITRA AI
Integrates live weather using Open-Meteo API (free worldwide weather) and OpenWeatherMap (optional).
Evaluates real-time rearing climate suitability based on Central Silk Board sericulture benchmarks.
"""
from datetime import datetime, timezone
from typing import Optional, Tuple
import httpx
from app.config import settings
from app.schemas import ClimateData, ClimateResponse, RearingSuitability

# Well-known sericulture hubs coordinates dictionary (latitude, longitude, display_name)
SERICULTURE_LOCATIONS: dict[str, Tuple[float, float, str]] = {
    "ramanagara": (12.7209, 77.2799, "Ramanagara (Silk City, Karnataka)"),
    "mysuru": (12.2958, 76.6394, "Mysuru (Karnataka)"),
    "mandya": (12.5230, 76.8967, "Mandya (Karnataka)"),
    "chikkaballapura": (13.4325, 77.7275, "Chikkaballapura (Karnataka)"),
    "kolar": (13.1367, 78.1291, "Kolar (Karnataka)"),
    "bengaluru": (12.9716, 77.5946, "Bengaluru (Karnataka)"),
    "baramati": (18.1519, 74.5772, "Baramati (Maharashtra)"),
    "sangli": (16.8524, 74.5815, "Sangli (Maharashtra)"),
    "pune": (18.5204, 73.8567, "Pune (Maharashtra)"),
    "anantapur": (14.6819, 77.6006, "Anantapur (Andhra Pradesh)"),
    "chittoor": (13.2172, 79.1003, "Chittoor (Andhra Pradesh)"),
    "salem": (11.6643, 78.1460, "Salem (Tamil Nadu)"),
    "erode": (11.3410, 77.7172, "Erode (Tamil Nadu)"),
}

# WMO Weather interpretation codes
WMO_CODE_MAP = {
    0: "Clear sky",
    1: "Mainly clear",
    2: "Partly cloudy",
    3: "Overcast",
    45: "Fog",
    48: "Depositing rime fog",
    51: "Light drizzle",
    53: "Moderate drizzle",
    55: "Dense drizzle",
    61: "Slight rain",
    63: "Moderate rain",
    65: "Heavy rain",
    80: "Slight rain showers",
    81: "Moderate rain showers",
    82: "Violent rain showers",
    95: "Thunderstorm"
}

def evaluate_rearing_suitability(temperature: Optional[float], humidity: Optional[float]) -> RearingSuitability:
    """
    Evaluates temperature and humidity against silkworm rearing scientific standards.
    Standard optimal: 23-28°C, 70-85% RH.
    """
    advisory_notes: list[str] = []
    
    if temperature is None or humidity is None:
        return RearingSuitability(
            status="Unknown",
            temperature_evaluation="Temperature data missing",
            humidity_evaluation="Humidity data missing",
            advisory_notes=["Cannot evaluate climate suitability without temperature and humidity readings."]
        )
        
    # Temperature assessment
    if 23.0 <= temperature <= 28.0:
        temp_eval = f"{temperature}°C is within the optimal rearing range (23°C - 28°C)."
    elif 20.0 <= temperature < 23.0:
        temp_eval = f"{temperature}°C is slightly cool. Silkworm feeding activity may slow."
        advisory_notes.append("Maintain room temperature near 25°C using controlled ventilation or gentle charcoal heater/blower if temperature drops further.")
    elif temperature < 20.0:
        temp_eval = f"{temperature}°C is significantly below optimal threshold. Larval growth will be retarded."
        advisory_notes.append("Install room heaters or electric brooders to prevent prolonged rearing duration and poor cocooning.")
    elif 28.0 < temperature <= 31.0:
        temp_eval = f"{temperature}°C is elevated. Thermal stress may begin to affect late-age larvae."
        advisory_notes.append("Enhance cross-ventilation, hang moist gunny bags on windows, and avoid feeding during peak afternoon heat.")
    else:
        temp_eval = f"{temperature}°C exceeds critical threshold (31°C+). High risk of flacherie / grasserie diseases."
        advisory_notes.append("URGENT: Implement immediate cooling measures, water spraying on roof/sides, and ensure thin larval bed spacing.")

    # Humidity assessment
    rapid_drying_risk = False
    if 70.0 <= humidity <= 85.0:
        hum_eval = f"{humidity}% RH is ideal for silkworm rearing (preserves leaf moisture and supports healthy molting)."
    elif humidity < 60.0:
        rapid_drying_risk = True
        hum_eval = f"{humidity}% RH is critically dry (<60%). Freshly fed mulberry leaves will desiccate within 1-2 hours."
        advisory_notes.append("CRITICAL DESICCATION RISK: Outdoor air will rapidly wither bed leaves. Hang wet gunny bags along windows and sprinkle clean water across rearing house floors.")
    elif 60.0 <= humidity < 70.0:
        hum_eval = f"{humidity}% RH is marginally dry for chawki (young age) rearing, though acceptable for 5th instar."
        advisory_notes.append("Cover chawki rearing beds with paraffin paper to retain tender leaf moisture.")
    else:
        hum_eval = f"{humidity}% RH is excessively high (>85%). Damp beds encourage pathogenic fungal (muscardine) and bacterial proliferation."
        advisory_notes.append("Apply bed disinfectants (slaked lime powder / Vijetha) during molting and improve cross-ventilation.")

    # Overall Status
    if (23.0 <= temperature <= 28.0) and (70.0 <= humidity <= 85.0):
        status = "Optimal"
        advisory_notes.insert(0, "Current regional climate is highly favorable for silkworm rearing and cocoon formation.")
    elif (20.0 <= temperature <= 31.0) and (60.0 <= humidity <= 90.0):
        status = "Suboptimal"
    else:
        status = "Challenging"

    return RearingSuitability(
        status=status,
        temperature_evaluation=temp_eval,
        humidity_evaluation=hum_eval,
        advisory_notes=advisory_notes,
        optimal_temperature_range="23°C - 28°C (Ideal ~25°C)",
        optimal_humidity_range="70% - 85% (Chawki 80-85%, Late age 70-75%)",
        microclimate_disclaimer="Regional outdoor ambient conditions. Indoor rearing room microclimate (temperature, airflow, humidity) differs and requires active rearing house management.",
        chawki_recommendation="Chawki (1st & 2nd instar): Requires 26-28°C and 80-85% RH. Protect tender chopped leaves with paraffin paper.",
        late_age_recommendation="Late Age (4th & 5th instar): Requires 24-26°C and 70-75% RH. Ensure cross-ventilation to remove bed moisture and metabolic heat.",
        rapid_drying_risk=rapid_drying_risk
    )

async def fetch_open_meteo_weather(lat: float, lon: float, location_name: str) -> Optional[ClimateData]:
    """
    Fetches real-time weather observations from Open-Meteo free API.
    """
    url = "https://api.open-meteo.com/v1/forecast"
    params = {
        "latitude": lat,
        "longitude": lon,
        "current": "temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m,precipitation",
        "timezone": "auto"
    }
    
    async with httpx.AsyncClient(timeout=8.0) as client:
        response = await client.get(url, params=params)
        if response.status_code != 200:
            return None
        
        data = response.json()
        current = data.get("current", {})
        
        temp = current.get("temperature_2m")
        humidity = current.get("relative_humidity_2m")
        w_code = current.get("weather_code", 0)
        wind = current.get("wind_speed_10m")
        precip = current.get("precipitation")
        weather_cond = WMO_CODE_MAP.get(w_code, "Partly cloudy")
        
        suitability = evaluate_rearing_suitability(temp, humidity)
        
        return ClimateData(
            location_name=location_name,
            latitude=round(lat, 4),
            longitude=round(lon, 4),
            temperature_c=float(temp) if temp is not None else None,
            relative_humidity_pct=float(humidity) if humidity is not None else None,
            weather_condition=weather_cond,
            wind_speed_kmh=float(wind) if wind is not None else None,
            precipitation_mm=float(precip) if precip is not None else 0.0,
            source="Open-Meteo Meteorological Service",
            retrieval_time=datetime.now(timezone.utc).strftime("%Y-%m-%d %H:%M UTC"),
            is_sample_data=False,
            rearing_suitability=suitability
        )

async def get_climate_data(
    location: Optional[str] = None,
    lat: Optional[float] = None,
    lon: Optional[float] = None
) -> ClimateResponse:
    """
    Retrieves climate data based on either coordinates or location name.
    Strictly reports real source or honest fallback when offline.
    """
    resolved_lat: Optional[float] = None
    resolved_lon: Optional[float] = None
    display_location = location or "Selected Farm"
    
    # 1. Geolocation coordinates take precedence
    if lat is not None and lon is not None:
        resolved_lat = float(lat)
        resolved_lon = float(lon)
        display_location = f"Coordinates ({resolved_lat:.2f}, {resolved_lon:.2f})"
    elif location:
        # Check lookup dictionary
        loc_key = location.lower().strip()
        if loc_key in SERICULTURE_LOCATIONS:
            resolved_lat, resolved_lon, display_location = SERICULTURE_LOCATIONS[loc_key]
        else:
            # Default to Ramanagara sericulture capital if unrecognized name
            resolved_lat, resolved_lon = 12.7209, 77.2799
            display_location = f"{location.title()} (Estimated Sericulture Region)"
    else:
        # Default fallback coordinates (Ramanagara, Karnataka - India's major Silk City)
        resolved_lat, resolved_lon, display_location = SERICULTURE_LOCATIONS["ramanagara"]
        
    try:
        live_data = await fetch_open_meteo_weather(resolved_lat, resolved_lon, display_location)
        if live_data:
            return ClimateResponse(
                success=True,
                data=live_data,
                message="Live meteorological data successfully retrieved.",
                provider_status="Connected to live weather provider"
            )
    except Exception as e:
        # Network timeout or DNS failure
        pass

    # If live weather request failed or provider unreachable:
    # Explicitly report honest status rather than pretending simulated data is live.
    return ClimateResponse(
        success=False,
        data=None,
        message="Live climate data is unavailable. Configure a weather provider or check internet connection.",
        provider_status="Offline / Provider Unreachable"
    )
