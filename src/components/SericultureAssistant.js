'use client';
import { useState, useEffect, useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { askAssistant } from '../lib/api';

export default function SericultureAssistant({ lang: propLang, t: propT, farmContext = null }) {
  const { lang: contextLang, t: contextT, translateBackend } = useLanguage();
  const lang = propLang || contextLang || 'en';
  const t = propT && Object.keys(propT).length > 0 ? propT : contextT;

  const getInitialGreeting = (selectedLang) => ({
    sender: 'assistant',
    text: selectedLang === 'hi' 
      ? 'नमस्ते! मैं आपका रेशम सखी एआई सहायक हूँ। रेशम कीट पालन, शहतूत के रोग, या डीएफएल गणना के बारे में कोई भी प्रश्न पूछें।'
      : selectedLang === 'kn'
      ? 'ನಮಸ್ಕಾರ! ನಾನು ನಿಮ್ಮ ರೇಷ್ಮೆ ಮಿತ್ರ ಎಐ ಸಹಾಯಕ. ಹಿಪ್ಪುನೇರಳೆ ರೋಗಗಳು, ಚಾಕಿ ಸಾಕಣೆ, ಅಥವಾ ಡಿಎಫ್‌ಎಲ್ ಲೆಕ್ಕಾಚಾರದ ಬಗ್ಗೆ ಯಾವುದೇ ಪ್ರಶ್ನೆ ಕೇಳಿ.'
      : selectedLang === 'mr'
      ? 'नमस्कार! मी आपला रेशीम मित्र एआय सहाय्यक आहे. तुतीवरील रोग, अळी संगोपन, किंवा डीएफएल नियोजनाबद्दल काहीही विचारा.'
      : 'Hello! I am your SILKMITRA Sericulture AI Assistant. Ask any question about mulberry diseases, chawki rearing, temperature regulation, or DFL capacity.',
    topic: t?.assistantSection?.csbGuidance || (selectedLang === 'hi' ? 'केंद्रीय रेशम बोर्ड मार्गदर्शन' : selectedLang === 'kn' ? 'ಕೇಂದ್ರ ರೇಷ್ಮೆ ಮಂಡಳಿ ಮಾರ್ಗದರ್ಶನ' : selectedLang === 'mr' ? 'केंद्रीय रेशीम मंडळ मार्गदर्शन' : 'Central Silk Board Guidance'),
    sources: [t?.assistantSection?.defaultSources || 'Central Silk Board (CSB) & CSRTI Mysuru Technical Bulletins'],
    steps: [],
    isGreeting: true
  });

  const [messages, setMessages] = useState([getInitialGreeting(lang)]);
  const [inputQuery, setInputQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState(null);
  const isSendingRef = useRef(false);

  // Sync initial greeting and re-localize existing assistant replies when language changes
  useEffect(() => {
    let cancelled = false;
    setMessages((prev) =>
      prev.map((m) => (m.isGreeting ? getInitialGreeting(lang) : m))
    );

    const hasRepliesToTranslate = messages.some((m) => m.sender === 'assistant' && !m.isGreeting && m.userQuery);
    if (hasRepliesToTranslate) {
      Promise.all(
        messages.map(async (m) => {
          if (m.sender === 'assistant' && !m.isGreeting && m.userQuery) {
            try {
              const resp = await askAssistant(m.userQuery, lang, farmContext);
              if (resp && resp.success !== undefined) {
                return {
                  ...m,
                  text: resp.answer,
                  topic: resp.topic,
                  category: resp.category,
                  why: resp.why_explanation,
                  steps: resp.practical_steps || [],
                  sources: resp.official_sources || [],
                  csbRef: resp.csb_reference,
                  expertNeeded: resp.requires_expert_consultation,
                  expertReason: resp.expert_trigger_reason,
                  disclaimer: resp.disclaimer
                };
              }
            } catch {
              // Keep existing message if backend unreachable
            }
          }
          return m;
        })
      ).then((updated) => {
        if (!cancelled) {
          setMessages(updated);
        }
      });
    }
    return () => {
      cancelled = true;
    };
  }, [lang]);

  // Quick prompt chips
  const quickQuestions = [
    {
      q: {
        en: 'Why are my mulberry leaves turning yellow?',
        hi: 'शहतूत के पत्ते पीले क्यों पड़ रहे हैं?',
        kn: 'ಹಿಪ್ಪುನೇರಳೆ ಎಲೆಗಳು ಹಳದಿಯಾಗುವುದು ಏಕೆ?',
        mr: 'तुतीची पाने पिवळी का पडत आहेत?'
      }
    },
    {
      q: {
        en: 'How many DFLs can I rear with 100 kg of leaves?',
        hi: '100 किग्रा पत्तों में कितने डीएफएल पाल सकते हैं?',
        kn: '100 ಕೆಜಿ ಎಲೆಯಲ್ಲಿ ಎಷ್ಟು ಡಿಎಫ್‌ಎಲ್ ಸಾಕಬಹುದು?',
        mr: '100 किलो पाल्यामध्ये किती डीएफएल संगोपन करता येईल?'
      }
    },
    {
      q: {
        en: 'What temperature is suitable for chawki rearing?',
        hi: 'चावकी पालन के लिए कितना तापमान चाहिए?',
        kn: 'ಚಾಕಿ ಸಾಕಣೆಗೆ ಸೂಕ್ತ ತಾಪಮಾನ ಎಷ್ಟು?',
        mr: 'चावकी संगोपनासाठी योग्य तापमान कोणते?'
      }
    },
    {
      q: {
        en: 'Why are silkworms not feeding properly?',
        hi: 'रेशमकीट खाना क्यों बंद कर देते हैं?',
        kn: 'ರೇಷ್ಮೆಹುಳುಗಳು ಎಲೆ ತಿನ್ನದಿರಲು ಕಾರಣವೇನು?',
        mr: 'रेशीम कीटक खाणे का थांबवतात?'
      }
    },
    {
      q: {
        en: 'When should I harvest cocoons?',
        hi: 'कोकून की तोड़ाई कब करनी चाहिए?',
        kn: 'ಗೂಡುಗಳ ಕಟಾವು ಯಾವಾಗ ಮಾಡಬೇಕು?',
        mr: 'कोश काढणी कधी करावी?'
      }
    },
    {
      q: {
        en: 'What is Tukra disease?',
        hi: 'टुकड़ा रोग क्या है और इसे कैसे रोकें?',
        kn: 'ತುಕ್ರಾ ರೋಗ ಎಂದರೇನು ಮತ್ತು ಪರಿಹಾರವೇನು?',
        mr: 'तुकडा रोग म्हणजे काय व त्याचे उपाय काय?'
      }
    },
    {
      q: {
        en: 'How can I prevent leaf rust?',
        hi: 'लीफ रस्ट (गेरुआ) की रोकथाम कैसे करें?',
        kn: 'ಎಲೆ ತುಕ್ಕು ರೋಗವನ್ನು ಹೇಗೆ ತಡೆಗಟ್ಟುವುದು?',
        mr: 'तांबेरा रोग कसा रोखावा?'
      }
    },
    {
      q: {
        en: 'What should I do if humidity is low?',
        hi: 'कम आर्द्रता (सूखापन) में क्या करें?',
        kn: 'ಕಡಿಮೆ ತೇವಾಂಶವಿದ್ದಾಗ ಏನು ಮಾಡಬೇಕು?',
        mr: 'कमी आर्द्रता असल्यास काय करावे?'
      }
    }
  ];

  const handleSend = async (queryToSend = null) => {
    const q = (queryToSend || inputQuery).trim();
    if (!q || isLoading || isSendingRef.current) return;

    isSendingRef.current = true;
    // Add user message
    const userMsg = { sender: 'user', text: q };
    setMessages((prev) => [...prev, userMsg]);
    setInputQuery('');
    setIsLoading(true);
    setErrorMsg(null);

    try {
      const resp = await askAssistant(q, lang, farmContext);
      if (resp.success !== undefined) {
        setMessages((prev) => [
          ...prev,
          {
            sender: 'assistant',
            userQuery: q,
            text: resp.answer,
            topic: resp.topic,
            category: resp.category,
            why: resp.why_explanation,
            steps: resp.practical_steps || [],
            sources: resp.official_sources || [],
            csbRef: resp.csb_reference,
            expertNeeded: resp.requires_expert_consultation,
            expertReason: resp.expert_trigger_reason,
            disclaimer: resp.disclaimer
          }
        ]);
      }
    } catch (err) {
      console.error('Assistant error:', err);
      setErrorMsg(translateBackend(err.message) || t?.assistantSection?.errorComm || 'Failed to communicate with Sericulture Assistant.');
    } finally {
      isSendingRef.current = false;
      setIsLoading(false);
    }
  };

  return (
    <div
      className="glass-panel"
      style={{
        padding: '28px',
        backgroundColor: 'rgba(7, 23, 14, 0.85)',
        border: '1.5px solid rgba(164, 212, 154, 0.35)',
        borderRadius: 'var(--radius-md)',
        color: '#FAF8F0'
      }}
    >
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '18px', flexWrap: 'wrap', gap: '10px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div
            style={{
              width: '42px',
              height: '42px',
              borderRadius: '12px',
              background: 'linear-gradient(135deg, #2F7651 0%, #174D35 100%)',
              border: '1px solid #8BC34A',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#8BC34A'
            }}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
          </div>
          <div>
            <h3 style={{ fontSize: '1.25rem', color: '#FAF8F0', margin: 0 }}>
              {t?.assistantSection?.title || (lang === 'hi' ? 'रेशम सखी एआई सहायक' : lang === 'kn' ? 'ರೇಷ್ಮೆ ಮಿತ್ರ ಎಐ ಸಹಾಯಕ' : lang === 'mr' ? 'रेशीम मित्र एआय सहाय्यक' : 'Sericulture Knowledge Assistant')}
            </h3>
            <div style={{ fontSize: '0.78rem', color: '#A4D49A' }}>
              {t?.assistantSection?.subtitle || 'Central Silk Board (CSB) & CSRTI Mysuru Verified Agronomic Guidance'}
            </div>
          </div>
        </div>
        <span className="chip chip-success" style={{ fontSize: '0.74rem' }}>
          {t?.assistantSection?.badge || 'Research Backed • CSB Guidelines'}
        </span>
      </div>

      {/* Quick Prompt Chips */}
      <div style={{ marginBottom: '18px' }}>
        <div style={{ fontSize: '0.76rem', color: '#A4D49A', fontWeight: 600, marginBottom: '8px' }}>
          {t?.assistantSection?.commonQuestions || (lang === 'hi' ? 'अक्सर पूछे जाने वाले प्रश्न:' : lang === 'kn' ? 'ಸಾಮಾನ್ಯ ಪ್ರಶ್ನೆಗಳು:' : lang === 'mr' ? 'नेहमी विचारले जाणारे प्रश्न:' : 'Common Farmer Questions:')}
        </div>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {quickQuestions.map((item, idx) => {
            const queryText = item.q[lang] || item.q.en;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => handleSend(queryText)}
                disabled={isLoading}
                style={{
                  padding: '6px 12px',
                  borderRadius: 'var(--radius-full)',
                  border: '1px solid rgba(164, 212, 154, 0.3)',
                  backgroundColor: 'rgba(23, 77, 53, 0.45)',
                  color: '#D4EDDA',
                  fontSize: '0.78rem',
                  cursor: isLoading ? 'not-allowed' : 'pointer',
                  transition: 'all 0.2s ease',
                  textAlign: 'left'
                }}
              >
                💬 {queryText}
              </button>
            );
          })}
        </div>
      </div>

      {/* Message History Thread */}
      <div
        style={{
          maxHeight: '440px',
          overflowY: 'auto',
          padding: '16px',
          backgroundColor: 'rgba(4, 15, 9, 0.75)',
          borderRadius: 'var(--radius-sm)',
          border: '1px solid rgba(164, 212, 154, 0.2)',
          marginBottom: '16px',
          display: 'flex',
          flexDirection: 'column',
          gap: '14px'
        }}
      >
        {messages.map((m, i) => (
          <div
            key={i}
            style={{
              alignSelf: m.sender === 'user' ? 'flex-end' : 'flex-start',
              maxWidth: '88%',
              backgroundColor: m.sender === 'user' ? 'rgba(47, 118, 81, 0.65)' : 'rgba(23, 77, 53, 0.75)',
              border: m.sender === 'user' ? '1px solid rgba(139, 195, 74, 0.5)' : '1px solid rgba(164, 212, 154, 0.3)',
              borderRadius: m.sender === 'user' ? '14px 14px 2px 14px' : '14px 14px 14px 2px',
              padding: '12px 16px',
              fontSize: '0.9rem',
              lineHeight: 1.55
            }}
          >
            {m.sender === 'assistant' && m.topic && (
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', marginBottom: '6px', borderBottom: '1px solid rgba(164, 212, 154, 0.2)', paddingBottom: '4px' }}>
                <strong style={{ color: '#FFE29A', fontSize: '0.84rem' }}>{translateBackend(m.topic)}</strong>
                {m.category && <span style={{ fontSize: '0.7rem', color: '#A4D49A' }}>[{translateBackend(m.category)}]</span>}
              </div>
            )}
            
            <div style={{ color: '#FAF8F0', whiteSpace: 'pre-wrap' }}>{translateBackend(m.text)}</div>

            {/* Why biological rationale */}
            {m.why && (
              <div style={{ marginTop: '10px', padding: '8px 12px', backgroundColor: 'rgba(0, 0, 0, 0.25)', borderRadius: '6px', fontSize: '0.82rem', borderLeft: '3px solid #8BC34A' }}>
                <strong style={{ color: '#A4D49A' }}>🔬 {t?.assistantSection?.agronomicRationale || 'Agronomic Rationale:'} </strong>
                <span style={{ color: '#D4EDDA' }}>{translateBackend(m.why)}</span>
              </div>
            )}

            {/* Practical next steps */}
            {m.steps && m.steps.length > 0 && (
              <div style={{ marginTop: '10px' }}>
                <div style={{ fontSize: '0.78rem', color: '#FFE29A', fontWeight: 700, marginBottom: '4px' }}>
                  ✓ {t?.assistantSection?.practicalSteps || 'Practical Action Steps:'}
                </div>
                <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '0.82rem', color: '#FAF8F0' }}>
                  {m.steps.map((st, sidx) => (
                    <li key={sidx} style={{ marginBottom: '4px' }}>{translateBackend(st)}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* Expert Escalation Warning if needed */}
            {m.expertNeeded && (
              <div style={{ marginTop: '10px', padding: '8px 12px', backgroundColor: 'rgba(217, 83, 79, 0.2)', border: '1px solid rgba(217, 83, 79, 0.4)', borderRadius: '6px', fontSize: '0.8rem', color: '#FFBABA' }}>
                ⚠️ <strong>{t?.assistantSection?.extensionConsultation || 'Extension Consultation Recommended:'}</strong> {translateBackend(m.expertReason)}
              </div>
            )}

            {/* Official Source citation pill */}
            {m.sources && m.sources.length > 0 && (
              <div style={{ marginTop: '8px', fontSize: '0.72rem', color: '#A4D49A', display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
                <span>📚 <em>{translateBackend(m.sources[0])}</em></span>
                {m.csbRef && <span style={{ fontFamily: 'monospace', background: 'rgba(0,0,0,0.3)', padding: '2px 6px', borderRadius: '4px' }}>{m.csbRef}</span>}
              </div>
            )}
          </div>
        ))}

        {isLoading && (
          <div style={{ alignSelf: 'flex-start', padding: '10px 16px', backgroundColor: 'rgba(23, 77, 53, 0.65)', borderRadius: '12px', fontSize: '0.84rem', color: '#A4D49A', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ animation: 'spin 1s linear infinite', display: 'inline-block' }}>⚙️</span>
            <span>{t?.assistantSection?.thinking || 'Consulting Central Silk Board Knowledge Base...'}</span>
          </div>
        )}
      </div>

      {errorMsg && (
        <div style={{ marginBottom: '12px', padding: '8px 12px', backgroundColor: 'rgba(217, 83, 79, 0.2)', border: '1px solid rgba(217, 83, 79, 0.4)', borderRadius: '4px', color: '#FFBABA', fontSize: '0.82rem' }}>
          {errorMsg}
        </div>
      )}

      {/* Input box */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSend();
        }}
        style={{ display: 'flex', gap: '10px' }}
      >
        <input
          type="text"
          value={inputQuery}
          onChange={(e) => setInputQuery(e.target.value)}
          placeholder={t?.assistantSection?.inputPlaceholder || (lang === 'hi' ? 'रेशम कीट या शहतूत के बारे में अपना प्रश्न लिखें...' : lang === 'kn' ? 'ರೇಷ್ಮೆ ಅಥವಾ ಹಿಪ್ಪುನೇರಳೆ ಬಗ್ಗೆ ನಿಮ್ಮ ಪ್ರಶ್ನೆ ಬರೆಯಿರಿ...' : lang === 'mr' ? 'रेशीम कीटक किंवा तुतीबद्दल आपला प्रश्न विचारा...' : 'Ask SILKMITRA about rearing, leaf health, pests, or capacity...')}
          disabled={isLoading}
          style={{
            flex: 1,
            padding: '12px 16px',
            borderRadius: 'var(--radius-full)',
            border: '1.5px solid rgba(164, 212, 154, 0.4)',
            backgroundColor: 'rgba(7, 23, 14, 0.9)',
            color: '#FAF8F0',
            fontSize: '0.92rem',
            outline: 'none'
          }}
        />
        <button
          type="submit"
          disabled={isLoading || !inputQuery.trim()}
          className="btn btn-primary"
          style={{
            padding: '12px 24px',
            borderRadius: 'var(--radius-full)',
            cursor: isLoading || !inputQuery.trim() ? 'not-allowed' : 'pointer',
            opacity: isLoading || !inputQuery.trim() ? 0.6 : 1,
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}
        >
          <span>{t?.assistantSection?.sendButton || (lang === 'hi' ? 'पूछें' : lang === 'kn' ? 'ಕೇಳಿ' : lang === 'mr' ? 'विचारा' : 'Ask')}</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <line x1="22" y1="2" x2="11" y2="13" />
            <polygon points="22 2 15 22 11 13 2 9 22 2" />
          </svg>
        </button>
      </form>
    </div>
  );
}
