const express = require('express');
const router = express.Router();
const https = require('https');

// Helper to make HTTPS GET requests
function fetchJson(url) {
  return new Promise((resolve, reject) => {
    const req = https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0' } }, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          resolve(JSON.parse(data));
        } catch (e) {
          reject(new Error(`Failed to parse response: ${data.slice(0, 100)}`));
        }
      });
    });
    req.on('error', reject);
    req.setTimeout(10000, () => {
      req.destroy(new Error('Translation request timeout'));
    });
  });
}

async function translateWithFallback(text, from, to) {
  const sl = !from || from === 'auto' ? 'auto' : from;
  // Primary: Google Translate GTX endpoint (handles long text and HTML/Hindi well)
  try {
    const gUrl = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${encodeURIComponent(sl)}&tl=${encodeURIComponent(to)}&dt=t&q=${encodeURIComponent(text)}`;
    const gData = await fetchJson(gUrl);
    if (Array.isArray(gData) && Array.isArray(gData[0])) {
      const joined = gData[0].map(seg => (Array.isArray(seg) && seg[0] ? seg[0] : '')).join('');
      if (joined.trim()) {
        return {
          translatedText: joined,
          detectedSourceLanguage: gData[2] || sl
        };
      }
    }
  } catch (_) {
    // Fall back to MyMemory below
  }

  // Fallback: MyMemory API (500 char chunks)
  const srcLang = sl === 'auto' ? (to === 'hi' ? 'en' : 'hi') : sl;
  const pair = `${srcLang}|${to}`;
  const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text.slice(0, 480))}&langpair=${pair}`;
  const data = await fetchJson(url);
  if (data && data.responseData && data.responseData.translatedText) {
    return {
      translatedText: data.responseData.translatedText,
      detectedSourceLanguage: srcLang
    };
  }
  return { translatedText: text, detectedSourceLanguage: srcLang };
}

// 1. Translation with grammar between English and Hindi
router.post('/text', async (req, res) => {
  try {
    const { text, from = 'auto', to = 'hi' } = req.body;
    if (!text || !text.trim()) {
      return res.json({ success: true, translatedText: '' });
    }

    const result = await translateWithFallback(text.trim(), from, to);
    return res.json({
      success: true,
      translatedText: result.translatedText,
      detectedSourceLanguage: result.detectedSourceLanguage
    });
  } catch (err) {
    console.error('Translation error:', err.message);
    return res.status(500).json({ success: false, error: 'अनुवाद विफल रहा (Translation failed)' });
  }
});

// 2. Phonetic Transliteration (Hinglish -> Hindi Devanagari, preserving line breaks)
router.post('/transliterate', async (req, res) => {
  try {
    const { text } = req.body;
    if (!text || !text.trim()) {
      return res.json({ success: true, transliteratedText: '' });
    }

    const lines = text.split('\n');
    const convertedLines = [];
    for (const line of lines) {
      const trimmedLine = line.trim();
      if (!trimmedLine) {
        convertedLines.push('');
        continue;
      }
      const url = `https://inputtools.google.com/request?text=${encodeURIComponent(trimmedLine)}&itc=hi-t-i0-und&num=1`;
      const data = await fetchJson(url);
      if (data && data[0] === 'SUCCESS' && Array.isArray(data[1])) {
        const output = data[1].map(w => (w[1] && w[1][0] ? w[1][0] : w[0])).join(' ');
        convertedLines.push(output);
      } else {
        convertedLines.push(trimmedLine);
      }
    }

    return res.json({ success: true, transliteratedText: convertedLines.join('\n') });
  } catch (err) {
    console.error('Transliteration error:', err.message);
    return res.status(500).json({ success: false, error: 'लिप्यांतरण विफल रहा (Transliteration failed)' });
  }
});

// 3. Complete Bilingual Helper: Automatically populates both fields with proper grammar
router.post('/bilingual', async (req, res) => {
  try {
    const { text, inputLang = 'en' } = req.body;
    if (!text || !text.trim()) {
      return res.json({ success: true, hi: '', en: '' });
    }

    const trimmed = text.trim();
    if (inputLang === 'en') {
      const { translatedText } = await translateWithFallback(trimmed, 'en', 'hi');
      return res.json({ success: true, en: trimmed, hi: translatedText });
    }
    const { translatedText } = await translateWithFallback(trimmed, 'hi', 'en');
    return res.json({ success: true, hi: trimmed, en: translatedText });
  } catch (err) {
    console.error('Bilingual helper error:', err.message);
    return res.status(500).json({ success: false, error: 'द्विभाषी अनुवाद त्रुटि' });
  }
});

module.exports = router;
