const express = require('express');
const router = express.Router();
const https = require('https');

// Helper to make HTTPS GET requests
function fetchJson(url) {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          resolve(JSON.parse(data));
        } catch (e) {
          reject(new Error(`Failed to parse response: ${data.slice(0, 100)}`));
        }
      });
    }).on('error', reject);
  });
}

// 1. Translation with grammar between English and Hindi
router.post('/text', async (req, res) => {
  try {
    const { text, from = 'auto', to = 'hi' } = req.body;
    if (!text || !text.trim()) {
      return res.json({ success: true, translatedText: '' });
    }

    const pair = `${from === 'auto' ? 'en' : from}|${to}`;
    const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text.trim())}&langpair=${pair}`;
    const data = await fetchJson(url);

    if (data && data.responseData && data.responseData.translatedText) {
      return res.json({
        success: true,
        translatedText: data.responseData.translatedText,
        detectedSourceLanguage: from
      });
    }

    return res.json({ success: true, translatedText: text });
  } catch (err) {
    console.error('Translation error:', err.message);
    return res.status(500).json({ success: false, error: 'अनुवाद विफल रहा (Translation failed)' });
  }
});

// 2. Phonetic Transliteration (e.g. typing "shri manas peeth" -> "श्री मानस पीठ")
router.post('/transliterate', async (req, res) => {
  try {
    const { text } = req.body;
    if (!text || !text.trim()) {
      return res.json({ success: true, transliteratedText: '' });
    }

    const url = `https://inputtools.google.com/request?text=${encodeURIComponent(text.trim())}&itc=hi-t-i0-und&num=1`;
    const data = await fetchJson(url);

    if (data && data[0] === 'SUCCESS' && Array.isArray(data[1])) {
      const output = data[1].map(w => (w[1] && w[1][0] ? w[1][0] : w[0])).join(' ');
      return res.json({ success: true, transliteratedText: output });
    }

    return res.json({ success: true, transliteratedText: text });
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
      // Input is English -> generate Hindi translation
      const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(trimmed)}&langpair=en|hi`;
      const data = await fetchJson(url);
      const hiTranslation = data?.responseData?.translatedText || trimmed;
      return res.json({
        success: true,
        en: trimmed,
        hi: hiTranslation
      });
    } else {
      // Input is Hindi -> generate English translation with proper grammar
      const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(trimmed)}&langpair=hi|en`;
      const data = await fetchJson(url);
      const enTranslation = data?.responseData?.translatedText || trimmed;
      return res.json({
        success: true,
        hi: trimmed,
        en: enTranslation
      });
    }
  } catch (err) {
    console.error('Bilingual helper error:', err.message);
    return res.status(500).json({ success: false, error: 'द्विभाषी अनुवाद त्रुटि' });
  }
});

module.exports = router;
