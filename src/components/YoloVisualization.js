'use client';
import { useState } from 'react';

/**
 * SILKMITRA AI — Two-Stage Vision & YOLO Bounding-Box Visualizer
 *
 * Implements coordinate-normalized SVG overlays directly over uploaded photographs.
 * Fully localized across English, Hindi, Kannada, and Marathi via t.leafSection.
 */
export default function YoloVisualization({
  imageSrc,
  yoloDetection,
  diseaseDiagnosis,
  auxiliaryFeatures,
  t,
  translateBackend
}) {
  const [selectedBoxIndex, setSelectedBoxIndex] = useState(null);
  const [showAuxDetails, setShowAuxDetails] = useState(false);

  const ls = t?.leafSection || {};
  const boxes = yoloDetection?.detected_boxes || [];
  const candidateRegions = yoloDetection?.candidate_regions || [];
  const boxCount = yoloDetection?.box_count || boxes.length;
  const isHealthy = diseaseDiagnosis?.is_healthy ?? true;

  return (
    <div
      style={{
        marginTop: '24px',
        marginBottom: '24px',
        borderRadius: 'var(--radius-md, 12px)',
        background: 'linear-gradient(135deg, rgba(10, 32, 22, 0.85) 0%, rgba(5, 18, 12, 0.95) 100%)',
        border: '1.5px solid rgba(164, 212, 154, 0.35)',
        boxShadow: '0 12px 32px rgba(0, 0, 0, 0.45)',
        overflow: 'hidden'
      }}
    >
      {/* Top Banner: Two-Stage Computer Vision Architecture */}
      <div
        style={{
          padding: '16px 22px',
          background: 'rgba(23, 77, 53, 0.55)',
          borderBottom: '1px solid rgba(164, 212, 154, 0.25)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '12px'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '28px',
              height: '28px',
              borderRadius: '8px',
              backgroundColor: '#8BC34A',
              color: '#071B12',
              fontWeight: 800,
              fontSize: '0.85rem'
            }}
          >
            2S
          </span>
          <div>
            <h4 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#FAF8F0', margin: 0 }}>
              {ls.twoStageTitle || "Two-Stage Vision Architecture"}
            </h4>
            <div style={{ fontSize: '0.74rem', color: '#A4D49A' }}>
              {ls.twoStageSubtitle || "Stage 1 (YOLO Spatial Localization) ➔ Stage 2 (SVM 48-D Clinical Pathology)"}
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' }}>
          <span
            style={{
              fontSize: '0.72rem',
              fontWeight: 700,
              padding: '4px 10px',
              borderRadius: '999px',
              background: 'rgba(255, 193, 7, 0.15)',
              color: '#FFE29A',
              border: '1px solid rgba(255, 193, 7, 0.4)'
            }}
          >
            {ls.roiExperimentalBadge || "Candidate Foliar Lesions (ROI) • Experimental Computer Vision Localization"}
          </span>
          <span
            style={{
              fontSize: '0.72rem',
              fontWeight: 700,
              padding: '4px 10px',
              borderRadius: '999px',
              background: boxCount > 0 ? 'rgba(255, 152, 0, 0.2)' : 'rgba(139, 195, 74, 0.2)',
              color: boxCount > 0 ? '#FFB74D' : '#C8E6C9',
              border: `1px solid ${boxCount > 0 ? 'rgba(255, 152, 0, 0.5)' : 'rgba(139, 195, 74, 0.5)'}`
            }}
          >
            {boxCount > 0 ? `${boxCount} ${boxCount > 1 ? (ls.regionsLabel || 'Regions') : (ls.regionLabel || 'Region')}` : (ls.noFocalLesions || 'No Focal Lesions')}
          </span>
          <span
            style={{
              fontSize: '0.72rem',
              fontWeight: 700,
              padding: '4px 10px',
              borderRadius: '999px',
              background: isHealthy ? 'rgba(76, 175, 80, 0.2)' : 'rgba(244, 67, 54, 0.2)',
              color: isHealthy ? '#81C784' : '#EF9A9A',
              border: `1px solid ${isHealthy ? '#4CAF50' : '#E57373'}`
            }}
          >
            SVM: {diseaseDiagnosis ? (translateBackend ? translateBackend(diseaseDiagnosis.predicted_class) : diseaseDiagnosis.predicted_class) : (ls.pending || 'Pending')}
          </span>
        </div>
      </div>

      <div style={{ padding: '22px' }}>
        {/* Main Side-by-Side: Image Overlay View & Detection Telemetry */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 290px), 1fr))',
            gap: '24px',
            alignItems: 'start'
          }}
        >
          {/* Left: Responsive Annotated Image with Normalized SVG Bounding Boxes */}
          <div>
            <div
              style={{
                fontSize: '0.8rem',
                fontWeight: 700,
                color: '#FAF8F0',
                marginBottom: '8px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}
            >
              <span>{ls.annotatedFoliar || "Annotated Foliar Image (Spatial ROI Overlay)"}</span>
              <span style={{ fontSize: '0.72rem', color: '#A4D49A' }}>
                {ls.boxNormalizedTip || "Boxes scaled via coordinate normalization"}
              </span>
            </div>

            <div
              style={{
                position: 'relative',
                width: '100%',
                borderRadius: '8px',
                overflow: 'hidden',
                backgroundColor: '#05140B',
                border: '1.5px solid rgba(164, 212, 154, 0.3)',
                boxShadow: '0 8px 24px rgba(0, 0, 0, 0.5)'
              }}
            >
              {/* Underneath: The actual uploaded leaf photograph */}
              {imageSrc ? (
                <img
                  src={imageSrc}
                  alt={ls.yoloAlt || "Uploaded mulberry leaf with YOLO bounding box overlay"}
                  style={{
                    display: 'block',
                    width: '100%',
                    height: 'auto',
                    objectFit: 'contain',
                    maxHeight: '380px',
                    margin: '0 auto'
                  }}
                />
              ) : (
                <div
                  style={{
                    height: '240px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#A4D49A',
                    fontSize: '0.86rem'
                  }}
                >
                  {ls.previewUnavailable || "Image preview unavailable"}
                </div>
              )}

              {/* Overneath: Normalized SVG Coordinate Layer (viewBox 0 0 1000 1000) */}
              {imageSrc && (
                <svg
                  viewBox="0 0 1000 1000"
                  preserveAspectRatio="none"
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    pointerEvents: 'all'
                  }}
                >
                  {boxes.map((box, idx) => {
                    const norm = box.box_normalized || [];
                    if (norm.length !== 4) return null;

                    const [nx1, ny1, nx2, ny2] = norm;
                    const x = nx1 * 1000;
                    const y = ny1 * 1000;
                    const width = Math.max(12, (nx2 - nx1) * 1000);
                    const height = Math.max(12, (ny2 - ny1) * 1000);

                    const isSelected = selectedBoxIndex === idx;
                    const strokeColor = isSelected ? '#00E676' : '#FF9100';
                    const fillColor = isSelected ? 'rgba(0, 230, 118, 0.25)' : 'rgba(255, 145, 0, 0.18)';

                    return (
                      <g
                        key={idx}
                        onClick={() => setSelectedBoxIndex(isSelected ? null : idx)}
                        style={{ cursor: 'pointer' }}
                      >
                        {/* Bounding Box Rectangle */}
                        <rect
                          x={x}
                          y={y}
                          width={width}
                          height={height}
                          fill={fillColor}
                          stroke={strokeColor}
                          strokeWidth="3.5"
                          rx="4"
                          strokeDasharray={isSelected ? '6,3' : 'none'}
                        />

                        {/* Top-Left Class & Confidence Pill */}
                        <g transform={`translate(${x}, ${Math.max(22, y)})`}>
                          <rect
                            x="0"
                            y="-20"
                            width={Math.min(260, Math.max(130, width * 0.9))}
                            height="20"
                            fill="rgba(0, 0, 0, 0.85)"
                            stroke={strokeColor}
                            strokeWidth="1.2"
                            rx="3"
                          />
                          <text
                            x="6"
                            y="-6"
                            fill="#FFFFFF"
                            fontSize="11"
                            fontFamily="sans-serif"
                            fontWeight="bold"
                          >
                            #{idx + 1} {box.class_name?.slice(0, 14)} ({(box.confidence * 100).toFixed(0)}%)
                          </text>
                        </g>

                        {/* Corner Accents */}
                        <circle cx={x} cy={y} r="3" fill="#FFFFFF" />
                        <circle cx={x + width} cy={y} r="3" fill="#FFFFFF" />
                        <circle cx={x} cy={y + height} r="3" fill="#FFFFFF" />
                        <circle cx={x + width} cy={y + height} r="3" fill="#FFFFFF" />
                      </g>
                    );
                  })}
                </svg>
              )}
            </div>

            {/* Interaction Tip */}
            {boxes.length > 0 && (
              <div
                style={{
                  marginTop: '8px',
                  fontSize: '0.74rem',
                  color: '#A4D49A',
                  textAlign: 'center'
                }}
              >
                {ls.clickBoxTip || "Tip: Click on any orange bounding box above to inspect its regional classification."}
              </div>
            )}
          </div>

          {/* Right: Stage 1 & Stage 2 Detailed Breakdown Cards */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {/* Stage 1 Card: YOLOv8 Spatial Localization */}
            <div
              style={{
                padding: '16px',
                borderRadius: '8px',
                background: 'rgba(0, 0, 0, 0.35)',
                border: '1px solid rgba(255, 152, 0, 0.35)',
                borderLeft: '4px solid #FF9800'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                <span style={{ fontSize: '0.76rem', fontWeight: 800, color: '#FFB74D', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  {ls.stage1Title || "Stage 1: Spatial Localization (YOLOv8)"}
                </span>
                <span style={{ fontSize: '0.7rem', color: '#FFE0B2', background: 'rgba(255, 152, 0, 0.15)', padding: '2px 8px', borderRadius: '4px' }}>
                  Ultralytics YOLOv8n (3.2M params)
                </span>
              </div>

              {boxCount > 0 ? (
                <div>
                  <div style={{ fontSize: '0.92rem', color: '#FAF8F0', marginBottom: '8px' }}>
                    {ls.identifiedPrefix || "Identified"} <strong>{boxCount} {boxCount > 1 ? (ls.regionsLabel || 'regions') : (ls.regionLabel || 'region')}</strong> {ls.identifiedSuffix || "on the foliage surface."}
                  </div>
                  <div style={{ fontSize: '0.78rem', color: '#D4EDDA', lineHeight: 1.5, marginBottom: '10px' }}>
                    {ls.dominantVisual || "Dominant visual feature:"} <strong>{translateBackend ? translateBackend(yoloDetection.dominant_lesion || 'Candidate Lesion') : (yoloDetection.dominant_lesion || 'Candidate Lesion')}</strong> {ls.peakConfidence || "with peak confidence of"} <strong>{((yoloDetection.highest_confidence || 0) * 100).toFixed(1)}%</strong>.
                  </div>

                  {/* List of Localized Boxes */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', maxHeight: '150px', overflowY: 'auto' }}>
                    {boxes.map((b, i) => {
                      const isSel = selectedBoxIndex === i;
                      const roi = candidateRegions[i];
                      return (
                        <div
                          key={i}
                          onClick={() => setSelectedBoxIndex(isSel ? null : i)}
                          style={{
                            padding: '6px 10px',
                            borderRadius: '5px',
                            background: isSel ? 'rgba(0, 230, 118, 0.2)' : 'rgba(255, 255, 255, 0.05)',
                            border: `1px solid ${isSel ? '#00E676' : 'rgba(255, 255, 255, 0.1)'}`,
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            cursor: 'pointer',
                            fontSize: '0.76rem',
                            color: '#FAF8F0'
                          }}
                        >
                          <div>
                            <strong style={{ color: isSel ? '#00E676' : '#FFB74D' }}>{ls.regionLabel || 'Region'} #{i + 1}:</strong> {translateBackend ? translateBackend(b.class_name) : b.class_name}
                            {roi && (
                              <span style={{ marginLeft: '8px', color: '#A4D49A', fontStyle: 'italic' }}>
                                (➔ SVM: {translateBackend ? translateBackend(roi.svm_classified_class) : roi.svm_classified_class})
                              </span>
                            )}
                          </div>
                          <div style={{ color: '#FFE0B2', fontFamily: 'monospace' }}>
                            {(b.confidence * 100).toFixed(1)}%
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <div style={{ padding: '8px 0', color: '#C8E6C9', fontSize: '0.84rem', lineHeight: 1.55 }}>
                  ✓ <strong>{ls.noFocalLesions || "No focal lesion clusters localized."}</strong> {ls.noFocalLesionsDesc || "The leaf surface is free of localized necrosis or pustule clusters above the detection threshold. The entire leaf blade was forwarded directly to Stage 2 for holistic 48-D spectrometry."}
                </div>
              )}

              <div style={{ marginTop: '10px', fontSize: '0.7rem', color: '#FFE082', borderTop: '1px solid rgba(255, 152, 0, 0.15)', paddingTop: '6px' }}>
                {ls.yoloNote || "Note: YOLO localizes spatial candidate boundaries only. Certified disease diagnosis is performed by the 48-D SVM pipeline below."}
              </div>
            </div>

            {/* Stage 2 Card: SVM 48-D Fine-Grained Agronomic Classifier */}
            <div
              style={{
                padding: '16px',
                borderRadius: '8px',
                background: 'rgba(0, 0, 0, 0.35)',
                border: isHealthy ? '1px solid rgba(76, 175, 80, 0.4)' : '1px solid rgba(244, 67, 54, 0.4)',
                borderLeft: `4px solid ${isHealthy ? '#4CAF50' : '#F44336'}`
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                <span style={{ fontSize: '0.76rem', fontWeight: 800, color: isHealthy ? '#A4D49A' : '#FFCDD2', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  {ls.stage2Title || "Stage 2: Clinical Classification (48-D SVM)"}
                </span>
                <span style={{ fontSize: '0.7rem', color: '#FAF8F0', background: 'rgba(255, 255, 255, 0.15)', padding: '2px 8px', borderRadius: '4px' }}>
                  {ls.benchmarkAccuracy || "97.21% Accuracy"}
                </span>
              </div>

              {diseaseDiagnosis ? (
                <div>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', marginBottom: '4px' }}>
                    <h5 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#FAF8F0', margin: 0 }}>
                      {translateBackend ? translateBackend(diseaseDiagnosis.predicted_class) : diseaseDiagnosis.predicted_class}
                    </h5>
                    <span style={{ fontSize: '0.8rem', color: '#A4D49A', fontWeight: 700 }}>
                      ({(diseaseDiagnosis.confidence_score * 100).toFixed(1)}% {ls.diagnosticConfidence || 'Confidence'})
                    </span>
                  </div>

                  <div style={{ fontSize: '0.78rem', color: '#D4EDDA', fontStyle: 'italic', marginBottom: '8px' }}>
                    {ls.causalPathogen || "Pathogen:"} <strong>{translateBackend ? translateBackend(diseaseDiagnosis.pathogen) : diseaseDiagnosis.pathogen}</strong>
                  </div>

                  <div
                    style={{
                      padding: '8px 12px',
                      borderRadius: '6px',
                      background: isHealthy ? 'rgba(46, 125, 50, 0.3)' : 'rgba(198, 40, 40, 0.3)',
                      border: `1px solid ${isHealthy ? 'rgba(76, 175, 80, 0.5)' : 'rgba(239, 83, 80, 0.5)'}`,
                      fontSize: '0.8rem',
                      color: isHealthy ? '#E8F5E9' : '#FFEBEE',
                      lineHeight: 1.5
                    }}
                  >
                    <strong>{ls.silkwormSafety || "Silkworm Feeding Verdict"}: </strong>
                    {diseaseDiagnosis.safe_for_silkworms
                      ? (ls.safeToFeed || 'Approved for silkworm feeding across all instars (chawki and late age).')
                      : (ls.unsafeToFeed || 'HAZARDOUS FOR SILKWORMS. Do NOT feed infected foliage to 1st–4th instar silkworms.')}
                  </div>
                </div>
              ) : (
                <div style={{ fontSize: '0.82rem', color: '#D4EDDA' }}>
                  {ls.awaitingSvm || "Awaiting SVM feature classification..."}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Toggle Button for Auxiliary Computer Vision Descriptors */}
        {auxiliaryFeatures && (
          <div style={{ marginTop: '20px', borderTop: '1px solid rgba(164, 212, 154, 0.2)', paddingTop: '16px' }}>
            <button
              type="button"
              onClick={() => setShowAuxDetails(!showAuxDetails)}
              style={{
                background: 'rgba(255, 255, 255, 0.06)',
                border: '1px solid rgba(164, 212, 154, 0.3)',
                color: '#D4EDDA',
                padding: '8px 16px',
                borderRadius: '6px',
                cursor: 'pointer',
                fontSize: '0.8rem',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                fontWeight: 600
              }}
            >
              <span>{showAuxDetails ? '▼' : '▶'} {ls.auxDescriptors || "Auxiliary Computer Vision Descriptors (LBP, Histograms, Morphology)"}</span>
            </button>

            {/* Collapsible Auxiliary Metrics Panel */}
            {showAuxDetails && (
              <div
                style={{
                  marginTop: '16px',
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))',
                  gap: '14px',
                  animation: 'fadeIn 0.3s ease-in'
                }}
              >
                {/* 1. LBP Micro-Texture */}
                {auxiliaryFeatures.lbp_texture && (
                  <div style={{ background: 'rgba(0,0,0,0.3)', padding: '12px 14px', borderRadius: '6px', border: '1px solid rgba(164, 212, 154, 0.15)' }}>
                    <div style={{ fontSize: '0.72rem', color: '#A4D49A', fontWeight: 800, textTransform: 'uppercase' }}>
                      {ls.lbpTextureTitle || "LBP Micro-Texture (P=8, R=1)"}
                    </div>
                    <div style={{ fontSize: '0.86rem', color: '#FAF8F0', marginTop: '4px', fontWeight: 700 }}>
                      {translateBackend ? translateBackend(auxiliaryFeatures.lbp_texture.interpretation) : auxiliaryFeatures.lbp_texture.interpretation}
                    </div>
                    <div style={{ fontSize: '0.72rem', color: '#D4EDDA', marginTop: '4px' }}>
                      {ls.uniformityLabel || "Uniformity:"} {auxiliaryFeatures.lbp_texture.uniformity} • {ls.roughnessLabel || "Roughness:"} {auxiliaryFeatures.lbp_texture.roughness_index}
                    </div>
                  </div>
                )}

                {/* 2. Color Histograms */}
                {auxiliaryFeatures.color_histograms && (
                  <div style={{ background: 'rgba(0,0,0,0.3)', padding: '12px 14px', borderRadius: '6px', border: '1px solid rgba(164, 212, 154, 0.15)' }}>
                    <div style={{ fontSize: '0.72rem', color: '#A4D49A', fontWeight: 800, textTransform: 'uppercase' }}>
                      {ls.colorHistTitle || "Multi-Channel Histograms"}
                    </div>
                    <div style={{ fontSize: '0.86rem', color: '#FAF8F0', marginTop: '4px', fontWeight: 700 }}>
                      {ls.peakHueLabel || "Peak Hue:"} {auxiliaryFeatures.color_histograms.peak_hue_deg}°
                    </div>
                    <div style={{ fontSize: '0.72rem', color: '#D4EDDA', marginTop: '4px' }}>
                      {ls.grBalanceLabel || "G/R Balance:"} {auxiliaryFeatures.color_histograms.green_red_balance} • {ls.hueEntropyLabel || "Hue Entropy:"} {auxiliaryFeatures.color_histograms.hue_entropy}
                    </div>
                  </div>
                )}

                {/* 3. Contour Morphology */}
                {auxiliaryFeatures.contour_morphology && auxiliaryFeatures.contour_morphology.contour_found && (
                  <div style={{ background: 'rgba(0,0,0,0.3)', padding: '12px 14px', borderRadius: '6px', border: '1px solid rgba(164, 212, 154, 0.15)' }}>
                    <div style={{ fontSize: '0.72rem', color: '#A4D49A', fontWeight: 800, textTransform: 'uppercase' }}>
                      {ls.contourMorphTitle || "Contour Morphology"}
                    </div>
                    <div style={{ fontSize: '0.86rem', color: '#FAF8F0', marginTop: '4px', fontWeight: 700 }}>
                      {translateBackend ? translateBackend(auxiliaryFeatures.contour_morphology.shape_interpretation) : auxiliaryFeatures.contour_morphology.shape_interpretation}
                    </div>
                    <div style={{ fontSize: '0.72rem', color: '#D4EDDA', marginTop: '4px' }}>
                      {ls.solidityLabel || "Solidity:"} {auxiliaryFeatures.contour_morphology.solidity} • {ls.compactnessLabel || "Compactness:"} {auxiliaryFeatures.contour_morphology.compactness}
                    </div>
                  </div>
                )}

                {/* 4. OpenCV Preprocessing Pipeline */}
                {auxiliaryFeatures.opencv_preprocessing && (
                  <div style={{ background: 'rgba(0,0,0,0.3)', padding: '12px 14px', borderRadius: '6px', border: '1px solid rgba(164, 212, 154, 0.15)' }}>
                    <div style={{ fontSize: '0.72rem', color: '#A4D49A', fontWeight: 800, textTransform: 'uppercase' }}>
                      {ls.opencvPreTitle || "OpenCV Preprocessing"}
                    </div>
                    <div style={{ fontSize: '0.86rem', color: '#FAF8F0', marginTop: '4px', fontWeight: 700 }}>
                      {ls.otsuLabel || "Otsu Threshold:"} {auxiliaryFeatures.opencv_preprocessing.otsu_threshold}
                    </div>
                    <div style={{ fontSize: '0.72rem', color: '#D4EDDA', marginTop: '4px' }}>
                      {ls.edgeDensityLabel || "Edge Density:"} {auxiliaryFeatures.opencv_preprocessing.edge_density} • {ls.leafPixelRatioLabel || "Leaf Pixel Ratio:"} {auxiliaryFeatures.opencv_preprocessing.leaf_pixel_ratio}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
