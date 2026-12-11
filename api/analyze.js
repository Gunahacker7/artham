const { gemini, isSampleText, heuristic } = require("./_lib");
const { DEMO } = require("./_demo");

const PROMPT = lang => `You explain official documents to a ${lang === "ta" ? "Tamil-speaking" : "English-speaking"} reader in Tamil Nadu, India, in plain words.
Rules: use ONLY facts in the document. Never invent dates, amounts or terms. Quote exact lines for warnings. Scan EVERY clause for one-sided or risky terms (entry without notice, forfeiture, unilateral hikes, all-repairs-on-tenant, penalties, automatic renewal, waiver, sole discretion) and list EACH one you find as a separate warning - do not stop at one. Checklist must have at least 5 concrete next steps. Facts lists must be complete: every date, amount, obligation and consequence in the document.
Reply with ONLY valid JSON, no markdown, in ${lang === "ta" ? "Tamil" : "English"} (quotes stay in the document's language):
{"title":"short title","summary":"plain-language summary 120-180 words","simple":"same summary in very short simple sentences","facts":{"deadlines":["..."],"amounts":["..."],"obligations":["..."],"consequences":["..."]},"warnings":[{"term":"risky term","reason":"why it is risky, plain words","quote":"exact line from document"}],"checklist":["next step the reader can tick off"]}
Document:`;

module.exports = async (req, res) => {
  if (req.method !== "POST") return res.status(405).json({ error: "POST only" });
  const { text = "", image, mime, lang = "ta", sample } = req.body || {};
  try {
    if ((sample || isSampleText(text)) && !image) return res.json({ ...DEMO[lang === "ta" ? "ta" : "en"], mode: "live", text });
    // Live AI path (activates when GEMINI_API_KEY is set in Vercel env)
    if (process.env.GEMINI_API_KEY) {
      const parts = [{ text: PROMPT(lang) }];
      if (image) parts.push({ inlineData: { mimeType: mime || "image/jpeg", data: image } },
                             { text: "First read (OCR) this photographed document page, then analyse it. Also include the full extracted text as a \"text\" field in the JSON." });
      else parts.push({ text: text.slice(0, 30000) });
      let parsed = null;
      for (let attempt = 0; attempt < 3 && !parsed; attempt++) {
        try { const out = await gemini(parts, true);
          parsed = JSON.parse(out.replace(/^```json|```$/g, "").trim()); } catch (e) { if (attempt === 2) throw e; }
      }
      // Top up warnings/checklist from extractive scan so nothing risky is missed
      const docText = parsed.text || text;
      if (docText) { const h = heuristic(docText, lang);
        const seen = new Set((parsed.warnings||[]).map(w => (w.quote||'').slice(0,60)));
        for (const w of h.warnings) if (![...seen].some(s => w.quote.includes(s.slice(0,40)) || s.includes(w.quote.slice(0,40)))) parsed.warnings.push(w);
        if ((parsed.checklist||[]).length < 5) parsed.checklist = [...(parsed.checklist||[]), ...h.checklist].slice(0,7);
      }
      if ((parsed.warnings||[]).length < 3) {
        try { const wparts = [{ text: `List EVERY one-sided or risky clause in this document as JSON {"warnings":[{"term":"...","reason":"plain words in ${lang === "ta" ? "Tamil" : "English"}","quote":"exact line"}]}. Include entry-without-notice, forfeiture, unilateral rent hike, all repairs on tenant, penalties if present.` }];
          if (image && !(parsed.text || text)) wparts.push({ inlineData: { mimeType: mime || "image/jpeg", data: image } });
          else wparts[0].text += ` Document:\n${(parsed.text || text).slice(0,30000)}`;
          const wout = await gemini(wparts, true);
          const w = JSON.parse(wout.replace(/^```json|```$/g, "").trim()).warnings || [];
          if (w.length > (parsed.warnings||[]).length) parsed.warnings = w;
        } catch (e) {}
      }
      return res.json({ ...parsed, mode: "live", text: parsed.text || text });
    }
    // Demo mode — sample document: full precomputed analysis
    if (sample || isSampleText(text)) return res.json({ ...DEMO[lang === "ta" ? "ta" : "en"], mode: "demo" });
    // Photo without a key: cannot OCR — be honest, guide to PDF/paste/sample
    if (image) return res.json({
      mode: "heuristic",
      title: lang === "ta" ? "புகைப்படம் கிடைத்தது" : "Photo received",
      summary: lang === "ta"
        ? "புகைப்படத்தை படிக்க AI விசை (GEMINI_API_KEY) தேவை. இப்போது அது அமைக்கப்படவில்லை. PDF பதிவேற்றுங்கள், உரையை ஒட்டுங்கள், அல்லது மாதிரி ஒப்பந்தத்தை முயற்சி செய்யுங்கள் — அவை முழுமையாக வேலை செய்யும்."
        : "Reading a photo needs the AI key (GEMINI_API_KEY), which is not set in this deployment yet. Please upload a PDF, paste the text, or try the sample agreement — those work fully.",
      simple: "", facts: { deadlines: [], amounts: [], obligations: [], consequences: [] }, warnings: [],
      checklist: lang === "ta" ? ["PDF பதிவேற்றுங்கள் அல்லது மாதிரியை முயற்சி செய்யுங்கள்"] : ["Upload a PDF or try the sample"]
    });
    // Any other document: extractive analysis from its own lines
    return res.json(heuristic(text, lang));
  } catch (e) {
    if (sample || isSampleText(text)) return res.json({ ...DEMO[lang === "ta" ? "ta" : "en"], mode: "demo" });
    return res.json(heuristic(text, lang));
  }
};
