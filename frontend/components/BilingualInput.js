'use client';

import React, { useState, useEffect, useRef } from 'react';

/**
 * Reusable Bilingual Input/Textarea with automatic English <-> Hindi translation,
 * phonetic typing (transliteration), and proper grammar formatting.
 */
export default function BilingualInput({
  labelHi = 'शीर्षक (हिन्दी)',
  labelEn = 'Title (English)',
  valueHi = '',
  valueEn = '',
  onChangeHi,
  onChangeEn,
  type = 'input',
  required = false,
  rows = 4,
  placeholderHi = 'हिन्दी में दर्ज करें...',
  placeholderEn = 'Enter in English...'
}) {
  const [translatingToHi, setTranslatingToHi] = useState(false);
  const [translatingToEn, setTranslatingToEn] = useState(false);
  const [transliterating, setTransliterating] = useState(false);
  const [autoTranslate, setAutoTranslate] = useState(true);

  // Debounced auto-translation if user enables auto-translate toggle
  const debounceTimer = useRef(null);

  const translateEnglishToHindi = async (textToTranslate = valueEn) => {
    if (!textToTranslate || !textToTranslate.trim()) return;
    setTranslatingToHi(true);
    try {
      const res = await fetch('/api/translate/text', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: textToTranslate, from: 'en', to: 'hi' })
      });
      const data = await res.json();
      if (data.success && data.translatedText) {
        onChangeHi(data.translatedText);
      }
    } catch (err) {
      console.error('Translation error:', err);
    } finally {
      setTranslatingToHi(false);
    }
  };

  const translateHindiToEnglish = async (textToTranslate = valueHi) => {
    if (!textToTranslate || !textToTranslate.trim()) return;
    setTranslatingToEn(true);
    try {
      const res = await fetch('/api/translate/text', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: textToTranslate, from: 'hi', to: 'en' })
      });
      const data = await res.json();
      if (data.success && data.translatedText) {
        onChangeEn(data.translatedText);
      }
    } catch (err) {
      console.error('Translation error:', err);
    } finally {
      setTranslatingToEn(false);
    }
  };

  const handleTransliterateToHindi = async () => {
    const hasLatinInHi = valueHi && /[a-zA-Z]/.test(valueHi);
    const text = hasLatinInHi ? valueHi : (valueEn || valueHi);
    if (!text || !text.trim()) return;
    setTransliterating(true);
    try {
      const res = await fetch('/api/translate/transliterate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text })
      });
      const data = await res.json();
      if (data.success && data.transliteratedText) {
        onChangeHi(data.transliteratedText);
      }
    } catch (err) {
      console.error('Transliteration error:', err);
    } finally {
      setTransliterating(false);
    }
  };

  const handleEnglishChange = (val) => {
    onChangeEn(val);
    if (autoTranslate) {
      clearTimeout(debounceTimer.current);
      debounceTimer.current = setTimeout(() => {
        translateEnglishToHindi(val);
      }, 700);
    }
  };

  const handleHindiChange = (val) => {
    onChangeHi(val);
    if (autoTranslate) {
      clearTimeout(debounceTimer.current);
      debounceTimer.current = setTimeout(() => {
        translateHindiToEnglish(val);
      }, 700);
    }
  };

  return (
    <div style={{
      background: '#FAFAF8',
      border: '1px solid #E2D9CC',
      borderRadius: '8px',
      padding: '16px',
      marginBottom: '18px'
    }}>
      {/* Top Helper Tools Bar */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '8px',
        marginBottom: '12px',
        paddingBottom: '8px',
        borderBottom: '1px dashed #DDD2C0'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.82rem' }}>
          <label style={{ display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer', color: 'var(--maroon)', fontWeight: 600 }}>
            <input
              type="checkbox"
              checked={autoTranslate}
              onChange={(e) => setAutoTranslate(e.target.checked)}
              style={{ accentColor: 'var(--gold)', cursor: 'pointer' }}
            />
            <span>स्वतः अनुवाद (Auto-Translate as you type)</span>
          </label>
        </div>

        {/* Action Translate Buttons */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
          <button
            type="button"
            onClick={() => translateEnglishToHindi(valueEn)}
            disabled={translatingToHi || !valueEn}
            title="अंग्रेजी से व्याकरण-सम्मत हिन्दी में अनुवाद करें"
            style={{
              background: '#FFF',
              border: '1px solid var(--gold)',
              color: 'var(--maroon)',
              padding: '4px 10px',
              borderRadius: '14px',
              fontSize: '0.78rem',
              fontWeight: 600,
              cursor: valueEn ? 'pointer' : 'not-allowed',
              opacity: valueEn ? 1 : 0.6,
              transition: 'all 0.2s'
            }}
          >
            {translatingToHi ? 'अनुवाद हो रहा है...' : 'English ➔ हिन्दी (Translate)'}
          </button>

          <button
            type="button"
            onClick={() => translateHindiToEnglish(valueHi)}
            disabled={translatingToEn || !valueHi}
            title="हिन्दी से शुद्ध अंग्रेजी व्याकरण में अनुवाद करें"
            style={{
              background: '#FFF',
              border: '1px solid var(--gold)',
              color: 'var(--maroon)',
              padding: '4px 10px',
              borderRadius: '14px',
              fontSize: '0.78rem',
              fontWeight: 600,
              cursor: valueHi ? 'pointer' : 'not-allowed',
              opacity: valueHi ? 1 : 0.6,
              transition: 'all 0.2s'
            }}
          >
            {translatingToEn ? 'Translating...' : 'हिन्दी ➔ English (Grammar)'}
          </button>

          <button
            type="button"
            onClick={handleTransliterateToHindi}
            disabled={transliterating || (!valueEn && !valueHi)}
            title="अंग्रेजी टाइपिंग से देवनागरी लिपि में बदलें (जैसे: 'ram' -> 'राम')"
            style={{
              background: 'rgba(217, 165, 46, 0.15)',
              border: '1px solid rgba(217, 165, 46, 0.5)',
              color: 'var(--maroon)',
              padding: '4px 10px',
              borderRadius: '14px',
              fontSize: '0.78rem',
              fontWeight: 600,
              cursor: 'pointer'
            }}
          >
            {transliterating ? 'लिप्यांतरण...' : 'हिंग्लिश ➔ हिन्दी (Typing)'}
          </button>
        </div>
      </div>

      {/* Side-by-Side or Stacked Bilingual Fields */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '14px'
      }}>
        {/* Hindi Field */}
        <div>
          <label style={{ display: 'block', fontSize: '0.86rem', fontWeight: 600, color: 'var(--maroon)', marginBottom: '5px' }}>
            {labelHi} {required && <span style={{ color: 'red' }}>*</span>}
          </label>
          {type === 'textarea' ? (
            <textarea
              value={valueHi}
              onChange={(e) => handleHindiChange(e.target.value)}
              placeholder={placeholderHi}
              rows={rows}
              required={required}
              className="admin-input"
              style={{ width: '100%', resize: 'vertical' }}
            />
          ) : (
            <input
              type="text"
              value={valueHi}
              onChange={(e) => handleHindiChange(e.target.value)}
              placeholder={placeholderHi}
              required={required}
              className="admin-input"
              style={{ width: '100%' }}
            />
          )}
        </div>

        {/* English Field */}
        <div>
          <label style={{ display: 'block', fontSize: '0.86rem', fontWeight: 600, color: 'var(--brown)', marginBottom: '5px' }}>
            {labelEn} {required && <span style={{ color: 'red' }}>*</span>}
          </label>
          {type === 'textarea' ? (
            <textarea
              value={valueEn}
              onChange={(e) => handleEnglishChange(e.target.value)}
              placeholder={placeholderEn}
              rows={rows}
              required={required}
              className="admin-input"
              style={{ width: '100%', resize: 'vertical' }}
            />
          ) : (
            <input
              type="text"
              value={valueEn}
              onChange={(e) => handleEnglishChange(e.target.value)}
              placeholder={placeholderEn}
              required={required}
              className="admin-input"
              style={{ width: '100%' }}
            />
          )}
        </div>
      </div>
    </div>
  );
}
