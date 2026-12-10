'use client';
import { useState, useRef } from 'react';

export function validateLeafImageFile(file, t) {
  const MAX_SIZE = 5 * 1024 * 1024;
  const ALLOWED = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];

  if (!file || !ALLOWED.includes((file.type || '').toLowerCase())) {
    return t?.leafSection?.validationUnsupported || t?.workspace?.validationUnsupported || "Unsupported file format. Please upload a clear JPEG, PNG, or WebP photo of your mulberry leaf.";
  }

  if (file.size > MAX_SIZE) {
    return t?.leafSection?.validationSizeExceeded
      ? `${t.leafSection.validationSizeExceeded} (${(file.size / (1024 * 1024)).toFixed(1)} MB)`
      : `Image exceeds the 5 MB limit (${(file.size / (1024 * 1024)).toFixed(1)} MB). Please select a compressed photo.`;
  }

  return null;
}

export default function ImageUpload({ onImageSelected, error, t }) {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef(null);
  const cameraInputRef = useRef(null);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      handleFile(e.target.files[0]);
    }
    // Reset value so selecting the same filename after Remove still triggers onChange
    e.target.value = '';
  };

  const handleFile = (file) => {
    const err = validateLeafImageFile(file, t);
    if (err) {
      onImageSelected(null, err);
      return;
    }
    onImageSelected(file, null);
  };

  return (
    <div style={{ width: '100%' }}>
      {/* Hidden standard file inputs: one for gallery, one for mobile rear camera */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept="image/jpeg,image/png,image/webp"
        style={{ display: 'none' }}
      />
      <input
        type="file"
        ref={cameraInputRef}
        onChange={handleFileChange}
        accept="image/*"
        capture="environment"
        style={{ display: 'none' }}
      />

      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        style={{
          border: `2px dashed ${
            isDragging
              ? '#8BC34A'
              : error
              ? 'var(--color-red)'
              : 'rgba(164, 212, 154, 0.4)'
          }`,
          backgroundColor: isDragging ? 'rgba(47, 118, 81, 0.15)' : 'rgba(10, 28, 18, 0.4)',
          borderRadius: 'var(--radius-md)',
          padding: '36px 20px',
          textAlign: 'center',
          transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
          boxShadow: isDragging ? '0 0 25px rgba(139, 195, 74, 0.3)' : 'inset 0 2px 10px rgba(0,0,0,0.2)',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        {/* Botanical Upload Emblem */}
        <div
          style={{
            width: '64px',
            height: '64px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, rgba(47, 118, 81, 0.8) 0%, rgba(23, 77, 53, 0.8) 100%)',
            border: '1.5px solid rgba(164, 212, 154, 0.4)',
            color: '#FAF8F0',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 16px auto',
            boxShadow: '0 8px 20px rgba(0, 0, 0, 0.3)'
          }}
        >
          <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" fill="rgba(117, 169, 107, 0.35)" />
            <path d="M12 11v6m0-6l-3 3m3-3l3 3" />
          </svg>
        </div>

        <h4
          style={{
            fontSize: '1.15rem',
            marginBottom: '8px',
            color: '#FAF8F0',
            fontWeight: 700
          }}
        >
          {t?.workspace?.dragDropText || t?.leafSection?.dragDropText || "Drag & drop your leaf image here, or"}
        </h4>

        {/* Farmer Accessible Dual Action Buttons */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', justifyContent: 'center', margin: '14px 0' }}>
          <button
            type="button"
            className="btn"
            style={{
              padding: '12px 22px',
              fontSize: '0.95rem',
              fontWeight: 600,
              minHeight: '48px',
              background: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
              color: '#FFFFFF',
              border: '1px solid rgba(110, 231, 183, 0.6)',
              borderRadius: 'var(--radius-full)',
              boxShadow: '0 4px 14px rgba(5, 150, 105, 0.4)',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              transition: 'all 0.2s ease'
            }}
            onClick={() => cameraInputRef.current?.click()}
          >
            {t?.workspace?.cameraButton || t?.leafSection?.cameraButton || "📸 Take Photo with Camera"}
          </button>

          <button
            type="button"
            className="btn"
            style={{
              padding: '12px 22px',
              fontSize: '0.95rem',
              fontWeight: 600,
              minHeight: '48px',
              background: 'linear-gradient(135deg, #2F7651 0%, #174D35 100%)',
              color: '#FAF8F0',
              border: '1px solid rgba(164, 212, 154, 0.5)',
              borderRadius: 'var(--radius-full)',
              boxShadow: '0 4px 14px rgba(0,0,0,0.3)',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              transition: 'all 0.2s ease'
            }}
            onClick={() => fileInputRef.current?.click()}
          >
            {t?.workspace?.browseButton || t?.leafSection?.browseButton || "Browse Device Files"}
          </button>
        </div>

        {/* Farmer Daylight / Positioning Guideline Tip */}
        <div
          style={{
            margin: '12px auto 6px auto',
            maxWidth: '520px',
            backgroundColor: 'rgba(245, 158, 11, 0.1)',
            border: '1px solid rgba(245, 158, 11, 0.3)',
            borderRadius: 'var(--radius-sm)',
            padding: '8px 12px',
            color: '#FCD34D',
            fontSize: '0.82rem',
            lineHeight: 1.4
          }}
        >
          {t?.workspace?.photoTip || t?.leafSection?.photoTip || "Tip: Place 1 clear leaf on a flat surface in daylight and keep camera steady."}
        </div>

        <p style={{ fontSize: '0.80rem', color: '#A4D49A', marginTop: '6px' }}>
          {t?.workspace?.supportsText || t?.leafSection?.supportsText || "Supports JPEG, PNG, WebP (Max 5 MB)"}
        </p>
      </div>

      {error && (
        <div
          style={{
            marginTop: '14px',
            padding: '12px 16px',
            backgroundColor: 'rgba(217, 83, 79, 0.15)',
            border: '1px solid rgba(217, 83, 79, 0.4)',
            borderRadius: 'var(--radius-sm)',
            color: '#FFBABA',
            fontSize: '0.86rem',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            backdropFilter: 'blur(8px)'
          }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
          <span>{error}</span>
        </div>
      )}
    </div>
  );
}
