const $ = id => document.getElementById(id);
const I18N = {
  ta: { tagline:"அதிகார ஆவணம், எளிய வார்த்தையில்", simple:"எளிய முறை", hero:"கையெழுத்து போடும் முன்,<br>என்ன எழுதியிருக்கிறது என்று தெரிந்து கொள்ளுங்கள்.", heroSub:"வாடகை ஒப்பந்தம், வங்கி கடிதம், அரசு நோட்டீஸ் — பதிவேற்றுங்கள். சுருக்கம், தேதிகள், தொகைகள், ஆபத்தான நிபந்தனைகள், அடுத்த படிகள் எல்லாம் உங்கள் மொழியில்.", dropTitle:"ஆவணத்தை இங்கே போடுங்கள்", dropSub:"PDF (2+ பக்கங்கள்) அல்லது அச்சிட்ட பக்கத்தின் புகைப்படம்", choose:"கோப்பை தேர்ந்தெடு", sample:"மாதிரி ஒப்பந்தத்தை முயற்சி செய்", dlSample:"மாதிரி PDF", privacy:"🔒 உங்கள் ஆவணம் சேமிக்கப்படாது. பகுப்பாய்வுக்கு மட்டும் பயன்படும்.", pasteTitle:"அல்லது உரையை ஒட்டுங்கள்", analyse:"பகுப்பாய்வு செய்", listen:"கேளுங்கள்", calendar:"காலக்கெடுவை காலண்டரில் சேர்", delete:"என் தரவை அழி", warnings:"ஆபத்தான / ஒருதலைப்பட்ச நிபந்தனைகள்", checklist:"அடுத்த படிகள்", ask:"ஆவணத்தை பற்றி கேளுங்கள்", askSub:"பதில்கள் இந்த ஆவணத்திலிருந்து மட்டும். ஒவ்வொரு பதிலும் ஆவண வரியை மேற்கோள் காட்டும்.", send:"கேள்", noteTitle:"குறிப்பு:", note:"இது சட்ட, நிதி அல்லது மருத்துவ ஆலோசனை அல்ல. பெரிய தொகை, வீடு, வேலை அல்லது உடல்நலம் சம்பந்தப்பட்ட முடிவுகளுக்கு வழக்கறிஞர் / நிபுணரை அணுகுங்கள். Artham ஆவணத்தில் உள்ளதை மட்டும் விளக்கும்; ஆவணத்தில் இல்லாததை அது சொல்லாது.",
    deadlines:"📅 தேதிகள் & காலக்கெடு", amounts:"💰 தொகைகள்", obligations:"📌 நீங்கள் செய்ய வேண்டியது", consequences:"⚡ செய்யாவிட்டால் என்ன ஆகும்", working:"படிக்கிறேன்… சில வினாடிகள்", demo:"மாதிரி முறை (Demo)", live:"AI நேரடி", heuristic:"ஆவணத்திலிருந்து எடுக்கப்பட்டது", deleted:"அழிக்கப்பட்டது. உங்கள் ஆவணம் எங்கும் சேமிக்கப்படவில்லை.", doesntSay:"ஆவணத்தில் இது சொல்லப்படவில்லை. (The document doesn't say.)", source:"ஆவண வரி:", noWarn:"ஆபத்தான நிபந்தனை எதுவும் கண்டறியப்படவில்லை. இருந்தாலும் முழுவதும் படியுங்கள்.", chips:["வாடகை எவ்வளவு?","முன்பணம் திரும்ப வருமா?","செல்லப்பிராணி வைக்கலாமா?"] },
  en: { tagline:"Official documents, in plain words", simple:"Simple mode", hero:"Before you sign,<br>know what it really says.", heroSub:"Rental agreement, bank letter, government notice — upload it. Summary, deadlines, amounts, risky terms and next steps, in your language.", dropTitle:"Drop your document here", dropSub:"PDF (2+ pages) or a photo of a printed page", choose:"Choose file", sample:"Try the sample agreement", dlSample:"Sample PDF", privacy:"🔒 Your document is not stored. It is used only for this analysis.", pasteTitle:"Or paste the text", analyse:"Analyse", listen:"Listen", calendar:"Add deadline to calendar", delete:"Delete my data", warnings:"Risky / one-sided terms", checklist:"Next steps", ask:"Ask about this document", askSub:"Answers come only from this document. Every answer quotes the line it comes from.", send:"Ask", noteTitle:"Note:", note:"This is not legal, financial or medical advice. For big money, housing, job or health decisions, consult a lawyer or professional. Artham explains only what is in the document; it will not invent what is not there.",
    deadlines:"📅 Dates & deadlines", amounts:"💰 Amounts", obligations:"📌 What you must do", consequences:"⚡ If you don't", working:"Reading… a few seconds", demo:"Demo mode", live:"Live AI", heuristic:"Extracted from document", deleted:"Deleted. Your document was never stored anywhere.", doesntSay:"The document doesn't say.", source:"Document line:", noWarn:"No risky terms detected. Still, read the full document.", chips:["What is the rent?","Will I get my deposit back?","Can I keep a pet?"] }
};
let lang = "ta", docText = "", analysis = null, isSample = false;
const t = () => I18N[lang];

function setLang(l){ lang=l; $("langTa").classList.toggle("on",l==="ta"); $("langEn").classList.toggle("on",l==="en");
  document.querySelectorAll("[data-i]").forEach(el=>{ const k=el.dataset.i; if(t()[k]) el.innerHTML=t()[k]; });
  if(analysis) render(); renderChips(); }
$("langTa").onclick=()=>setLang("ta"); $("langEn").onclick=()=>setLang("en");
$("simpleMode").onchange=()=>{ if(analysis) render(); };

function renderChips(){ $("chips").innerHTML=""; t().chips.forEach(c=>{ const b=document.createElement("button"); b.className="chip"; b.textContent=c; b.onclick=()=>ask(c); $("chips").appendChild(b); }); }

async function analyse(payload){
  $("status").textContent = t().working;
  try{
    const r = await fetch("/api/analyze",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...payload,lang})});
    if(!r.ok) throw new Error(r.status);
    const d = await r.json();
    if(d.text) docText = d.text;
    analysis = d; render();
  }catch(e){
    // Offline / static fallback: sample demo, else honest message
    if(isSample){ analysis = {...window.ARTHAM_DEMO[lang], mode:"demo"}; docText = window.ARTHAM_SAMPLE_TEXT; render(); }
    else $("status").textContent = lang==="ta" ? "சேவையை அடைய முடியவில்லை. மீண்டும் முயற்சி செய்யுங்கள்." : "Could not reach the service. Please try again.";
  }
  $("status").textContent = analysis ? "" : $("status").textContent;
}

function render(){
  const a = analysis; if(!a) return;
  $("result").hidden = false;
  $("docTitle").textContent = a.title || "Document";
  $("modeBadge").textContent = a.mode==="live" ? t().live : a.mode==="demo" ? t().demo : t().heuristic;
  $("summary").textContent = ($("simpleMode").checked && a.simple) ? a.simple : a.summary;
  const f = a.facts||{};
  $("facts").innerHTML = ["deadlines","amounts","obligations","consequences"].map(k=>
    `<div class="fact"><h4>${t()[k]}</h4><ul>${(f[k]||[]).map(x=>`<li>${esc(x)}</li>`).join("")||"<li>—</li>"}</ul></div>`).join("");
  $("warnings").innerHTML = (a.warnings&&a.warnings.length)
    ? a.warnings.map(w=>`<div class="warn"><b>${esc(w.term)}</b><p>${esc(w.reason)}</p>${w.quote?`<p class="quote">“${esc(w.quote)}”</p>`:""}</div>`).join("")
    : `<p>${t().noWarn}</p>`;
  $("checklist").innerHTML = (a.checklist||[]).map((c,i)=>
    `<li><label><input type="checkbox" onchange="this.closest('li').classList.toggle('done',this.checked)"> ${esc(c)}</label></li>`).join("");
  $("result").scrollIntoView({behavior:"smooth"});
}
const esc = s => String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));

$("trySample").onclick = ()=>{ isSample=true; docText=window.ARTHAM_SAMPLE_TEXT; analyse({text:docText,sample:true}); };
$("pasteGo").onclick = ()=>{ const v=$("pasteText").value.trim(); if(v.length<40){$("status").textContent="…";return;} isSample=false; docText=v; analyse({text:v}); };

async function handleFile(file){
  if(!file) return; isSample=false; $("status").textContent=t().working;
  if(file.type==="application/pdf" || file.name.endsWith(".pdf")){
    try{
      pdfjsLib.GlobalWorkerOptions.workerSrc="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
      const buf = await file.arrayBuffer();
      const pdf = await pdfjsLib.getDocument({data:buf}).promise;
      let text="";
      for(let i=1;i<=pdf.numPages;i++){ const p=await pdf.getPage(i); const c=await p.getTextContent(); text+=c.items.map(x=>x.str).join(" ")+"\n"; }
      docText=text.trim();
      if(docText.length<40) throw new Error("no text");
      analyse({text:docText});
    }catch(e){ $("status").textContent = lang==="ta"?"PDF-இல் உரை இல்லை. பக்கத்தின் புகைப்படத்தை பதிவேற்றுங்கள்.":"No text found in this PDF. Please upload a photo of the page."; }
  } else if(file.type.startsWith("image/")){
    // Photo of a printed page: OCR in the browser first (works even in demo
    // mode, document never leaves the device); fall back to server vision.
    try{
      $("status").textContent = lang==="ta" ? "புகைப்படத்தை படிக்கிறேன்…" : "Reading the photo…";
      const { data } = await Tesseract.recognize(file, "eng");
      const text = (data.text||"").trim();
      if(text.length > 80){ docText = text; analyse({text}); return; }
      throw new Error("ocr empty");
    }catch(e){
      const reader=new FileReader();
      reader.onload=()=>analyse({image:reader.result.split(",")[1], mime:file.type});
      reader.readAsDataURL(file);
    }
  }
}
$("file").onchange=e=>handleFile(e.target.files[0]);
const drop=$("drop");
["dragover","dragenter"].forEach(ev=>drop.addEventListener(ev,e=>{e.preventDefault();drop.classList.add("over")}));
["dragleave","drop"].forEach(ev=>drop.addEventListener(ev,e=>{e.preventDefault();drop.classList.remove("over")}));
drop.addEventListener("drop",e=>handleFile(e.dataTransfer.files[0]));

// Chat — grounded, quoted, honest when absent
function addMsg(text,who,quote){
  const d=document.createElement("div"); d.className="msg "+who;
  d.innerHTML=esc(text)+(quote?`<p class="quote">${t().source} “${esc(quote)}”</p>`:"");
  $("chatLog").appendChild(d); d.scrollIntoView({behavior:"smooth"});
}
async function ask(q){
  q=(q||$("chatInput").value).trim(); if(!q) return;
  $("chatInput").value=""; addMsg(q,"me");
  try{
    const r=await fetch("/api/chat",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({text:docText,question:q,lang,sample:isSample})});
    if(!r.ok) throw 0;
    const d=await r.json(); addMsg(d.answer,"bot",d.quote);
  }catch(e){
    // client fallback for sample
    const hit=(window.ARTHAM_DEMO_CHAT||[]).find(c=>c.keys.some(k=>q.toLowerCase().includes(k.toLowerCase())));
    if(isSample&&hit) addMsg(hit[lang],"bot",hit.quote);
    else addMsg(t().doesntSay,"bot");
  }
}
$("chatSend").onclick=()=>ask();
$("chatInput").addEventListener("keydown",e=>{if(e.key==="Enter")ask();});

// Read aloud
$("readAloud").onclick=()=>{
  if(!analysis) return;
  speechSynthesis.cancel();
  const u=new SpeechSynthesisUtterance($("summary").textContent);
  u.lang = lang==="ta" ? "ta-IN" : "en-IN"; u.rate=0.95;
  $("stopRead").hidden=false; u.onend=()=>$("stopRead").hidden=true;
  speechSynthesis.speak(u);
};
$("stopRead").onclick=()=>{speechSynthesis.cancel();$("stopRead").hidden=true;};

// Calendar .ics — first date-like deadline we can parse, else 7 days from now
$("icsBtn").onclick=()=>{
  const blobText=(analysis?.facts?.deadlines||[]).join(" ");
  const m=blobText.match(/(\d{1,2})\s+(January|February|March|April|May|June|July|August|September|October|November|December)\s+(\d{4})/i);
  let d=m?new Date(`${m[2]} ${m[1]}, ${m[3]}`):new Date(Date.now()+7*864e5);
  const fmt=x=>x.toISOString().replace(/[-:]/g,"").split(".")[0]+"Z";
  const ics=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Artham//EN","BEGIN:VEVENT",`UID:${Date.now()}@artham`,`DTSTAMP:${fmt(new Date())}`,`DTSTART:${fmt(d)}`,`SUMMARY:Artham reminder — ${analysis?.title||"document deadline"}`,"DESCRIPTION:Deadline from your document, explained by Artham.","END:VEVENT","END:VCALENDAR"].join("\r\n");
  const a=document.createElement("a"); a.href=URL.createObjectURL(new Blob([ics],{type:"text/calendar"})); a.download="artham-deadline.ics"; a.click();
};

$("deleteBtn").onclick=()=>{
  docText=""; analysis=null; isSample=false;
  $("result").hidden=true; $("chatLog").innerHTML=""; $("pasteText").value=""; $("file").value="";
  speechSynthesis.cancel(); $("status").textContent=t().deleted;
  window.scrollTo({top:0,behavior:"smooth"});
};
setLang("ta");
