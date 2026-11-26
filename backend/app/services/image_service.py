"""
Image Validation and Decoding Service
Validates upload size, image format, headers, and safely decodes to RGB.
"""
import io
from PIL import Image, UnidentifiedImageError
from fastapi import UploadFile, HTTPException, status
from app.config import settings
from app.schemas import ImageValidationResult

def validate_and_load_image(file: UploadFile, contents: bytes) -> tuple[Image.Image, ImageValidationResult]:
    """
    Validates file size, MIME type, and decodes the image securely with Pillow.
    Returns (PIL.Image in RGB, ImageValidationResult).
    """
    file_size = len(contents)
    
    # 1. Size check
    if file_size > settings.max_upload_size_bytes:
        raise HTTPException(
            status_code=getattr(status, "HTTP_413_CONTENT_TOO_LARGE", 413),
            detail=f"File size ({file_size / (1024*1024):.2f} MB) exceeds maximum allowed limit of {settings.max_upload_size_bytes / (1024*1024):.1f} MB."
        )
    
    if file_size == 0:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="The uploaded file is empty (0 bytes)."
        )
    
    # 2. Safe decoding using Pillow
    try:
        # First verify stream
        stream = io.BytesIO(contents)
        raw_img = Image.open(stream)
        raw_img.verify()  # Verifies file integrity without decoding whole pixel array
        
        # Re-open for actual processing
        stream.seek(0)
        img = Image.open(stream)
        
        detected_format = (img.format or "").upper()
        if detected_format not in ["JPEG", "JPG", "PNG", "WEBP"]:
            raise HTTPException(
                status_code=status.HTTP_415_UNSUPPORTED_MEDIA_TYPE,
                detail=f"Unsupported image format: {detected_format}. Supported formats are JPEG, PNG, and WebP."
            )
            
        width, height = img.size
        if width < 30 or height < 30:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=f"Image dimensions ({width}x{height}) are too small for visual feature analysis. Minimum size is 30x30."
            )
            
        aspect_ratio = round(width / height, 2)
        
        # Ensure conversion to standard RGB (handles palette, RGBA, grayscale)
        if img.mode != "RGB":
            img = img.convert("RGB")
            
        validation_info = ImageValidationResult(
            is_valid=True,
            filename=file.filename or "uploaded_image",
            format=detected_format,
            width=width,
            height=height,
            aspect_ratio=aspect_ratio,
            file_size_bytes=file_size
        )
        
        return img, validation_info

    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Invalid or corrupted image file: {str(e)}"
        )
