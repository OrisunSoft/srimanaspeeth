'use client';

import React, { useState } from 'react';

/**
 * Single-field input/textarea with built-in Hindi <-> English translation
 * and Hinglish -> Hindi Devanagari transliteration controls.
 */
export default function TranslatableInput({
  label,
  value = '',
  onChange,
  type = 'input',
  rows = 3,
  required = false,
  placeholder = '',
  inputStyle = {},
  compact = false
}) {
  const [busyMode, setBusyMode] = useState(null);

  const runTranslate = async (from, to) => {
    if (!value || !String(value).trim()) return;
    setBusyMode(`${from}-${to}`);
    try {
      const res = await fetch('/api/translate/text', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: String(value), from, to })
      });
      const data = await res.json();
      if (data.success && data.translatedText) {
        onChange(data.translatedText);
      }
    } catch (err) {
      console.error('Translation error:', err);
    } finally {
      setBusyMode(null);
    }
  };

  const runHinglishToHindi = async () => {
    if (!value || !String(value).trim()) return;
    setBusyMode('hinglish');
    try {
      const res = await fetch('/api/translate/transliterate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: String(value) })
      });
      const data = await res.json();
      if (data.success && data.transliteratedText) {
        onChange(data.transliteratedText);
      }
    } catch (err) {
      console.error('Transliteration error:', err);
    } finally {
      setBusyMode(null);
    }
  };

  const btnStyle = (active, bg = '#FFF') => ({
    background: bg,
    border: '1px solid rgba(217, 165, 46, 0.7)',
    color: 'var(--maroon)',
    padding: compact ? '2px 7px' : '3px 9px',
    borderRadius: '12px',
    fontSize: compact ? '0.7rem' : '0.73rem',
    fontWeight: 600,
    cursor: value && !busyMode ? 'pointer' : 'not-allowed',
    opacity: value ? 1 : 0.55,
    whiteSpace: 'nowrap'
  });

  return (
    <div>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '6px',
        marginBottom: '5px'
      }}>
        {label && (
          <label style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--brown)', margin: 0 }}>
            {label} {required && <span style={{ color: 'red' }}>*</span>}
          </label>
        )}

        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', flexWrap: 'wrap' }}>
          <button
            type="button"
            disabled={!!busyMode || !value}
            onClick={() => runTranslate('en', 'hi')}
            title="English से हिन्दी में बदलें"
            style={btnStyle(busyMode === 'en-hi')}
          >
            {busyMode === 'en-hi' ? '...' : 'En ➔ हिं'}
          </button>
          <button
            type="button"
            disabled={!!busyMode || !value}
            onClick={() => runTranslate('hi', 'en')}
            title="हिन्दी से English में बदलें"
            style={btnStyle(busyMode === 'hi-en')}
          >
            {busyMode === 'hi-en' ? '...' : 'हिं ➔ En'}
          </button>
          <button
            type="button"
            disabled={!!busyMode || !value}
            onClick={runHinglishToHindi}
            title="Hinglish (जैसे 'ram katha') से हिन्दी देवनागरी में बदलें"
            style={btnStyle(busyMode === 'hinglish', 'rgba(217, 165, 46, 0.16)')}
          >
            {busyMode === 'hinglish' ? '...' : 'Hinglish ➔ हिं'}
          </button>
        </div>
      </div>

      {type === 'textarea' ? (
        <textarea
          rows={rows}
          required={required}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          style={{
            width: '100%',
            padding: '10px 14px',
            borderRadius: '6px',
            border: '1px solid #D6CEBE',
            resize: 'vertical',
            ...inputStyle
          }}
        />
      ) : (
        <input
          type="text"
          required={required}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          style={{
            width: '100%',
            padding: '10px 14px',
            borderRadius: '6px',
            border: '1px solid #D6CEBE',
            ...inputStyle
          }}
        />
      )}
    </div>
  );
}
