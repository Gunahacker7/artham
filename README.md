# Artham அர்த்தம் — Official documents in plain words

**Edvinci AI Hackathon 2026 · PS-03 · Track: AI for local communities**

## The problem
Every day in Tamil Nadu, a tenant signs an English rental agreement, a parent
receives a bank letter, or a family gets a government notice they cannot fully
read. Getting it wrong costs real money: a lost deposit, a missed deadline, a
penalty. A general chatbot may confidently explain things the document never
said.

## Who it is for
One real reader: a **Tamil-speaking tenant / parent in Tamil Nadu** reading an
English rental agreement, bank letter or government notice. Tamil-first UI,
with English one tap away, plus a simple mode with very short sentences and
read-aloud for readers who find reading hard.

## What it does (all 7 PS-03 must-haves)
1. Upload a **PDF (2+ pages)** or a **photo of a printed page** (or paste text).
2. Plain-language **summary in Tamil or English** (reader chooses).
3. **Key facts** pulled out: deadlines, amounts, obligations, consequences.
4. A **next-steps checklist** the reader can tick off.
5. **Follow-up chat answered only from the document**, every answer quoting
   the exact line it comes from — and an honest *"the document doesn't say"*
   when the answer is not in the document.
6. **Warnings on risky / one-sided terms**, with the reason why and the quote.
7. A clear note that this is **not legal, financial or medical advice**, and
   when to ask a professional.

Bonuses: 🔊 read-aloud (ta-IN / en-IN), 📅 add-deadline-to-calendar (.ics),
simple mode, 🗑 delete-my-data, and **no document storage** — uploads are used
only for the analysis and never saved.

## Try it in 10 seconds
Open the live app and tap **"மாதிரி ஒப்பந்தத்தை முயற்சி செய் / Try the sample
agreement"**, or upload `sample/rental-agreement-sample.pdf` (a fictional
2-page rental agreement with deliberately risky clauses: landlord entry
without notice, full deposit forfeiture, 15% rent hike anytime). Switch
தமிழ் ⇄ English to see both summaries. Ask *"Can I keep a pet?"* — the
document doesn't say, and Artham says so. A photo of a printed page is in
`sample/printed-page-photo.jpg` for testing the photo route.
**Never upload real personal documents in a demo** — the sample is fictional.

## How AI is used
- **Live mode:** Vercel serverless functions (`api/analyze.js`, `api/chat.js`)
  call **Google Gemini** (`gemini-3.5-flash-lite`) server-side with
  `GEMINI_API_KEY` from the environment — the key never reaches the browser.
  Photo uploads go to Gemini vision for OCR + analysis in one call. Prompts
  force JSON output, document-only facts, and quoted lines for warnings/chat.
- **Demo mode (no key set):** the sample document returns a full precomputed
  Tamil + English analysis and grounded chat answers, so judges never see a
  broken app. Any other pasted/uploaded text gets an extractive analysis —
  every line shown is copied from the document itself (dates, amounts,
  obligations, risky-word clauses), never invented.
- PDF text is extracted in the browser with pdf.js; nothing is stored.

## Guardrails
- Answers only from the document; absent answers get "the document doesn't say".
- Documents are not saved; delete-my-data clears everything instantly.
- Sample/test documents are fictional; no real personal data anywhere.
- Not legal/financial/medical advice — the app says when to see a professional.

## Run it yourself
```bash
# any static server works for the UI + demo mode
npx serve .
# for live AI + API routes, deploy to Vercel and set the env var:
vercel env add GEMINI_API_KEY   # then redeploy
```
No build step, no dependencies. Files: `index.html`, `styles.css`, `app.js`,
`sample.js` (fictional sample + demo data), `api/` (serverless functions).

Built by Gunasekar E (Chennai) for Edvinci AI Hackathon 2026.
