// ── Gemini AI Service — Direct REST API with AbortController ────
// Uses fetch() instead of the SDK so timeouts ACTUALLY cancel the request.
// SDK-based calls cannot be interrupted; fetch + AbortController can.

class GeminiService {
  constructor() {
    const rawKeys = process.env.GEMINI_API_KEY || '';
    this.apiKeys = rawKeys
      .split(',')
      .map(k => k.trim())
      .filter(k => k && k !== 'your_gemini_api_key_here');

    this.model = process.env.GEMINI_MODEL || 'gemini-2.0-flash';
    this.timeout = parseInt(process.env.GEMINI_TIMEOUT) || 12000; // 12 seconds hard limit
    this.currentKeyIndex = 0;
    this.exhaustedKeys = new Map();
  }

  isAvailable() {
    return this.apiKeys.length > 0;
  }

  _getNextAvailableKeyIndex() {
    const now = Date.now();
    for (const [idx, expiry] of this.exhaustedKeys) {
      if (now >= expiry) this.exhaustedKeys.delete(idx);
    }
    for (let i = 0; i < this.apiKeys.length; i++) {
      const idx = (this.currentKeyIndex + i) % this.apiKeys.length;
      if (!this.exhaustedKeys.has(idx)) return idx;
    }
    return -1;
  }

  async generate(prompt, systemPrompt = '') {
    if (!this.isAvailable()) {
      throw new Error('Gemini API key not configured');
    }

    for (let attempt = 0; attempt < this.apiKeys.length; attempt++) {
      const keyIndex = this._getNextAvailableKeyIndex();
      if (keyIndex === -1) break;

      const apiKey = this.apiKeys[keyIndex];
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), this.timeout);

      try {
        const contents = systemPrompt
          ? [
              { role: 'user', parts: [{ text: systemPrompt }] },
              { role: 'model', parts: [{ text: 'Understood. I will follow these instructions.' }] },
              { role: 'user', parts: [{ text: prompt }] },
            ]
          : [{ role: 'user', parts: [{ text: prompt }] }];

        const url = `https://generativelanguage.googleapis.com/v1beta/models/${this.model}:generateContent?key=${apiKey}`;

        const response = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents,
            generationConfig: {
              temperature: 0.7,
              topP: 0.9,
              maxOutputTokens: 1024,
            },
          }),
          signal: controller.signal,
        });

        clearTimeout(timeoutId);

        if (!response.ok) {
          const body = await response.text();
          const status = response.status;

          if (status === 429 || body.includes('RESOURCE_EXHAUSTED') || body.includes('quota')) {
            console.warn(`⚠️ Gemini key #${keyIndex + 1} quota exhausted.`);
            this.exhaustedKeys.set(keyIndex, Date.now() + 120000);
            this.currentKeyIndex = (keyIndex + 1) % this.apiKeys.length;
            continue;
          }

          throw new Error(`Gemini HTTP ${status}: ${body.substring(0, 200)}`);
        }

        const data = await response.json();
        const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;

        if (!text) {
          throw new Error('Gemini returned empty text');
        }

        this.currentKeyIndex = keyIndex;
        return {
          content: this._cleanResponse(text),
          provider: 'gemini',
          model: this.model,
          keyUsed: keyIndex + 1,
        };

      } catch (error) {
        clearTimeout(timeoutId);

        if (error.name === 'AbortError') {
          console.warn(`⏱️ Gemini key #${keyIndex + 1} timed out after ${this.timeout}ms`);
          // Put on short cooldown so we try the next key
          this.exhaustedKeys.set(keyIndex, Date.now() + 30000);
          this.currentKeyIndex = (keyIndex + 1) % this.apiKeys.length;
          continue;
        }

        // Re-throw non-timeout, non-quota errors immediately
        throw error;
      }
    }

    throw new Error('All Gemini API keys are exhausted or timed out.');
  }

  _cleanResponse(text) {
    if (!text) return text;
    return text
      .replace(/^\*\*(.+?)\*\*\s*$/gm, '## $1')
      .replace(/\*\*(.+?)\*\*/g, '$1')
      .replace(/\*(.+?)\*/g, '$1')
      .replace(/^\*\s+/gm, '• ')
      .trim();
  }
}

module.exports = new GeminiService();
