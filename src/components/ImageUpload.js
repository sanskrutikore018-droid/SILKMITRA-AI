'use client';
import { useState, useRef } from 'react';

export default function ImageUpload({ onImageSelected, error, t }) {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef(null);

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
  };

  const handleFile = (file) => {
    // 5MB limit
    const MAX_SIZE = 5 * 1024 * 1024;
    const ALLOWED = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];

    if (!ALLOWED.includes(file.type.toLowerCase())) {
      const unsuppMsg = t.leafSection?.validationUnsupported || "Unsupported file format. Please upload a clear JPEG, PNG, or WebP photo of your mulberry leaf.";
      onImageSelected(null, unsuppMsg);
      return;
    }

    if (file.size > MAX_SIZE) {
      const sizeMsg = t.leafSection?.validationSizeExceeded
        ? `${t.leafSection.validationSizeExceeded} (${(file.size / (1024 * 1024)).toFixed(1)} MB)`
        : `Image exceeds the 5 MB limit (${(file.size / (1024 * 1024)).toFixed(1)} MB). Please select a compressed photo.`;
      onImageSelected(null, sizeMsg);
      return;
    }

    onImageSelected(file, null);
  };

  return (
    <div style={{ width: '100%' }}>
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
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
          padding: '48px 24px',
          textAlign: 'center',
          cursor: 'pointer',
          transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
          boxShadow: isDragging ? '0 0 25px rgba(139, 195, 74, 0.3)' : 'inset 0 2px 10px rgba(0,0,0,0.2)',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          accept="image/jpeg,image/png,image/webp"
          style={{ display: 'none' }}
        />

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
            margin: '0 auto 18px auto',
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
          {t.leafSection?.dragDropText || t.workspace?.dragDropText || "Drag & drop your leaf image here, or"}
        </h4>

        <button
          type="button"
          className="btn"
          style={{
            padding: '10px 24px',
            fontSize: '0.9rem',
            margin: '10px auto 14px auto',
            background: 'linear-gradient(135deg, #2F7651 0%, #174D35 100%)',
            color: '#FAF8F0',
            border: '1px solid rgba(164, 212, 154, 0.5)',
            borderRadius: 'var(--radius-full)',
            boxShadow: '0 4px 14px rgba(0,0,0,0.3)',
            transition: 'all 0.25s ease'
          }}
          onClick={(e) => {
            e.stopPropagation();
            fileInputRef.current?.click();
          }}
        >
          {t.leafSection?.browseButton || t.workspace?.browseButton || "Browse Device Files"}
        </button>

        <p style={{ fontSize: '0.82rem', color: '#A4D49A' }}>
          {t.leafSection?.supportsText || t.workspace?.supportsText || "Supports JPEG, PNG, WebP (Max 5 MB)"}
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
