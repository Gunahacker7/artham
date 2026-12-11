// Shared helpers. GEMINI_API_KEY is read server-side only; never sent to client.
const MODEL = process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";

async function gemini(parts, json) {
  const key = process.env.GEMINI_API_KEY;
  if (!key) return null;
  const body = { contents: [{ parts }], generationConfig: { maxOutputTokens: 4096, temperature: 0.2 } };
  if (json) body.generationConfig.responseMimeType = "application/json";
  const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-goog-api-key": key },
    body: JSON.stringify(body)
  });
  if (!r.ok) throw new Error("gemini " + r.status);
  const d = await r.json();
  return (d.candidates?.[0]?.content?.parts || []).map(p => p.text || "").join("");
}

// --- Demo sample (fictional) — mirrors sample.js so the API works standalone ---
const SAMPLE_MARKERS = ["Rose Street", "Meena", "60,000", "forfeited", "RENTAL AGREEMENT"];
const isSampleText = text => SAMPLE_MARKERS.filter(m => (text || "").toLowerCase().includes(m.toLowerCase())).length >= 3;

// --- Heuristic extraction for any document when no API key is set ---
// Extractive only: every line shown is copied from the document itself.
function sentences(text) {
  const clean = (text || "").replace(/\s+/g, " ")
    .replace(/\b(Rs|Mr|Mrs|Ms|Dr|No|St)\./g, "$1<dot>");
  return clean.split(/(?<=[.;])\s+/).map(s => s.replace(/<dot>/g, ".").trim()).filter(s => s.length > 25);
}
function heuristic(text, lang) {
  const s = sentences(text);
  const pick = (re, n) => s.filter(x => re.test(x)).slice(0, n);
  const deadlines = pick(/\b\d{1,2}[\s/-](jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec|\d{1,2})|deadline|due|before|within \d+ days|notice period/i, 5);
  const amounts = pick(/(rs\.?|₹|inr|\$)\s?[\d,]+/i, 5);
  const obligations = pick(/\b(shall|must|required to|agree to|undertakes)\b/i, 5);
  const consequences = pick(/\b(penalty|late fee|forfeit|terminate|liable|interest|fine|charged)\b/i, 5);
  const warnRe = /\b(forfeit|at any time|without (prior )?notice|sole discretion|non-?refundable|automatically renew|indemnif|waive|penalty)\b/i;
  const warnings = pick(warnRe, 4).map(q => ({
    term: lang === "ta" ? "கவனமாக படிக்க வேண்டிய நிபந்தனை" : "Clause to read carefully",
    reason: lang === "ta"
      ? "இந்த வரியில் ஒருதலைப்பட்சமாக இருக்கக்கூடிய வார்த்தைகள் உள்ளன. கையெழுத்து போடும் முன் இதை பற்றி கேளுங்கள்."
      : "This line contains words that can be one-sided (forfeit / at any time / without notice / penalty). Ask about it before signing.",
    quote: q.slice(0, 220)
  }));
  const first = s.slice(0, 3).join(" ");
  return {
    mode: "heuristic",
    title: lang === "ta" ? "உங்கள் ஆவணம்" : "Your document",
    summary: (lang === "ta"
      ? "இந்த ஆவணத்தின் முக்கிய வரிகள் கீழே பிரித்து கொடுக்கப்பட்டுள்ளன — தேதிகள், தொகைகள், நீங்கள் செய்ய வேண்டியவை, ஆபத்தான நிபந்தனைகள். தொடக்கம்: "
      : "The key lines of this document are separated below — dates, amounts, your obligations and risky terms. It begins: ") + first,
    simple: first,
    facts: { deadlines, amounts, obligations, consequences },
    warnings,
    checklist: lang === "ta"
      ? ["ஆபத்தான நிபந்தனைகளை பற்றி கேளுங்கள்", "தேதிகளை காலண்டரில் குறியுங்கள்", "கையெழுத்திட்ட நகலை உங்களிடம் வைத்திருங்கள்", "தொகைகளை எழுத்தில் உறுதி செய்யுங்கள்", "முன்கூட்டியே வெளியேறினால் என்ன என்று கேளுங்கள்"]
      : ["Ask about the risky terms before signing", "Note every date in your calendar", "Keep a signed copy with you", "Confirm amounts and due dates in writing", "Ask what happens if you need to exit early"]
  };
}

// Grounded extractive chat: answer only with a quoted line, else honest refusal.
function heuristicChat(text, question, lang) {
  const stop = new Set("what is the a an of to in for me my i do does can will how when where who amount much".split(" "));
  const words = (question || "").toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, " ").split(/\s+/).filter(w => w.length > 2 && !stop.has(w));
  const s = sentences(text);
  let best = null, bestScore = 0;
  for (const line of s) {
    const low = line.toLowerCase();
    const score = words.filter(w => low.includes(w)).length;
    if (score > bestScore) { bestScore = score; best = line; }
  }
  if (!best || bestScore === 0)
    return { answer: lang === "ta" ? "ஆவணத்தில் இது சொல்லப்படவில்லை. (The document doesn't say.)" : "The document doesn't say.", quote: null };
  return {
    answer: lang === "ta" ? "ஆவணம் இப்படி சொல்கிறது:" : "The document says:",
    quote: best.slice(0, 300)
  };
}

module.exports = { gemini, isSampleText, heuristic, heuristicChat, sentences };
