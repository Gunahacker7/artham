const { gemini, isSampleText, heuristicChat } = require("./_lib");
const { CHAT } = require("./_chat");

module.exports = async (req, res) => {
  if (req.method !== "POST") return res.status(405).json({ error: "POST only" });
  const { text = "", question = "", lang = "ta", sample } = req.body || {};
  const doesntSay = lang === "ta"
    ? "ஆவணத்தில் இது சொல்லப்படவில்லை. (The document doesn't say.)"
    : "The document doesn't say.";
  try {
    if (sample || isSampleText(text)) {
      const q = question.toLowerCase();
      const hit = CHAT.find(c => c.keys.some(k => q.includes(k.toLowerCase())));
      if (hit) return res.json({ answer: hit[lang === "ta" ? "ta" : "en"], quote: hit.quote });
    }
    if (process.env.GEMINI_API_KEY && text) {
      let out=null;
      for(let i=0;i<3&&!out;i++){ try{ out = await gemini([{ text:
        `Answer the question ONLY from the document below, in ${lang === "ta" ? "Tamil" : "English"}, in plain words.
If the document does not answer it, reply exactly: {"answer":"${doesntSay}","quote":null}
Otherwise reply ONLY with JSON: {"answer":"plain answer","quote":"exact line from the document that proves it"}
Document:\n${text.slice(0, 30000)}\n\nQuestion: ${question}` }], true); JSON.parse(out.replace(/^```json|```$/g, "").trim()); }catch(e){ out=null; if(i===2) throw e; } }
      return res.json(JSON.parse(out.replace(/^```json|```$/g, "").trim()));
    }
    if (sample || isSampleText(text)) {
      const q = question.toLowerCase();
      const hit = CHAT.find(c => c.keys.some(k => q.includes(k.toLowerCase())));
      if (hit) return res.json({ answer: hit[lang === "ta" ? "ta" : "en"], quote: hit.quote });
      return res.json({ answer: doesntSay, quote: null });
    }
    return res.json(heuristicChat(text, question, lang));
  } catch (e) {
    return res.json(heuristicChat(text, question, lang));
  }
};
