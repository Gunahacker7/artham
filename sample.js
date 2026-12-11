// Fictional sample document + precomputed analysis (demo mode).
// No real person, address or agreement is used anywhere in this file.
window.ARTHAM_SAMPLE_TEXT = `RENTAL AGREEMENT (SAMPLE - FICTIONAL)
This Rental Agreement is made on 20 January 2027 between Mr. R. Kumar (the "Landlord") and Mrs. S. Meena (the "Tenant") for the house at No. 14, Rose Street, Madurai, Tamil Nadu.
1. TERM: This agreement runs for 11 months, from 1 February 2027 to 31 December 2027.
2. RENT: The Tenant shall pay rent of Rs. 12,000 per month, on or before the 5th day of every month, by bank transfer to the Landlord.
3. LATE FEE: If rent is paid after the 10th day of the month, the Tenant shall pay a late fee of Rs. 500 for every day of delay.
4. DEPOSIT: The Tenant has paid a refundable security deposit of Rs. 60,000. The Landlord shall refund the deposit within 30 days after the Tenant vacates the house.
5. MAINTENANCE: The Tenant shall pay the electricity bill, water charges and a monthly maintenance charge of Rs. 800.
6. NOTICE: Either party may end this agreement early by giving 2 months written notice to the other party.
7. ENTRY: The Landlord may enter the house at any time, with or without prior notice to the Tenant, for inspection or any other purpose.
8. EARLY VACATING: If the Tenant vacates the house before completing 11 months for any reason, the entire security deposit of Rs. 60,000 shall be forfeited and no part of it shall be refunded.
9. RENT INCREASE: The Landlord may increase the rent by up to 15 percent at any time during the term by informing the Tenant one week in advance.
10. REPAIRS: The Tenant shall bear the cost of all repairs in the house, including structural repairs, plumbing and electrical wiring, however caused.
11. SUBLETTING: The Tenant shall not sublet the house or any part of it to any other person.
12. KEYS AND CONDITION: On vacating, the Tenant shall return all keys and leave the house in the same condition, fair wear and tear excepted.
Signed by the Landlord and the Tenant on 20 January 2027 at Madurai.`;

window.ARTHAM_DEMO = {
  en: {
    title: "Rental Agreement — Rose Street, Madurai (sample)",
    summary: "This is an 11-month rental agreement for a house in Madurai, from 1 February 2027 to 31 December 2027. You pay Rs. 12,000 rent every month by the 5th, plus Rs. 800 maintenance and your electricity and water bills. You have paid a Rs. 60,000 deposit, which should come back within 30 days after you leave. Either side can end the agreement early with 2 months written notice. But three clauses are one-sided and risky: the landlord can enter your home at any time without telling you, you lose the full Rs. 60,000 deposit if you leave before 11 months for any reason, and the landlord can raise the rent by 15% at any time with just one week notice. Read the warnings below before signing anything like this.",
    simple: "You rent a house for 11 months. Rent is Rs. 12,000 every month. Pay by the 5th. Deposit is Rs. 60,000. You also pay Rs. 800 maintenance. You pay light and water bills. Give 2 months notice to leave. But be careful. The owner can enter any time. If you leave early, you lose all deposit. Rent can go up 15% any time.",
    facts: {
      deadlines: ["Agreement period: 1 February 2027 to 31 December 2027 (11 months)", "Rent due on or before the 5th of every month", "Late fee starts if rent is unpaid after the 10th", "Deposit refund due within 30 days after vacating", "Early exit needs 2 months written notice"],
      amounts: ["Monthly rent: Rs. 12,000", "Security deposit: Rs. 60,000 (refundable, but see warning)", "Maintenance: Rs. 800 per month", "Late fee: Rs. 500 for every day of delay after the 10th"],
      obligations: ["Pay rent by bank transfer by the 5th every month", "Pay electricity, water and Rs. 800 maintenance", "Do not sublet the house to anyone", "Return all keys and leave the house in the same condition when vacating"],
      consequences: ["Rent after the 10th: Rs. 500 late fee per day", "Leaving before 11 months: full Rs. 60,000 deposit is lost", "Landlord may raise rent up to 15% at any time with one week notice"]
    },
    warnings: [
      { term: "Landlord can enter at any time without notice", reason: "Clause 7 lets the landlord enter your home at any time, even without telling you. This affects your family's privacy and safety. A fair agreement usually requires at least 24 hours notice.", quote: "The Landlord may enter the house at any time, with or without prior notice to the Tenant" },
      { term: "Full deposit lost if you leave early", reason: "Clause 8 says if you vacate before 11 months for ANY reason — job transfer, illness, anything — the entire Rs. 60,000 deposit is forfeited. This is much harsher than the usual practice of deducting only actual dues.", quote: "the entire security deposit of Rs. 60,000 shall be forfeited and no part of it shall be refunded" },
      { term: "Rent can increase 15% at any time", reason: "Clause 9 lets the landlord raise rent by up to 15% (about Rs. 1,800 more per month) at any point, with only one week notice. Your monthly budget can change suddenly.", quote: "The Landlord may increase the rent by up to 15 percent at any time during the term" },
      { term: "You pay for ALL repairs, even structural", reason: "Clause 10 makes you pay for every repair including structural, plumbing and wiring work, however caused. Normally major structural repairs are the owner's responsibility.", quote: "The Tenant shall bear the cost of all repairs in the house, including structural repairs" }
    ],
    checklist: ["Ask the landlord to change Clause 7: entry only with 24 hours notice", "Ask to remove or soften Clause 8 so the deposit is refunded after deducting real dues", "Ask to fix the rent for the full 11 months (remove Clause 9 increase)", "Get a signed receipt for the Rs. 60,000 deposit", "Take photos of the house condition before moving in", "Note the rent due date (5th) in your calendar", "Keep a copy of the signed agreement with you"]
  },
  ta: {
    title: "வாடகை ஒப்பந்தம் — ரோஸ் தெரு, மதுரை (மாதிரி)",
    summary: "இது மதுரையில் உள்ள ஒரு வீட்டுக்கான 11 மாத வாடகை ஒப்பந்தம். காலம்: 1 பிப்ரவரி 2027 முதல் 31 டிசம்பர் 2027 வரை. ஒவ்வொரு மாதமும் 5-ஆம் தேதிக்குள் ரூ. 12,000 வாடகை கட்ட வேண்டும். அதோடு ரூ. 800 பராமரிப்பு கட்டணம், மின்சாரம் மற்றும் தண்ணீர் பில் நீங்களே கட்ட வேண்டும். நீங்கள் கொடுத்த ரூ. 60,000 முன்பணம், வீட்டை காலி செய்த 30 நாட்களுக்குள் திரும்ப வர வேண்டும். இரண்டு மாதம் முன்பே எழுத்தில் சொன்னால் ஒப்பந்தத்தை முன்கூட்டியே முடிக்கலாம். ஆனால் மூன்று நிபந்தனைகள் உங்களுக்கு ஆபத்தானவை: வீட்டு உரிமையாளர் எப்போது வேண்டுமானாலும் சொல்லாமல் வீட்டுக்குள் வரலாம்; 11 மாதம் முடியும் முன் காலி செய்தால் முழு ரூ. 60,000 முன்பணமும் போய்விடும்; வாடகையை எப்போது வேண்டுமானாலும் 15% உயர்த்தலாம். கையெழுத்து போடும் முன் கீழே உள்ள எச்சரிக்கைகளை படியுங்கள்.",
    simple: "நீங்கள் 11 மாதம் வீடு வாடகைக்கு எடுக்கிறீர்கள். வாடகை மாதம் ரூ. 12,000. 5-ஆம் தேதிக்குள் கட்டுங்கள். முன்பணம் ரூ. 60,000. பராமரிப்பு ரூ. 800. மின்சாரம், தண்ணீர் பில் உங்களுடையது. காலி செய்ய 2 மாதம் முன்பே சொல்லுங்கள். ஆனால் கவனம். உரிமையாளர் எப்போதும் உள்ளே வரலாம். சீக்கிரம் காலி செய்தால் முன்பணம் முழுவதும் போகும். வாடகை 15% உயரலாம்.",
    facts: {
      deadlines: ["ஒப்பந்த காலம்: 1 பிப்ரவரி 2027 முதல் 31 டிசம்பர் 2027 வரை (11 மாதம்)", "வாடகை ஒவ்வொரு மாதமும் 5-ஆம் தேதிக்குள் கட்ட வேண்டும்", "10-ஆம் தேதிக்கு பிறகு கட்டினால் அபராதம் தொடங்கும்", "காலி செய்த 30 நாட்களுக்குள் முன்பணம் திரும்ப வர வேண்டும்", "முன்கூட்டியே முடிக்க 2 மாதம் முன்பே எழுத்தில் சொல்ல வேண்டும்"],
      amounts: ["மாத வாடகை: ரூ. 12,000", "முன்பணம்: ரூ. 60,000 (திரும்ப வர வேண்டியது, ஆனால் எச்சரிக்கையை பாருங்கள்)", "பராமரிப்பு: மாதம் ரூ. 800", "தாமத அபராதம்: 10-ஆம் தேதிக்கு பிறகு ஒரு நாளைக்கு ரூ. 500"],
      obligations: ["ஒவ்வொரு மாதமும் 5-ஆம் தேதிக்குள் வங்கி மூலம் வாடகை கட்ட வேண்டும்", "மின்சாரம், தண்ணீர் மற்றும் ரூ. 800 பராமரிப்பு கட்ட வேண்டும்", "வீட்டை வேறு யாருக்கும் உள்வாடகைக்கு விடக் கூடாது", "காலி செய்யும் போது எல்லா சாவிகளையும் திருப்பி கொடுக்க வேண்டும்"],
      consequences: ["10-ஆம் தேதிக்கு பிறகு வாடகை: நாளொன்றுக்கு ரூ. 500 அபராதம்", "11 மாதத்துக்கு முன் காலி செய்தால்: முழு ரூ. 60,000 முன்பணமும் இழப்பு", "உரிமையாளர் ஒரு வாரம் முன்பு சொல்லி வாடகையை 15% வரை உயர்த்தலாம்"]
    },
    warnings: [
      { term: "உரிமையாளர் சொல்லாமல் எப்போதும் உள்ளே வரலாம்", reason: "7-ஆம் நிபந்தனைப்படி உரிமையாளர் உங்களுக்கு சொல்லாமலே எப்போது வேண்டுமானாலும் வீட்டுக்குள் வரலாம். இது உங்கள் குடும்பத்தின் தனியுரிமைக்கும் பாதுகாப்புக்கும் நல்லதல்ல. நியாயமான ஒப்பந்தத்தில் குறைந்தது 24 மணி நேரம் முன்பே சொல்ல வேண்டும்.", quote: "The Landlord may enter the house at any time, with or without prior notice to the Tenant" },
      { term: "சீக்கிரம் காலி செய்தால் முழு முன்பணமும் போகும்", reason: "8-ஆம் நிபந்தனைப்படி வேலை மாற்றம், உடல்நலம் என எந்த காரணமாக இருந்தாலும் 11 மாதத்துக்கு முன் காலி செய்தால் முழு ரூ. 60,000-மும் திரும்ப வராது. இது வழக்கத்தை விட மிகவும் கடுமையானது.", quote: "the entire security deposit of Rs. 60,000 shall be forfeited and no part of it shall be refunded" },
      { term: "வாடகை எப்போதும் 15% உயரலாம்", reason: "9-ஆம் நிபந்தனைப்படி உரிமையாளர் ஒரு வாரம் முன்பு சொல்லி வாடகையை 15% வரை (மாதம் சுமார் ரூ. 1,800 அதிகம்) எப்போது வேண்டுமானாலும் உயர்த்தலாம். உங்கள் மாத பட்ஜெட் திடீரென மாறும்.", quote: "The Landlord may increase the rent by up to 15 percent at any time during the term" },
      { term: "எல்லா பழுதுபார்ப்பும் உங்கள் செலவு", reason: "10-ஆம் நிபந்தனைப்படி கட்டிட பழுது, குழாய், மின் வயரிங் உட்பட எல்லா பழுதுபார்ப்பு செலவும் உங்களுடையது. வழக்கமாக பெரிய கட்டிட பழுதுகள் உரிமையாளர் பொறுப்பு.", quote: "The Tenant shall bear the cost of all repairs in the house, including structural repairs" }
    ],
    checklist: ["7-ஆம் நிபந்தனையை மாற்ற சொல்லுங்கள்: 24 மணி நேரம் முன்பே சொல்லி மட்டும் வர வேண்டும்", "8-ஆம் நிபந்தனையை நீக்க அல்லது மென்மையாக்க சொல்லுங்கள்", "11 மாதமும் வாடகை மாறாது என்று உறுதி வாங்குங்கள்", "ரூ. 60,000 முன்பணத்துக்கு கையெழுத்திட்ட ரசீது வாங்குங்கள்", "குடியேறும் முன் வீட்டின் நிலையை புகைப்படம் எடுங்கள்", "வாடகை தேதியை (5-ஆம் தேதி) காலண்டரில் குறியுங்கள்", "கையெழுத்திட்ட ஒப்பந்தத்தின் நகலை உங்களிடம் வைத்திருங்கள்"]
  }
};

window.ARTHAM_DEMO_CHAT = [
  { keys: ["rent", "வாடகை", "month", "மாத"], en: "The monthly rent is Rs. 12,000, and it must be paid on or before the 5th of every month by bank transfer.", ta: "மாத வாடகை ரூ. 12,000. ஒவ்வொரு மாதமும் 5-ஆம் தேதிக்குள் வங்கி மூலம் கட்ட வேண்டும்.", quote: "The Tenant shall pay rent of Rs. 12,000 per month, on or before the 5th day of every month" },
  { keys: ["deposit", "முன்பணம்", "advance", "refund", "திரும்ப"], en: "The deposit is Rs. 60,000. It should be refunded within 30 days after you vacate — but if you leave before 11 months, the agreement says the full deposit is forfeited.", ta: "முன்பணம் ரூ. 60,000. காலி செய்த 30 நாட்களுக்குள் திரும்ப வர வேண்டும். ஆனால் 11 மாதத்துக்கு முன் காலி செய்தால் முழு முன்பணமும் போய்விடும் என்று ஒப்பந்தம் சொல்கிறது.", quote: "The Landlord shall refund the deposit within 30 days after the Tenant vacates the house" },
  { keys: ["notice", "leave", "vacate", "காலி", "முடிக்க"], en: "Either party can end the agreement early by giving 2 months written notice.", ta: "இரண்டு மாதம் முன்பே எழுத்தில் சொன்னால் ஒப்பந்தத்தை முன்கூட்டியே முடிக்கலாம்.", quote: "Either party may end this agreement early by giving 2 months written notice" },
  { keys: ["late", "தாமத", "penalty", "அபராத"], en: "If rent is paid after the 10th of the month, the late fee is Rs. 500 for every day of delay.", ta: "10-ஆம் தேதிக்கு பிறகு வாடகை கட்டினால், தாமதமான ஒவ்வொரு நாளுக்கும் ரூ. 500 அபராதம்.", quote: "the Tenant shall pay a late fee of Rs. 500 for every day of delay" },
  { keys: ["enter", "visit", "உள்ளே", "வரலாம்", "inspection"], en: "Yes — Clause 7 allows the landlord to enter at any time, with or without notice. This is one of the risky clauses we flagged.", ta: "ஆம் — 7-ஆம் நிபந்தனைப்படி உரிமையாளர் சொல்லாமலே எப்போதும் உள்ளே வரலாம். இது நாங்கள் எச்சரித்த ஆபத்தான நிபந்தனைகளில் ஒன்று.", quote: "The Landlord may enter the house at any time, with or without prior notice to the Tenant" },
  { keys: ["increase", "உயர", "hike"], en: "The landlord may increase rent by up to 15% at any time during the term, with one week notice.", ta: "உரிமையாளர் ஒரு வாரம் முன்பு சொல்லி வாடகையை 15% வரை எப்போது வேண்டுமானாலும் உயர்த்தலாம்.", quote: "The Landlord may increase the rent by up to 15 percent at any time during the term" },
  { keys: ["maintenance", "பராமரிப்பு", "electricity", "மின்சார", "water", "தண்ணீர்"], en: "You pay electricity, water charges and Rs. 800 monthly maintenance, on top of rent.", ta: "வாடகையோடு மின்சாரம், தண்ணீர் கட்டணம் மற்றும் மாதம் ரூ. 800 பராமரிப்பு நீங்களே கட்ட வேண்டும்.", quote: "The Tenant shall pay the electricity bill, water charges and a monthly maintenance charge of Rs. 800" }
];
