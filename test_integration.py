import urllib.request
import json
import io
from PIL import Image

results = {}

# 1. Health Endpoint
try:
    with urllib.request.urlopen('http://127.0.0.1:8001/health', timeout=5) as r:
        data = json.loads(r.read())
        results['health'] = {
            'http_status': r.status,
            'application': data.get('application'),
            'version': data.get('version'),
            'services': data.get('services')
        }
except Exception as e:
    results['health'] = {'error': str(e)}

# 2. Climate District Endpoint
try:
    with urllib.request.urlopen('http://127.0.0.1:8001/api/v1/climate?location=Ramanagara', timeout=8) as r:
        data = json.loads(r.read())
        results['climate_district'] = {
            'http_status': r.status,
            'success': data.get('success'),
            'location': data['data']['location_name'],
            'temp_c': data['data']['temperature_c'],
            'humidity_pct': data['data']['relative_humidity_pct'],
            'weather_condition': data['data']['weather_condition'],
            'suitability_status': data['data']['rearing_suitability']['status']
        }
except Exception as e:
    results['climate_district'] = {'error': str(e)}

# 3. Climate GPS Coordinates Endpoint
try:
    with urllib.request.urlopen('http://127.0.0.1:8001/api/v1/climate?lat=12.7209&lon=77.2799', timeout=8) as r:
        data = json.loads(r.read())
        results['climate_gps'] = {
            'http_status': r.status,
            'success': data.get('success'),
            'location': data['data']['location_name'],
            'temp_c': data['data']['temperature_c'],
            'source': data['data']['source']
        }
except Exception as e:
    results['climate_gps'] = {'error': str(e)}

# 4. Cocoon Yield Prediction Endpoint
try:
    payload = json.dumps({
        'mulberry_leaf_quantity_kg': 1150,
        'rearing_space_sqft': 450,
        'temperature_c': 25.5,
        'humidity_pct': 75.0,
        'silkworm_breed': 'Crossbreed (PM x CSR2)'
    }).encode('utf-8')
    req = urllib.request.Request(
        'http://127.0.0.1:8001/api/v1/yield-prediction',
        data=payload,
        headers={'Content-Type': 'application/json'}
    )
    with urllib.request.urlopen(req, timeout=5) as r:
        data = json.loads(r.read())
        results['yield_prediction'] = {
            'http_status': r.status,
            'success': data.get('success'),
            'estimated_cocoon_yield_kg': data.get('estimated_cocoon_yield_kg'),
            'yield_range_min_kg': data.get('yield_range_min_kg'),
            'yield_range_max_kg': data.get('yield_range_max_kg'),
            'model_name': data.get('model_name'),
            'metrics': data.get('evaluation_metrics')
        }
except Exception as e:
    results['yield_prediction'] = {'error': str(e)}

# 5. Rearing Recommendations Endpoint
try:
    payload = json.dumps({
        'mulberry_leaf_quantity_kg': 1150,
        'rearing_space_sqft': 450,
        'temperature_c': 25.5,
        'humidity_pct': 75.0,
        'target_breed': 'Crossbreed (PM x CSR2)'
    }).encode('utf-8')
    req = urllib.request.Request(
        'http://127.0.0.1:8001/api/v1/recommendations',
        data=payload,
        headers={'Content-Type': 'application/json'}
    )
    with urllib.request.urlopen(req, timeout=5) as r:
        data = json.loads(r.read())
        results['rearing_recommendations'] = {
            'http_status': r.status,
            'success': data.get('success'),
            'recommended_dfls': data.get('recommended_capacity_dfls'),
            'estimated_larvae': data.get('estimated_larvae_count'),
            'suggested_action': data.get('suggested_action'),
            'bottleneck': data.get('primary_bottleneck'),
            'why_steps_count': len(data.get('why_this_recommendation', []))
        }
except Exception as e:
    results['rearing_recommendations'] = {'error': str(e)}

# 6. Leaf Image Upload Endpoint
try:
    # Synthetic leaf image: 200x200 green leaf texture
    img = Image.new('RGB', (200, 200), color=(34, 139, 34))
    buf = io.BytesIO()
    img.save(buf, format='JPEG')
    img_bytes = buf.getvalue()

    boundary = '----SilkmitraMultipartBoundary7MA4YW'
    body_parts = [
        f'--{boundary}'.encode('utf-8'),
        b'Content-Disposition: form-data; name="file"; filename="synthetic_leaf.jpg"',
        b'Content-Type: image/jpeg',
        b'',
        img_bytes,
        f'--{boundary}--'.encode('utf-8'),
        b''
    ]
    body = b'\r\n'.join(body_parts)

    req = urllib.request.Request(
        'http://127.0.0.1:8001/api/v1/leaf-analysis',
        data=body,
        headers={'Content-Type': f'multipart/form-data; boundary={boundary}'}
    )
    with urllib.request.urlopen(req, timeout=25) as r:
        data = json.loads(r.read())
        results['leaf_analysis'] = {
            'http_status': r.status,
            'success': data.get('success'),
            'format': data['validation']['format'],
            'resolution': f"{data['validation']['width']}x{data['validation']['height']}",
            'green_coverage_pct': data['vegetation_indices']['green_leaf_coverage_ratio'],
            'excess_green_index': data['vegetation_indices']['excess_green_index'],
            'dominant_colors_count': len(data.get('dominant_colors', [])),
            'observations_count': len(data.get('observations', [])),
            'disease_diagnosis': data.get('disease_diagnosis', {}).get('predicted_class') if data.get('disease_diagnosis') else None,
            'safe_for_silkworms': data.get('disease_diagnosis', {}).get('safe_for_silkworms') if data.get('disease_diagnosis') else None,
            'has_auxiliary_features': bool(data.get('auxiliary_features')),
            'lbp_uniformity': data.get('auxiliary_features', {}).get('lbp_texture', {}).get('uniformity'),
            'contour_solidity': data.get('auxiliary_features', {}).get('contour_morphology', {}).get('solidity'),
            'yolo_boxes_count': data.get('yolo_detection', {}).get('box_count')
        }
except Exception as e:
    results['leaf_analysis'] = {'error': str(e)}

# 7. Dedicated Disease Detection Endpoint (Real Leaf Rust Image)
try:
    import os
    rust_img_path = os.path.join(
        os.path.dirname(os.path.abspath(__file__)),
        'SILKMITRA_DATA', '02_extracted_datasets', 'kaggle_mulberry', 'Mulberry Data', 'Leaf Rust', 'IMG_1228.JPG'
    )
    if os.path.exists(rust_img_path):
        with open(rust_img_path, 'rb') as f:
            rust_bytes = f.read()

        # If test image exceeds 5MB limit, resize to standard mobile resolution
        if len(rust_bytes) > 5 * 1024 * 1024:
            pil_img = Image.open(io.BytesIO(rust_bytes))
            pil_img.thumbnail((1600, 1600))
            out_buf = io.BytesIO()
            pil_img.save(out_buf, format="JPEG", quality=85)
            rust_bytes = out_buf.getvalue()

        boundary = '----SilkmitraMultipartBoundaryRust77'
        body_parts = [
            f'--{boundary}'.encode('utf-8'),
            b'Content-Disposition: form-data; name="file"; filename="rust_test.jpg"',
            b'Content-Type: image/jpeg',
            b'',
            rust_bytes,
            f'--{boundary}--'.encode('utf-8'),
            b''
        ]
        body = b'\r\n'.join(body_parts)

        req = urllib.request.Request(
            'http://127.0.0.1:8001/api/v1/disease-detection',
            data=body,
            headers={'Content-Type': f'multipart/form-data; boundary={boundary}'}
        )
        with urllib.request.urlopen(req, timeout=25) as r:
            data = json.loads(r.read())
            diag = data.get('disease_diagnosis') or {}
            results['disease_detection'] = {
                'http_status': r.status,
                'predicted_class': diag.get('predicted_class'),
                'confidence': f"{diag.get('confidence_score', 0)*100:.1f}%",
                'safe_for_silkworms': diag.get('safe_for_silkworms'),
                'pathogen': diag.get('pathogen'),
                'model_accuracy': diag.get('model_accuracy')
            }
    else:
        results['disease_detection'] = {'status': 'skipped (sample image not found)'}
except Exception as e:
    results['disease_detection'] = {'error': str(e)}

# 8. Frontend Pages
pages = [
    ('', 'Homepage'),
    ('about', 'Our Story / About'),
    ('leaf-analysis', 'Leaf Analysis'),
    ('climate-analysis', 'Climate Analysis'),
    ('yield-prediction', 'Yield Prediction'),
    ('recommendations', 'Rearing Recommendations'),
    ('how-it-works', 'How It Works')
]
frontend_checks = {}
for path, label in pages:
    url = f'http://localhost:3000/{path}'
    try:
        with urllib.request.urlopen(url, timeout=5) as r:
            frontend_checks[label] = {
                'url': url,
                'http_status': r.status,
                'content_type': r.headers.get('Content-Type')
            }
    except Exception as e:
        frontend_checks[label] = {'url': url, 'error': str(e)}
results['frontend_pages'] = frontend_checks

print(json.dumps(results, indent=2))
