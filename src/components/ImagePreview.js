'use client';
import { useRef } from 'react';
import { validateLeafImageFile } from './ImageUpload';

export default function ImagePreview({ file, previewUrl, onRemove, onReplace, t }) {
  const replaceInputRef = useRef(null);

  const formatFileSize = (bytes) => {
    if (!bytes) return '';
    if (bytes < 1024 * 1024) {
      return `${(bytes / 1024).toFixed(1)} KB`;
    }
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      const selected = e.target.files[0];
      const err = validateLeafImageFile(selected, t);
      if (err) {
        // Trigger parent validation error banner cleanly instead of uploading invalid file
        onReplace(null, err);
      } else {
        onReplace(selected, null);
      }
    }
    e.target.value = '';
  };

  return (
    <div
      style={{
        background: 'rgba(10, 28, 18, 0.65)',
        border: '1.5px solid rgba(164, 212, 154, 0.3)',
        borderRadius: 'var(--radius-md)',
        padding: '20px',
        boxShadow: '0 12px 30px rgba(0, 0, 0, 0.35)',
        backdropFilter: 'blur(16px)',
        position: 'relative'
      }}
    >
      <input
        type="file"
        ref={replaceInputRef}
        onChange={handleFileChange}
        accept="image/jpeg,image/png,image/webp"
        style={{ display: 'none' }}
      />

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '20px',
          flexWrap: 'wrap'
        }}
      >
        {/* Leaf Image Preview with Glowing Scanning Beam Effect */}
        <div
          style={{
            position: 'relative',
            width: '120px',
            height: '120px',
            borderRadius: 'var(--radius-sm)',
            overflow: 'hidden',
            backgroundColor: '#07170E',
            border: '1.5px solid rgba(164, 212, 154, 0.4)',
            boxShadow: '0 6px 18px rgba(0,0,0,0.4)',
            flexShrink: 0
          }}
        >
          {previewUrl && (
            <img
              src={previewUrl}
              alt={t?.leafSection?.previewAlt || "Uploaded mulberry leaf preview"}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover'
              }}
            />
          )}

          {/* Visual Scanner Beam Overlay */}
          <div className="scanner-beam" />

          {/* Corner Grid Crosshairs */}
          <div
            style={{
              position: 'absolute',
              top: '4px',
              left: '4px',
              width: '8px',
              height: '8px',
              borderTop: '2px solid #8BC34A',
              borderLeft: '2px solid #8BC34A',
              pointerEvents: 'none'
            }}
          />
          <div
            style={{
              position: 'absolute',
              bottom: '4px',
              right: '4px',
              width: '8px',
              height: '8px',
              borderBottom: '2px solid #8BC34A',
              borderRight: '2px solid #8BC34A',
              pointerEvents: 'none'
            }}
          />
        </div>

        {/* Metadata Details */}
        <div style={{ flex: 1, minWidth: '180px' }}>
          <div style={{ fontSize: '0.76rem', color: '#8BC34A', fontWeight: 700, letterSpacing: '0.05em', textTransform: 'uppercase' }}>
            {t.leafSection?.selectedImage || t.workspace?.selectedImage || "Selected Photo:"}
          </div>
          <div
            style={{
              fontSize: '1.05rem',
              fontWeight: 700,
              color: '#FAF8F0',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              maxWidth: '260px',
              marginTop: '2px'
            }}
          >
            {file?.name || 'mulberry_leaf.jpg'}
          </div>
          <div style={{ fontSize: '0.82rem', color: '#D4EDDA', marginTop: '4px' }}>
            {formatFileSize(file?.size)} • {file?.type?.split('/')[1]?.toUpperCase() || 'IMAGE'}
          </div>

          <div
            style={{
              fontSize: '0.74rem',
              color: '#A4D49A',
              marginTop: '6px',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            <span
              style={{
                width: '6px',
                height: '6px',
                borderRadius: '50%',
                backgroundColor: '#8BC34A',
                boxShadow: '0 0 6px #8BC34A'
              }}
            />
            <span>{t.leafSection?.scannerActive || "Visual Scanner Active"}</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div style={{ display: 'flex', gap: '10px' }}>
          <button
            type="button"
            className="btn btn-outline"
            style={{
              padding: '8px 16px',
              fontSize: '0.84rem',
              color: '#D4EDDA',
              borderColor: 'rgba(164, 212, 154, 0.4)',
              background: 'rgba(255, 255, 255, 0.05)'
            }}
            onClick={() => replaceInputRef.current?.click()}
          >
            {t.leafSection?.changeImage || t.workspace?.changeImage || "Change"}
          </button>
          <button
            type="button"
            className="btn"
            style={{
              padding: '8px 16px',
              fontSize: '0.84rem',
              backgroundColor: 'rgba(217, 83, 79, 0.2)',
              color: '#FFBABA',
              border: '1px solid rgba(217, 83, 79, 0.4)',
              borderRadius: 'var(--radius-md)'
            }}
            onClick={onRemove}
          >
            {t.leafSection?.removeImage || t.workspace?.removeImage || "Remove"}
          </button>
        </div>
      </div>
    </div>
  );
}
