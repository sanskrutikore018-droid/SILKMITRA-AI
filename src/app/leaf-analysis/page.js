'use client';
import { useState, useEffect } from 'react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import ImageUpload from '../../components/ImageUpload';
import ImagePreview from '../../components/ImagePreview';
import YoloVisualization from '../../components/YoloVisualization';
import { useLanguage } from '../../context/LanguageContext';
import { checkBackendHealth, uploadAndAnalyzeLeaf } from '../../lib/api';

export default function LeafAnalysisPage() {
  const { lang, setLang, t, translateBackend } = useLanguage();
  const [backendOnline, setBackendOnline] = useState(false);

  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [fileError, setFileError] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState(null);
  const [apiError, setApiError] = useState(null);

  useEffect(() => {
    let active = true;
    checkBackendHealth().then((res) => {
      if (active) setBackendOnline(res.isOnline);
    });
    return () => {
      active = false;
    };
  }, []);

  const handleImageSelected = (file, err) => {
    if (err) {
      setFileError(err);
      setSelectedFile(null);
      if (previewUrl) URL.revokeObjectURL(previewUrl);
      setPreviewUrl(null);
      return;
    }
    setFileError(null);
    setApiError(null);
    setSelectedFile(file);
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setPreviewUrl(file ? URL.createObjectURL(file) : null);
  };

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const handleRemove = () => {
    setSelectedFile(null);
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setPreviewUrl(null);
    setFileError(null);
    setAnalysisResult(null);
    setApiError(null);
  };

  const handleAnalyze = async () => {
    if (!selectedFile) {
      setFileError(t.leafSection?.validationUnsupported || "Please select or drop a mulberry leaf image first.");
      return;
    }
    setIsAnalyzing(true);
    setApiError(null);
    setAnalysisResult(null);
    try {
      const data = await uploadAndAnalyzeLeaf(selectedFile);
      setAnalysisResult(data);
    } catch (err) {
      console.error("Leaf analysis failed:", err);
      setApiError(translateBackend(err.message) || t.leafSection?.analyzeFailed || "Failed to analyze leaf image.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div style={{ backgroundColor: '#071B12', color: '#F4F4E9', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar lang={lang} setLang={setLang} t={t} backendStatus={backendOnline} />

      <main style={{ flex: 1, paddingTop: '120px', paddingBottom: '80px' }}>
        <div className="container">
          {/* Header */}
          <div className="section-header" style={{ textAlign: 'center', marginBottom: '40px' }}>
            <div
              className="badge"
              style={{
                marginBottom: '14px',
                background: 'rgba(23, 77, 53, 0.65)',
                border: '1px solid rgba(164, 212, 154, 0.35)',
                color: '#D4EDDA'
              }}
            >
              {t.leafSection?.badge || "BOTANICAL COMPUTER VISION STUDIO"}
            </div>
            <h1
              style={{
                fontFamily: 'var(--font-editorial)',
                fontSize: 'clamp(2.4rem, 4.5vw, 3.4rem)',
                fontWeight: 600,
                color: '#F4F4E9',
                marginBottom: '16px'
              }}
            >
              {t.leafSection?.heading || "Mulberry Leaf Surface Analysis"}
            </h1>
            <p style={{ maxWidth: '640px', margin: '0 auto', color: '#BAC8B7', fontSize: '1.05rem', lineHeight: 1.6 }}>
              {t.leafSection?.description || "Inspect chlorophyll reflectance, Excess Green Index (ExG), surface discoloration, and feeding safety for Bombyx mori caterpillars."}
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
              gap: '32px',
              alignItems: 'start'
            }}
          >
            {/* Upload Box */}
            <div className="glass-panel" style={{ padding: '32px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '22px' }}>
                <div
                  style={{
                    width: '42px',
                    height: '42px',
                    borderRadius: '12px',
                    background: 'linear-gradient(135deg, #2F7651 0%, #174D35 100%)',
                    border: '1px solid rgba(164, 212, 154, 0.4)',
                    color: '#6FBF62',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
                    <circle cx="9" cy="9" r="2" />
                    <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
                  </svg>
                </div>
                <div>
                  <h3 style={{ fontSize: '1.2rem', color: '#F4F4E9' }}>{t.leafSection?.uploadInstruction || "Leaf Photograph Input"}</h3>
                  <div style={{ fontSize: '0.8rem', color: '#A7C99A' }}>{t.leafSection?.uploadSubtext || "JPEG, PNG, or WebP (Maximum 5 MB)"}</div>
                </div>
              </div>

              {!selectedFile ? (
                <ImageUpload onImageSelected={handleImageSelected} error={fileError} t={t} />
              ) : (
                <ImagePreview
                  file={selectedFile}
                  previewUrl={previewUrl}
                  onRemove={handleRemove}
                  onReplace={(file, err) => handleImageSelected(file, err || null)}
                  t={t}
                />
              )}

              <div style={{ marginTop: '24px', display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  onClick={handleAnalyze}
                  disabled={isAnalyzing || !selectedFile}
                  className="btn btn-primary"
                  style={{
                    flex: 1,
                    padding: '14px 28px',
                    borderRadius: '9999px',
                    cursor: !selectedFile || isAnalyzing ? 'not-allowed' : 'pointer',
                    opacity: !selectedFile || isAnalyzing ? 0.6 : 1,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '10px'
                  }}
                >
                  {isAnalyzing ? (
                    <>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ animation: 'spin 1s linear infinite' }}>
                        <path d="M21 12a9 9 0 1 1-6.219-8.56" />
                      </svg>
                      {t.common?.loading || "Extracting Leaf Pigments..."}
                    </>
                  ) : (
                    <>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="12" cy="12" r="10" />
                        <line x1="12" y1="8" x2="12" y2="12" />
                        <line x1="12" y1="16" x2="12.01" y2="16" />
                      </svg>
                      {t.leafSection?.buttonAnalyze || t.common?.analyze || "Analyze Leaf Color & Health"}
                    </>
                  )}
                </button>

                {selectedFile && (
                  <button
                    type="button"
                    onClick={handleRemove}
                    className="btn btn-outline"
                    style={{
                      padding: '14px 20px',
                      borderRadius: '9999px',
                      color: '#BAC8B7',
                      borderColor: 'rgba(180, 220, 170, 0.25)'
                    }}
                  >
                    {t.common?.remove || "Reset"}
                  </button>
                )}
              </div>

              {apiError && (
                <div
                  role="alert"
                  style={{
                    marginTop: '16px',
                    padding: '12px 16px',
                    backgroundColor: 'rgba(217, 83, 79, 0.2)',
                    border: '1px solid rgba(217, 83, 79, 0.4)',
                    borderRadius: 'var(--radius-sm)',
                    color: '#FFBABA',
                    fontSize: '0.86rem'
                  }}
                >
                  {apiError}
                </div>
              )}
            </div>

            {/* Results Studio */}
            <div>
              {analysisResult && analysisResult.success ? (
                <div className="glass-panel" style={{ padding: '32px', borderLeft: '4px solid #6FBF62' }}>
                  {/* Dedicated Two-Stage YOLO Foliar Lesion Spatial Localization Card */}
                  {analysisResult.yolo_detection && (
                    <YoloVisualization
                      imageSrc={previewUrl}
                      yoloDetection={analysisResult.yolo_detection}
                      diseaseDiagnosis={analysisResult.disease_diagnosis}
                      auxiliaryFeatures={analysisResult.auxiliary_features}
                      t={t}
                      translateBackend={translateBackend}
                    />
                  )}

                  {/* Dedicated Disease Diagnosis Section */}
                  {analysisResult.disease_diagnosis && (
                    <div
                      style={{
                        marginBottom: '26px',
                        padding: '20px',
                        borderRadius: 'var(--radius-sm)',
                        background: analysisResult.disease_diagnosis.safe_for_silkworms
                          ? 'linear-gradient(135deg, rgba(23, 77, 53, 0.75) 0%, rgba(7, 35, 20, 0.85) 100%)'
                          : 'linear-gradient(135deg, rgba(120, 30, 20, 0.75) 0%, rgba(55, 15, 12, 0.85) 100%)',
                        border: analysisResult.disease_diagnosis.safe_for_silkworms
                          ? '1.5px solid rgba(139, 195, 74, 0.55)'
                          : '1.5px solid rgba(239, 83, 80, 0.65)'
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', marginBottom: '14px' }}>
                        <div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                            <span style={{ fontSize: '0.74rem', fontWeight: 800, letterSpacing: '0.08em', textTransform: 'uppercase', color: analysisResult.disease_diagnosis.safe_for_silkworms ? '#A4D49A' : '#FFCDD2' }}>
                              {t?.leafSection?.diseaseDiagnosisTitle || "Mulberry Foliage Disease Diagnosis"}
                            </span>
                            <span style={{ fontSize: '0.7rem', padding: '2px 8px', borderRadius: '999px', background: 'rgba(255,255,255,0.15)', color: '#FAF8F0' }}>
                              {t?.leafSection?.benchmarkAccuracy || "97.21% Accuracy"}
                            </span>
                          </div>
                          <h4 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#FAF8F0', margin: 0 }}>
                            {translateBackend(analysisResult.disease_diagnosis.predicted_class)}
                          </h4>
                          <div style={{ fontSize: '0.84rem', color: '#D4EDDA', fontStyle: 'italic', marginTop: '2px' }}>
                            {t?.leafSection?.causalPathogen || "Causal Pathogen:"} <strong>{translateBackend(analysisResult.disease_diagnosis.pathogen)}</strong>
                          </div>
                        </div>

                        <div>
                          {analysisResult.disease_diagnosis.safe_for_silkworms ? (
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'rgba(46, 125, 50, 0.9)', padding: '8px 14px', borderRadius: '8px', border: '1px solid #81C784' }}>
                              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FAF8F0" strokeWidth="2.5">
                                <path d="M20 6L9 17l-5-5"/>
                              </svg>
                              <div>
                                <div style={{ fontSize: '0.8rem', fontWeight: 800, color: '#FFFFFF' }}>
                                  {t?.leafSection?.safeToFeed || "SAFE FOR SILKWORMS"}
                                </div>
                                <div style={{ fontSize: '0.68rem', color: '#E8F5E9' }}>
                                  {t?.leafSection?.safeInstars || "All Instars Approved"}
                                </div>
                              </div>
                            </div>
                          ) : (
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'rgba(198, 40, 40, 0.9)', padding: '8px 14px', borderRadius: '8px', border: '1px solid #EF5350' }}>
                              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FAF8F0" strokeWidth="2.5">
                                <path d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>
                              </svg>
                              <div>
                                <div style={{ fontSize: '0.8rem', fontWeight: 800, color: '#FFFFFF' }}>
                                  {t?.leafSection?.unsafeToFeed || "HAZARDOUS FOR SILKWORMS"}
                                </div>
                                <div style={{ fontSize: '0.68rem', color: '#FFEBEE' }}>
                                  {t?.leafSection?.unsafeInstars || "Do Not Feed 1st–4th Instars"}
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>

                      <div style={{ padding: '12px 16px', background: 'rgba(0, 0, 0, 0.35)', borderRadius: '6px', marginBottom: '14px', borderLeft: `3px solid ${analysisResult.disease_diagnosis.safe_for_silkworms ? '#8BC34A' : '#EF5350'}` }}>
                        <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#A4D49A', marginBottom: '4px' }}>
                          {t?.leafSection?.treatmentAdvisory || "Pathological Treatment Advisory:"}
                        </div>
                        <div style={{ fontSize: '0.88rem', color: '#FAF8F0', lineHeight: 1.55 }}>
                          {translateBackend(analysisResult.disease_diagnosis.treatment_action)}
                        </div>
                      </div>

                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 110px), 1fr))', gap: '10px' }}>
                        <div style={{ background: 'rgba(0, 0, 0, 0.25)', padding: '10px', borderRadius: '6px' }}>
                          <div style={{ fontSize: '0.7rem', color: '#A4D49A' }}>{t?.leafSection?.diagnosticConfidence || "Confidence"}</div>
                          <div style={{ fontSize: '1.2rem', fontWeight: 800, color: '#FAF8F0' }}>
                            {(analysisResult.disease_diagnosis.confidence_score * 100).toFixed(1)}%
                          </div>
                        </div>
                        {analysisResult.disease_diagnosis.class_probabilities && Object.entries(analysisResult.disease_diagnosis.class_probabilities).map(([cls, prob]) => (
                          <div key={cls} style={{ background: 'rgba(0, 0, 0, 0.25)', padding: '10px', borderRadius: '6px' }}>
                            <div style={{ fontSize: '0.7rem', color: '#D4EDDA', textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap' }}>
                              {translateBackend(cls)}
                            </div>
                            <div style={{ fontSize: '1.05rem', fontWeight: 700, color: cls === analysisResult.disease_diagnosis.predicted_class ? '#8BC34A' : '#BAC8B7' }}>
                              {(prob * 100).toFixed(1)}%
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
                    <h3 style={{ fontSize: '1.25rem', color: '#F4F4E9' }}>{t.leafSection?.visualFeaturesComputed || "Computed Botanical Features"}</h3>
                    <span className="chip chip-success">{t.leafSection?.pillowCvChip || "Pillow & NumPy CV"}</span>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 140px), 1fr))', gap: '16px', marginBottom: '24px' }}>
                    <div style={{ background: 'rgba(7, 27, 18, 0.75)', padding: '18px', borderRadius: 'var(--radius-sm)', textAlign: 'center' }}>
                      <div style={{ fontSize: '0.74rem', color: '#A7C99A', fontWeight: 700, letterSpacing: '0.05em' }}>{t.leafSection?.greenCoverageRatio || "GREEN COVERAGE RATIO"}</div>
                      <div style={{ fontSize: '2rem', fontWeight: 800, color: '#6FBF62', marginTop: '4px' }}>
                        {analysisResult.vegetation_indices.green_leaf_coverage_ratio}%
                      </div>
                      <div style={{ fontSize: '0.74rem', color: '#BAC8B7', marginTop: '4px' }}>{t.leafSection?.chlorophyllAreaDesc || "Chlorophyll presence across leaf area"}</div>
                    </div>

                    <div style={{ background: 'rgba(7, 27, 18, 0.75)', padding: '18px', borderRadius: 'var(--radius-sm)', textAlign: 'center' }}>
                      <div style={{ fontSize: '0.74rem', color: '#A7C99A', fontWeight: 700, letterSpacing: '0.05em' }}>{t.leafSection?.excessGreenIndex || "EXCESS GREEN INDEX (ExG)"}</div>
                      <div style={{ fontSize: '2rem', fontWeight: 800, color: '#F4F4E9', marginTop: '4px' }}>
                        {analysisResult.vegetation_indices.excess_green_index > 0 ? `+${analysisResult.vegetation_indices.excess_green_index}` : analysisResult.vegetation_indices.excess_green_index}
                      </div>
                      <div style={{ fontSize: '0.74rem', color: '#BAC8B7', marginTop: '4px' }}>{t.leafSection?.normalizedReflectanceDesc || "Normalized reflectance: 2G - R - B"}</div>
                    </div>
                  </div>

                  {analysisResult.dominant_colors && (
                    <div style={{ marginBottom: '22px' }}>
                      <div style={{ fontSize: '0.82rem', color: '#A7C99A', fontWeight: 700, marginBottom: '8px' }}>{t.leafSection?.dominantSurfacePigments || "Dominant Surface Pigments:"}</div>
                      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                        {analysisResult.dominant_colors.map((c, i) => (
                          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '6px 12px', background: 'rgba(0,0,0,0.35)', borderRadius: '6px', border: '1px solid rgba(255,255,255,0.08)' }}>
                            <span style={{ width: '14px', height: '14px', borderRadius: '3px', backgroundColor: c.hex, boxShadow: '0 0 6px rgba(0,0,0,0.5)' }} />
                            <span style={{ fontSize: '0.8rem', fontFamily: 'monospace', color: '#F4F4E9' }}>{c.hex} ({c.percentage}%)</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div style={{ padding: '16px 20px', background: 'rgba(23, 77, 53, 0.35)', borderRadius: 'var(--radius-sm)', border: '1px solid rgba(164, 212, 154, 0.25)', marginBottom: '20px' }}>
                    <div style={{ fontSize: '0.8rem', color: '#A7C99A', fontWeight: 700, marginBottom: '4px' }}>{t.leafSection?.observationMorphology || "OBSERVATION & MORPHOLOGY:"}</div>
                    <div style={{ fontSize: '0.92rem', color: '#F4F4E9', lineHeight: 1.6 }}>
                      {translateBackend(analysisResult.observations?.[0]) || t.leafSection?.uniformChlorophyllDesc || "Uniform chlorophyll distribution across leaf blade. Suitable for silkworm feeding."}
                    </div>
                  </div>

                  {analysisResult.validation && (
                    <div style={{ fontSize: '0.76rem', color: '#8EA696', display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
                      <span>{t.leafSection?.resolutionLabel || "Resolution"}: {analysisResult.validation.width}x{analysisResult.validation.height}</span>
                      <span>{t.leafSection?.formatLabel || "Format"}: {analysisResult.validation.format}</span>
                      <span>{t.leafSection?.fileSizeLabel || "File Size"}: {(analysisResult.validation.file_size_bytes / 1024).toFixed(1)} KB</span>
                    </div>
                  )}
                </div>
              ) : (
                <div
                  className="glass-panel"
                  style={{
                    border: '1.5px dashed rgba(180, 220, 170, 0.25)',
                    padding: '60px 32px',
                    textAlign: 'center',
                    color: '#A7C99A'
                  }}
                >
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#6FBF62" strokeWidth="1.8" style={{ margin: '0 auto 16px auto' }}>
                    <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
                    <circle cx="9" cy="9" r="2" />
                    <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
                  </svg>
                  <h4 style={{ color: '#F4F4E9', fontSize: '1.15rem', marginBottom: '8px' }}>{t.leafSection?.awaitingImage || "Awaiting Leaf Image"}</h4>
                  <p style={{ fontSize: '0.92rem', maxWidth: '380px', margin: '0 auto', color: '#BAC8B7', lineHeight: 1.55 }}>
                    {t.leafSection?.awaitingImageDesc || "Select or drop a top-down mulberry leaf photo on the left to extract authentic chlorophyll and surface discoloration indices."}
                  </p>
                </div>
              )}

              {/* Scientific Notice */}
              <div
                style={{
                  marginTop: '20px',
                  padding: '16px 20px',
                  backgroundColor: 'rgba(10, 28, 18, 0.65)',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid rgba(164, 212, 154, 0.2)',
                  fontSize: '0.8rem',
                  color: '#BAC8B7',
                  lineHeight: 1.55
                }}
              >
                <strong style={{ color: '#F7D070' }}>{t.leafSection?.preliminaryNoticeTitle || "Preliminary Image Analysis Notice: "}</strong>
                {t.leafSection?.preliminaryNoticeDesc || "This feature evaluates visual chlorophyll reflectance and surface discoloration indices using computer vision. It provides non-invasive decision support and cannot replace laboratory pathology or certified diagnosis by a Sericulture Extension Officer (SEO)."}
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer t={t} />

      <style jsx>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}

