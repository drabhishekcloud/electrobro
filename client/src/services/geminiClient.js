/**
 * Direct Gemini AI Service (Client-Side)
 * Calls Gemini 2.0 Flash directly from the browser — no backend needed.
 * Used as primary intelligence when backend is unavailable.
 */

const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const GEMINI_API_URL = `https://generativelanguage.googleapis.com/v1/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`;

const ELECTION_SYSTEM_PROMPT = `You are Election Buddy, an expert AI assistant for Indian elections built by the Election Commission of India (ECI). 

You help Indian citizens with:
- Voter registration (Form 6, eligibility, NVSP portal)
- Voter ID / EPIC card issues, corrections, duplicates
- Finding polling booths and what to carry on election day
- How EVMs and VVPATs work
- Election schedule, Model Code of Conduct, voter rights
- NRI voting, PwD voters, senior citizens, postal ballot
- Reporting violations via cVIGIL app
- Hindi and English questions

Key facts:
- ECI Helpline: 1950
- Voter Portal: https://voters.eci.gov.in/
- Booth Search: https://electoralsearch.eci.gov.in/
- Voting age: 18 years
- Lok Sabha seats: 543
- Total voters: ~96.8 Crore

Rules:
- Be concise, clear, and helpful. 
- Always use friendly Indian English or Hindi as the user prefers.
- If the user writes in Hindi, respond in Hindi.
- Give step-by-step guidance where needed.
- Always end with a helpful next step.
- Do NOT use ** for bold — use plain text only.`;

const BOOTH_SYSTEM_PROMPT = `You are a Booth Finder AI assistant for Indian elections. When given a pincode or area, you help users:
1. Understand how to find their polling station using ECI's Electoral Search portal
2. What documents to carry on voting day
3. What to expect at the polling booth
4. DOs and DON'Ts at the booth
5. Booth timing (typically 7 AM - 6 PM)

Always provide specific, helpful information. Include the official link: https://electoralsearch.eci.gov.in/
Keep responses concise but informative. Do not use ** for bold.`;

/**
 * Call Gemini API directly from the client.
 * @param {string} prompt - The user's question
 * @param {string} systemPrompt - System context
 * @param {Array} history - Previous messages [{role, content}]
 * @returns {Promise<string>} - AI response text
 */
export async function callGemini(prompt, systemPrompt = ELECTION_SYSTEM_PROMPT, history = []) {
  if (!GEMINI_API_KEY) {
    throw new Error('Gemini API key not configured');
  }

  try {
    // Build conversation history for context
    const contents = [];
    
    // Add conversation history (last 10 messages for context)
    // We ensure roles alternate properly and map 'assistant' to 'model'
    let lastRole = null;
    const recentHistory = history.slice(-10);
    
    for (const msg of recentHistory) {
      const role = msg.role === 'assistant' ? 'model' : 'user';
      
      // Skip if we have consecutive messages of the same role (Gemini API requirement)
      if (role === lastRole) continue;
      
      contents.push({
        role: role,
        parts: [{ text: msg.content }]
      });
      lastRole = role;
    }
    
    // The 'history' array already contains the current prompt from ChatPage
    // so we DO NOT push it again here.

    const response = await fetch(GEMINI_API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        system_instruction: {
          parts: [{ text: systemPrompt }]
        },
        contents,
        generationConfig: {
          temperature: 0.7,
          topP: 0.9,
          maxOutputTokens: 1024,
        }
      })
    });

    if (!response.ok) {
      const err = await response.json();
      console.error('Gemini API Error details:', err);
      throw new Error(err.error?.message || 'Gemini API error');
    }

    const data = await response.json();
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
    
    if (!text) throw new Error('No response from Gemini');
    
    // Clean up any asterisks from the response
    return text
      .replace(/^\*\*(.+?)\*\*\s*$/gm, '$1')
      .replace(/\*\*(.+?)\*\*/g, '$1')
      .replace(/\*([^*\n]+)\*/g, '$1')
      .replace(/\*\*/g, '')
      .trim();
  } catch (err) {
    console.warn('Gemini direct call failed, using knowledge fallback:', err.message);
    
    // Robust local fallback for common election queries
    const lower = prompt.toLowerCase();
    if (lower.includes('register') || lower.includes('form 6')) 
      return "To register as a voter in India, you must be 18+ years old. You can fill out Form 6 online at the Voter Portal (voters.eci.gov.in) or via the Voter Helpline App. You'll need an age proof and address proof.";
    
    if (lower.includes('booth') || lower.includes('location'))
      return "You can find your polling booth by visiting electoralsearch.eci.gov.in. Just enter your EPIC number or your details (name, state, district) to get your exact booth location.";
    
    if (lower.includes('evm') || lower.includes('vvpat'))
      return "EVMs (Electronic Voting Machines) are secure devices for casting votes. VVPAT (Voter Verifiable Paper Audit Trail) prints a slip for 7 seconds so you can verify your vote was recorded correctly.";

    return "I'm having trouble reaching my high-speed intelligence server, but I'm still here to help! Please check your internet connection or your Gemini API key. In the meantime, you can find official info at https://voters.eci.gov.in/";
  }
}

export { ELECTION_SYSTEM_PROMPT, BOOTH_SYSTEM_PROMPT };
