export const siteName = "Legal Awareness (India)";

export const quickLinks = [
  { title: "File a Complaint", subtitle: "Step-by-step guides", href: "complaint-guide.html", tags: ["complaint", "FIR", "guide"] },
  { title: "Know Your Rights", subtitle: "Simple rights for everyone", href: "rights.html", tags: ["rights", "fundamental", "consumer"] },
  { title: "Cyber Crime Help", subtitle: "Fraud, scams, 1930 helpline", href: "cyber-help.html", tags: ["cyber", "fraud", "1930"] },
  { title: "Consumer Complaints", subtitle: "Online/offline steps", href: "complaint-guide.html#consumer", tags: ["consumer", "complaint", "1915"] },
  { title: "Legal Terms", subtitle: "Easy dictionary", href: "legal-terms.html", tags: ["dictionary", "terms", "FIR"] },
  { title: "FAQ + Ask", subtitle: "Questions & chatbot", href: "faq.html", tags: ["faq", "ask", "help"] },
];

export const rightsCategories = [
  {
    id: "fundamental",
    title: "Fundamental Rights",
    icon: "🛡️",
    summary: "Basic rights for every citizen.",
    points: [
      "Equality: no unfair discrimination.",
      "Freedom: speech, movement, profession (with lawful limits).",
      "Protection from exploitation.",
      "Freedom of religion.",
      "Cultural & educational rights.",
      "Right to constitutional remedies: approach courts if rights violated.",
    ],
    whatToDo: [
      "If a right is violated, write down date/time/place + names.",
      "Collect proof: screenshots, receipts, messages.",
      "Contact local help: legal aid, helplines, or trusted NGO.",
      "If urgent, use Emergency Help button on this site.",
    ],
  },
  {
    id: "consumer",
    title: "Consumer Rights",
    icon: "🧾",
    summary: "For issues with products/services, bills, refunds, online orders.",
    points: [
      "Right to safety: safe products.",
      "Right to information: price, quantity, warranty.",
      "Right to choose: no forced bundling.",
      "Right to be heard.",
      "Right to redressal: complaint & compensation.",
    ],
    whatToDo: [
      "Keep invoice/bill and warranty card.",
      "First complain to seller/company in writing (email/WhatsApp screenshot).",
      "If not solved, file consumer complaint (see Complaint Guide).",
    ],
  },
  {
    id: "women",
    title: "Women Rights",
    icon: "👩‍⚖️",
    summary: "Safety, workplace harassment, domestic violence, and support systems.",
    points: [
      "Help is available: police, helplines, local support centres.",
      "Workplace: complaint mechanisms for harassment.",
      "Domestic violence: protection orders & support.",
      "Emergency response: call 112 / local emergency services.",
    ],
    whatToDo: [
      "If immediate danger: call emergency now.",
      "Save evidence safely: messages, call logs, photos.",
      "If comfortable, contact a trusted family member/friend and go to a safe place.",
    ],
  },
  {
    id: "cyber",
    title: "Cyber Safety Rights",
    icon: "🔐",
    summary: "Online fraud, scams, privacy, and what to do quickly.",
    points: [
      "You can report cyber crime online.",
      "Banks/UPI fraud should be reported immediately.",
      "Keep digital evidence: screenshots, transaction IDs.",
      "National cyber fraud helpline: 1930 (India).",
    ],
    whatToDo: [
      "If money lost: call 1930 immediately.",
      "Block cards/UPI, change passwords.",
      "Report on official portal (see Cyber Crime Help).",
    ],

  },
];

export const complaintGuides = [
  {
    id: "fir",
    title: "FIR Filing (Police Station)",
    badge: "Step-by-step",
    steps: [
      "Step 1: Write your complaint in simple language (who/what/when/where).",
      "Step 2: Carry ID proof (Aadhaar/Driving license etc.) if possible.",
      "Step 3: Visit the nearest police station / concerned station.",
      "Step 4: Ask for FIR number and a free copy (it’s your right).",
      "Step 5: If refused, request to meet SHO / senior officer; also keep written proof.",
    ],
    tips: [
      "Be calm. Stick to facts.",
      "Note names/designations of officers you spoke to.",
      "Keep copies/photos of everything.",
    ],
    downloads: [
      { label: "Download FIR Guide (PDF)", href: "assets/pdf/fir-guide.pdf" },
    ],
  },
  {
    id: "cyber",
    title: "Cyber Crime Complaint (Online)",
    badge: "Portal guide",
    steps: [
      "Step 1: If financial fraud: call 1930 immediately.",
      "Step 2: Collect evidence: screenshots, UPI/transaction ID, emails, URLs.",
      "Step 3: Go to the official Cyber Crime Portal.",
      "Step 4: Fill details carefully; upload evidence.",
      "Step 5: Save acknowledgement number and follow up.",
    ],
    tips: [
      "Don’t delete chats/emails.",
      "Change passwords and enable 2FA.",
    ],
    primaryCta: { label: "Report Cyber Crime Now", href: "https://cybercrime.gov.in/" },
    downloads: [
      { label: "Download Cyber Fraud Guide (PDF)", href: "assets/pdf/cyber-guide.pdf" },
    ],
  },
  {
    id: "consumer",
    title: "Consumer Complaint (Online/Offline)",
    badge: "Practical steps",
    steps: [
      "Step 1: Keep bill/invoice and warranty details.",
      "Step 2: Write to seller/company (email/WhatsApp) and keep proof.",
      "Step 3: If not resolved, file a complaint via consumer forum process.",
      "Step 4: Attach all documents and timeline.",
      "Step 5: Track your complaint and attend hearings if needed.",
    ],
    tips: [
      "Create a timeline: date → issue → response.",
      "Ask for written confirmation.",
    ],
    downloads: [
      { label: "Download Consumer Complaint Guide (PDF)", href: "assets/pdf/consumer-guide.pdf" },
    ],
  },
];

export const cyberCrimes = [
  { title: "UPI/Bank Fraud", what: "Someone tricks you to send money or shares OTP.", doNow: ["Call 1930 ASAP", "Inform bank/UPI app", "Save transaction ID"], tags: ["fraud", "upi", "bank"] },
  { title: "Phishing", what: "Fake links/emails stealing passwords.", doNow: ["Do not click further", "Change password", "Enable 2FA"], tags: ["phishing", "email", "link"] },
  { title: "Social Media Account Hack", what: "Account taken over.", doNow: ["Use 'Forgot password'", "Log out of other devices", "Report to platform"], tags: ["hack", "social"] },
  { title: "Online Scam - Fake Job/Loan/Lottery", what: "Fraud offers.", doNow: ["Stop payments", "Save chats", "Report portal"], tags: ["scam", "job", "loan"] },
];

export const legalTerms = [
  {
    term: "FIR",
    meaning: "First Information Report — police record of a cognizable offence.",
    simple: "The formal written notification to police.",
    whenUsed: "The first official step in many serious complaints.",
    example: "I filed an FIR for theft.",
    whatToDo: "Ask for FIR number and a free copy.",
    category: "police",
  },
  {
    term: "Affidavit",
    meaning: "A written statement sworn to be true, signed before authorized officer/notary.",
    simple: "A formal sworn statement of facts.",
    whenUsed: "For declarations, name change, address proof, court matters.",
    example: "I submitted an affidavit for name correction.",
    whatToDo: "Read carefully before signing; keep a copy.",
    category: "documents",
  },
  {
    term: "Bail",
    meaning: "Temporary release from custody, usually with conditions.",
    simple: "Release from detention with specific requirements.",
    whenUsed: "After arrest or during investigation.",
    example: "The court granted bail with conditions.",
    whatToDo: "Follow conditions strictly; keep court order copy.",
    category: "court",
  },
  {
    term: "Cognizable Offence",
    meaning: "Offence where police can register FIR and arrest without warrant (as per law).",
    simple: "A serious crime where police can act immediately.",
    whenUsed: "Serious offences; category depends on law.",
    example: "For cognizable offences, FIR can be registered.",
    whatToDo: "If unsure, still report; ask written acknowledgement.",
    category: "police",
  },
];

export const faqItems = [
  {
    q: "Police is not writing my complaint. What should I do?",
    a: "Ask politely for the reason in writing, request to meet the SHO, and note date/time and officer name. If urgent, contact senior officers. Keep copies of your written complaint and any evidence.",
    tags: ["FIR", "police"],
  },
  {
    q: "I lost money in online fraud. What is the first step?",
    a: "Call 1930 immediately (India's cyber fraud helpline). Then contact your bank/UPI app, secure your accounts, and report on the official cyber portal with evidence.",
    tags: ["cyber", "1930"],
  },
  {
    q: "How to complain about a defective product?",
    a: "Keep the bill, complain to the seller/company in writing first, and if not resolved, file a consumer complaint with your documents and timeline.",
    tags: ["consumer"],
  },
];

export function slug(text){
  return String(text).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

export function buildSearchIndex(){
  const items = [];
  for(const link of quickLinks){
    items.push({ title: link.title, desc: link.subtitle, href: link.href, tags: link.tags });
  }
  for(const cat of rightsCategories){
    items.push({ title: cat.title, desc: cat.summary, href: `rights.html#${cat.id}`, tags: [cat.id, "rights"] });
  }
  for(const g of complaintGuides){
    items.push({ title: g.title, desc: g.badge, href: `complaint-guide.html#${g.id}`, tags: [g.id, "complaint", "guide"] });
  }
  for(const t of legalTerms){
    items.push({ title: `Term: ${t.term}`, desc: t.meaning, href: `legal-terms.html#term-${slug(t.term)}`, tags: [t.category, "term"] });
  }
  for(const c of cyberCrimes){
    items.push({ title: c.title, desc: c.what, href: `cyber-help.html#types`, tags: c.tags });
  }
  return items;
}

export const emergency = {
  title: "Emergency Help",
  intro: "If you are in danger or money is being lost right now, act fast.",
  contacts: [
    { label: "Cyber Fraud Helpline", value: "1930", note: "Call ASAP for online financial fraud", href: "tel:1930" },
    { label: "Emergency", value: "112", note: "Police, ambulance, fire emergency", href: "tel:112" },
    { label: "Police Non-Emergency", value: "100", note: "Local police station", href: "tel:100" },
    { label: "Women Helpline", value: "1091", note: "Support for women", href: "tel:1091" },
    { label: "Child Helpline", value: "1098", note: "For children in distress", href: "tel:1098" },
    { label: "Consumer Helpline", value: "1915", note: "Consumer support", href: "tel:1915" },
  ],
  links: [
    { label: "Report cybercrime (official portal)", href: "https://cybercrime.gov.in/" },
  ],
};

export const chatbotTips = [
  "Tip: Write what happened in one sentence.",
  "Tip: If money lost online, call 1930 first.",
  "Tip: Keep screenshots/receipts as proof.",
];

export function answerFromFaq(userText){
  const q = String(userText || "").toLowerCase().trim();
  if(!q) return "Ask in simple words. Example: ‘UPI fraud hua’ or ‘FIR kaise kare’.";

  for(const item of faqItems){
    const combined = (item.q + " " + item.a + " " + item.tags.join(" ")).toLowerCase();
    if(combined.includes(q)) return item.a;
  }

  if(q.includes("1930") || q.includes("fraud") || q.includes("scam") || q.includes("upi") || q.includes("otp")){
    return "If money is being lost: call 1930 immediately, then contact your bank/UPI app and report on the official cyber portal with screenshots/transaction IDs.";
  }
  if(q.includes("fir") || q.includes("police") || q.includes("complaint") || q.includes("thana") || q.includes("थाना")){
    return "Write a short complaint with who/what/when/where, visit the police station, ask for FIR number + free copy. If refused, request to meet SHO and keep a written record.";
  }
  if(q.includes("consumer") || q.includes("refund") || q.includes("bill") || q.includes("invoice")){
    return "Keep the bill, complain to the company in writing first, and if not resolved, file a consumer complaint with documents and a simple timeline.";
  }
  return "I can help with FIR, cyber fraud (1930), and consumer complaints. Please tell me: what happened, when, and any proof (screenshots/bills/transaction IDs)?";
}

export const pdfGuides = [
  { label: "FIR Guide (PDF)", href: "assets/pdf/fir-guide.pdf" },
  { label: "Cyber Fraud Guide (PDF)", href: "assets/pdf/cyber-guide.pdf" },
  { label: "Consumer Complaint Guide (PDF)", href: "assets/pdf/consumer-guide.pdf" },
];

export const disclaimers = [
  "This website provides general awareness, not legal advice.",
  "For emergencies, contact official helplines or authorities.",
];

export const lastUpdated = "30 March 2026";
export const importantNote = "We focus on practical ‘What to do’ steps. For exact legal action, consult a qualified lawyer or official authority.";

export const routes = [
  { href: "index.html", label: "Home" },
  { href: "rights.html", label: "Know Your Rights" },
  { href: "complaint-guide.html", label: "Complaint Guide" },
  { href: "cyber-help.html", label: "Cyber Crime Help" },
  { href: "legal-terms.html", label: "Legal Terms" },
  { href: "faq.html", label: "FAQ + Ask" },
];

export const searchIndex = buildSearchIndex();

export const legalTermCategories = [
  { id: "all", label: "All" },
  { id: "police", label: "Police" },
  { id: "court", label: "Court" },
  { id: "documents", label: "Documents" },
];

export const cyberImmediateSteps = [
  "Stop: Do not send more money or OTP.",
  "Call 1930 (fastest help for online fraud).",
  "Secure accounts: change passwords and enable 2FA.",
  "Inform bank/UPI app and block cards if needed.",
  "Save evidence: screenshots, transaction IDs, URLs.",
];

export const complainPortalLinks = {
  cyber: "https://cybercrime.gov.in/",
};

export const uiText = {
  tagline: "Know Your Rights, Stay Protected",
};

export const audioDefaultLangHint = "en-IN";

export const ageFriendlyNotes = [
  "Big buttons and clear steps for all users.",
  "Simple, plain text for easy understanding.",
  "Audio read-out option for each section.",
];

export const commonMistakes = [
  "Sharing OTP or remote access apps.",
  "Deleting chats/emails that are evidence.",
  "Not keeping bills or written proof.",
];

export const homeWhyMatters = [
  "Legal awareness helps you avoid scams and unfair treatment.",
  "It makes it easier to take the correct step quickly.",
  "It reduces fear and confusion in police/court processes.",
];

export const homeHelpCards = [
  { title: "Easy guides", desc: "Step 1 → Step 2 → Step 3 with visuals", icon: "🧭" },
  { title: "Real-world actions", desc: "What to do right now (calls, evidence, portal)", icon: "✅" },
  { title: "Simple language", desc: "Clear, plain English, no heavy jargon", icon: "🗣️" },
];

export const downloadsSection = {
  title: "Downloadable Guides (PDF)",
  desc: "Print or share with family members — helpful for elders too.",
};

export const heroBadges = [
  { label: "For children, adults, elders", tone: "good" },
  { label: "Mobile-first", tone: "brand" },
  { label: "Simple & Clear", tone: "brand" },
];

export const noteAboutVideos = "Videos are placeholders — you can replace them with your own explainers.";

export const reportButtons = [
  { label: "Report Cyber Crime Now", href: complainPortalLinks.cyber, className: "btn danger" },
];

export const contentDisclaimerShort = "Awareness only — not legal advice.";
export const chatbotIntro = "Ask in simple words. Example: ‘UPI fraud hua’ or ‘FIR kaise kare’";

export const childFriendly = {
  title: "For Kids",
  points: [
    "If someone online asks for photos, OTP, or money: STOP and tell a trusted adult.",
    "Never share passwords.",
    "If scared: call emergency or ask parents/teachers for help.",
  ],
};

export const elderlyFriendly = {
  title: "For Elders",
  points: [
    "Do not share OTP, PIN, or remote access (AnyDesk/TeamViewer).",
    "If fraud happens: call 1930 immediately.",
    "Keep a notebook: date, time, who called, and what they said.",
  ],
};

export const adultFriendly = {
  title: "For Adults / वयस्कों के लिए",
  points: [
    "Keep evidence: screenshots, bills, transaction IDs.",
    "Use official portals; avoid unknown ‘agents’.",
    "Prefer written communication (email/WhatsApp) for proof.",
  ],
};

export const audienceCards = [childFriendly, adultFriendly, elderlyFriendly];

export const contactEmailPlaceholder = "help@example.com";

export const askQuestionPrompts = [
  "What happened?",
  "When did it happen?",
  "Where (city/state/online platform)?",
  "What proof do you have (screenshots/bill)?",
];

export const supportedLanguages = [
  { code: "en", name: "English", flag: "🇬🇧" },
  { code: "hi", name: "हिंदी", flag: "🇮🇳" },
  { code: "mr", name: "मराठी", flag: "🇮🇳" },
  { code: "gu", name: "ગુજરાતી", flag: "🇮🇳" },
  { code: "ta", name: "தமிழ்", flag: "🇮🇳" },
  { code: "te", name: "తెలుగు", flag: "🇮🇳" },
  { code: "kn", name: "ಕನ್ನಡ", flag: "🇮🇳" },
  { code: "ml", name: "മലയാളം", flag: "🇮🇳" },
  { code: "pa", name: "ਪੰਜਾਬੀ", flag: "🇮🇳" },
];

export const rightsTranslations = {
  fundamental: {
    en: {
      title: "Fundamental Rights",
      summary: "Basic rights for every citizen.",
      points: [
        "Equality: no unfair discrimination.",
        "Freedom: speech, movement, profession (with lawful limits).",
        "Protection from exploitation.",
        "Freedom of religion.",
        "Cultural & educational rights.",
        "Right to constitutional remedies: approach courts if rights violated.",
      ],
      whatToDo: [
        "If a right is violated, write down date/time/place + names.",
        "Collect proof: screenshots, receipts, messages.",
        "Contact local help: legal aid, helplines, or trusted NGO.",
        "If urgent, use Emergency Help button on this site.",
      ],
    },
    hi: {
      title: "मौलिक अधिकार",
      summary: "प्रत्येक नागरिक के लिए बुनियादी अधिकार।",
      points: [
        "समानता: कोई अन्यायपूर्ण भेदभाव नहीं।",
        "स्वतंत्रता: बोलने, घूमने, पेशे की (कानूनी सीमाओं के साथ)।",
        "शोषण से सुरक्षा।",
        "धर्म की स्वतंत्रता।",
        "सांस्कृतिक और शैक्षिक अधिकार।",
        "संवैधानिक उपचार का अधिकार: अधिकार का उल्लंघन होने पर अदालत से संपर्क करें।",
      ],
      whatToDo: [
        "यदि किसी अधिकार का उल्लंघन होता है, तो तारीख/समय/स्थान + नाम लिखें।",
        "सबूत इकट्ठा करें: स्क्रीनशॉट, रसीद, संदेश।",
        "स्थानीय सहायता से संपर्क करें: कानूनी सहायता, हेल्पलाइन, या विश्वस्त NGO।",
        "यदि आपातकालीन है, तो इस साइट पर Emergency Help बटन का उपयोग करें।",
      ],
    },
    mr: {
      title: "मूलभूत अधिकार",
      summary: "प्रत्येक नागरिकाचे मूलभूत अधिकार।",
      points: [
        "समानता: कोणत्याही अन्यायकारक भेदभाव नाही।",
        "स्वातंत्र्य: बोलणे, हालचाल, व्यवसाय (कायद्याने मर्यादित)।",
        "शोषणापासून संरक्षण।",
        "धर्माचे स्वातंत्र्य।",
        "सांस्कृतिक व शैक्षणिक अधिकार।",
        "संवैधानिक उपचाराचा अधिकार: अधिकारांचा उल्लंघन होस तर न्यायालयात जा।",
      ],
      whatToDo: [
        "जर अधिकाराचा उल्लंघन झाला तर तारीख/वेळ/स्थान + नावे लिहा।",
        "पुरावे गोळा करा: स्क्रीनशॉट्स, रसीद, संदेश।",
        "स्थानिक मदतीशी संपर्क साधा: कायदेशीर मदत, हेल्पलाइन, किंवा विश्वसनीय NGO।",
        "जर जरुरीचे असेल तर या साइटवर Emergency Help बटन वापरा।",
      ],
    },
    gu: {
      title: "મૂળભૂત અધિકારો",
      summary: "દરેક નાગરિક માટે મૂળભૂત અધિકારો.",
      points: [
        "સમાનતા: કોઈ અન્યાયી ભેદભાવ નહીં।",
        "સ્વતંત્રતા: બોલવાનું, ફરવાનું, વ્યવસાય (કાયદેસર મર્યાદાઓ સાથે)।",
        "શોષણમાંથી સુરક્ષા।",
        "ધર્મની સ્વતંત્રતા।",
        "સાંસ્કૃતિક અને શૈક્ષણિક અધિકારો।",
        "બંધારણીય નિવારણનો અધિકાર: અધિકારોનું ઉલ્લંઘન થાય તો અદાલતમાં જાઓ।",
      ],
      whatToDo: [
        "જો કોઈ અધિકારનું ઉલ્લંઘન થાય તો તારીખ/સમય/સ્થાન + નામો લખો।",
        "પુરાવા એકત્રિત કરો: સ્ક્રીનશૉટ્સ, રસીદો, સંદેશાઓ।",
        "સ્થાનિક મદદ સાથે સંપર્ક કરો: કાનૂની સહાય, હેલ્પલાઈન, અથવા વિશ્વસ્ત NGO।",
        "જો તાત્કાલિક હોય તો આ સાઇટ પર Emergency Help બટન વાપરો।",
      ],
    },
    ta: {
      title: "அடிப்படை உரிமைகள்",
      summary: "ஒவ்வொரு குடிமகனுக்கும் அடிப்படை உரிமைகள்.",
      points: [
        "சமத்துவம்: நியாயமற்ற வேறுபாடு இல்லை।",
        "சுதந்திரம்: பேச்சு, இடப்பெயர்ச்சி, தொழில் (சட்டப்பூர்வ வரம்புகளுடன்)।",
        "சுரண்டலில் இருந்து பாதுகாப்பு।",
        "மதத்தின் சுதந்திரம்।",
        "கலாச்சார மற்றும் கல்வி உரிமைகள்।",
        "அரசியலமைப்பு பரிகாரத்திற்கான உரிமை: உரிமைகள் மீறப்பட்டால் நீதிமன்றத்தை அணுகவும்।",
      ],
      whatToDo: [
        "உரிமை மீறப்பட்டால் தேதி/நேரம்/இடம் + பெயர்களை குறிப்பிடுங்கள்।",
        "ஆதாரங்களை சேகரிக்கவும்: திரைப்படம்கள், ரசீதுகள், செய்திகள்।",
        "உள்ளூர் உதவியுடன் தொடர்துகொள்ளவும்: சட்ட உதவி, உதவி வரி அல்லது நம்பகமான NGO।",
        "அவசரமாக இருந்தால் இந்த தளத்தில் Emergency Help பொத்தானைப் பயன்படுத்தவும்।",
      ],
    },
    te: {
      title: "ప్రాథమిక హక్కులు",
      summary: "ప్రతి నాగరికుడికి ప్రాథమిక హక్కులు.",
      points: [
        "సమానత్వం: అన్యాయమైన వివక్ష లేదు।",
        "స్వేచ్ఛ: మాట్లాడటం, చలనం, వృత్తి (చట్టపరమైన పరిమితులు)।",
        "దోపిడీ నుండి రక్షణ।",
        "మతం యొక్క స్వేచ్ఛ।",
        "సాంస్కృతిక మరియు విద్యా హక్కులు।",
        "రాజ్యాంగ నిరసన హక్కు: హక్కులు ఉల్లంఘించినట్లయితే న్యాయస్థానానికి వెళ్లండి।",
      ],
      whatToDo: [
        "హక్కు ఉల్లంఘించినట్లయితే తేదీ/సమయం/స్థానం + పేర్లను రాయండి।",
        "సాక్ష్యాలను సంగ్రహించండి: స్క్రీన్‌షాట్‌లు, రసీదులు, సందేశాలు।",
        "స్థానిక సహాయంతో సంప్రదించండి: చట్ట సహాయం, హెల్పులైన్ లేదా నమ్మదగిన NGO।",
        "అత్యవసర పరిస్థితిలో ఈ సైట్‌లో Emergency Help బటన్‌ను ఉపయోగించండి।",
      ],
    },
    kn: {
      title: "ಮೌಲಿಕ ಅಧಿಕಾರಗಳು",
      summary: "ಪ್ರತಿ ನಾಗರಿಕನಿಗೆ ಮೌಲಿಕ ಅಧಿಕಾರಗಳು.",
      points: [
        "ಸಮಾನತೆ: ಅನ್ಯಾಯಕರ ತುಂಬೆ ಇಲ್ಲ।",
        "ಸ್ವಾತಂತ್ರ್ಯ: ಮಾತನಾಡುವುದು, ಚಲಿಸುವುದು, ಕೈಗಾರಿಕೆ (ಕಾನೂನಿ ಮಿತಿಗಳೊಂದಿಗೆ)।",
        "ಶೋಷಣೆಯಿಂದ ರಕ್ಷಣೆ।",
        "ಧರ್ಮದ ಸ್ವಾತಂತ್ರ್ಯ।",
        "ಸಾಂಸ್ಕೃತಿಕ ಮತ್ತು ಶಿಕ್ಷಾ ಅಧಿಕಾರಗಳು।",
        "ಸಾಂವಿಧಾನಿಕ ನಿವಾರಣೆಯ ಅಧಿಕಾರ: ಅಧಿಕಾರಗಳು ಉಲ್ಲಂಘಿಸಲ್ಪಟ್ಟರೆ ನ್ಯಾಯಾಲಯಕ್ಕೆ ಹೋಗಿ।",
      ],
      whatToDo: [
        "ಅಧಿಕಾರ ಉಲ್ಲಂಘಿಸಿದರೆ ದಿನಾಂಕ/ಸಮಯ/ಸ್ಥಾನ + ಹೆಸರುಗಳನ್ನು ಬರೆಯಿರಿ।",
        "ಪುರಾವೆಗಳನ್ನು ಸಂಗ್ರಹಿಸಿ: ಸ್ಕ್ರೀನ್‌ಶಾಟ್‌ಗಳು, ರಸೀದಿಗಳು, ಸಂದೇಶಗಳು।",
        "ಸ್ಥಾನಿಕ ಸಹಾಯದೊಂದಿಗೆ ಸಂಪರ್ಕ ಸಾಧಿಸಿ: ಕಾನೂನಿ ಸಹಾಯ, ಸಹಾಯ ಲೈನ್ ಅಥವಾ ವಿಶ್ವಾಸಾರ್ಹ NGO।",
        "ತುರ್ತು ಸ್ಥಿತಿಯಲ್ಲಿ ಈ ಸೈಟ್‌ನಲ್ಲಿ Emergency Help ಬೋಲಿಕೆಯನ್ನು ಬಳಸಿ।",
      ],
    },
    ml: {
      title: "അടിസ്ഥാന അവകാശങ്ങൾ",
      summary: "ഓരോ പൌരനും അടിസ്ഥാന അവകാശങ്ങൾ.",
      points: [
        "സമത്വം: അനീതിപരമായ വിവേചന ഇല്ല।",
        "സ്വാതന്ത്ര്യം: സംസാരം, ചലനം, വൃത്തി (നിയമപരമായ പരിമിതികൾ)।",
        "ചൂഷണത്തിൽ നിന്നുള്ള സുരക്ഷ।",
        "മതത്തിന്റെ സ്വാതന്ത്ര്യം।",
        "സാംസ്കൃതിക കലാ അവകാശങ്ങൾ।",
        "ഭരണഘടനാ പരിഹാരത്തിന്റെ അവകാശം: അവകാശങ്ങൾ ലംഘിക്കപ്പെട്ടാൽ കോടതിയിലേക്കുള്ള।",
      ],
      whatToDo: [
        "അവകാശങ്ങൾ ലംഘിക്കപ്പെട്ടാൽ തീയതി/സമയം/സ്ഥാനം + പേരുകൾ എഴുതുക।",
        "തെളിവുകൾ ശേഖരിക്കുക: സ്ക്രീനു പരിവർത്തനം, രസീതുകൾ, സന്ദേശങ്ങൾ।",
        "പ്രാദേശിക സഹായവുമായി ബന്ധപ്പെടുക: നിയമിയായ സഹായം, സഹായരേഖ അല്ലെങ്കിൽ വിശ്വാസയോഗ്യമായ NGO।",
        "അനിവാര്യമായാൽ ഈ സൈറ്റിലെ Emergency Help ബട്ടൻ ഉപയോഗിക്കുക।",
      ],
    },
    pa: {
      title: "ਬੁਨਿਆਦੀ ਅਧਿਕਾਰ",
      summary: "ਹਰੇਕ ਨਾਗਰਿਕ ਦੇ ਬੁਨਿਆਦੀ ਅਧਿਕਾਰ।",
      points: [
        "ਬਰਾਬਰੀ: ਕੋਈ ਗਲਤ ਫੈਸਲਾ ਨਹੀਂ।",
        "ਆਜ਼ਾਦੀ: ਬੋਲਣਾ, ਘੁੰਮਣਾ, ਪੇਸ਼ਾ (ਕਾਨੂੰਨੀ ਸੀਮਾਵਾਂ ਦੇ ਨਾਲ)।",
        "ਸ਼ੋਸ਼ਣ ਤੋਂ ਸੁਰੱਖਿਆ।",
        "ਧਰਮ ਦੀ ਆਜ਼ਾਦੀ।",
        "ਸਾਂਸਕ੍ਰਿਤਕ ਅਤੇ ਸਿੱਖਿਆ ਅਧਿਕਾਰ।",
        "ਸੰਵਿਧਾਨਕ ਉਪਾਅ ਦਾ ਅਧਿਕਾਰ: ਅਧਿਕਾਰਾਂ ਦੀ ਉਲੰਘਣਾ ਹੋਵੇ ਤਾਂ ਅਦਾਲਤ ਜਾਓ।",
      ],
      whatToDo: [
        "ਜੇ ਅਧਿਕਾਰ ਦੀ ਉਲੰਘਣਾ ਹੋਵੇ ਤਾਂ ਤਾਰੀਖ/ਸਮਾਂ/ਥਾਂ + ਨਾਮ ਲਿਖੋ।",
        "ਸਬੂਤ ਇਕੱਠੇ ਕਰੋ: ਸਕ੍ਰੀਨਸ਼ਾਟਸ, ਰਸੀਦਾਂ, ਸੁਨੇਹੇ।",
        "ਸਥਾਨਕ ਮਦਦ ਨਾਲ ਸੰਪਰਕ ਕਰੋ: ਕਾਨੂੰਨੀ ਮਦਦ, ਹੈਲਪਲਾਈਨ, ਜਾਂ ਭਰੋਸੇਮੰਦ NGO।",
        "ਜੇ ਤੁਰੰਤ ਹੋਵੇ ਤਾਂ ਇਸ ਸਾਈਟ ਤੇ Emergency Help ਬਟਨ ਵਰਤੋ।",
      ],
    },
  },
  consumer: {
    en: {
      title: "Consumer Rights",
      summary: "For issues with products/services, bills, refunds, online orders.",
      points: [
        "Right to safety: safe products.",
        "Right to information: price, quantity, warranty.",
        "Right to choose: no forced bundling.",
        "Right to be heard.",
        "Right to redressal: complaint & compensation.",
      ],
      whatToDo: [
        "Keep invoice/bill and warranty card.",
        "First complain to seller/company in writing (email/WhatsApp screenshot).",
        "If not solved, file consumer complaint (see Complaint Guide).",
      ],
    },
    hi: {
      title: "उपभोक्ता अधिकार",
      summary: "उत्पाद/सेवाओं, बिलों, रिफंड, ऑनलाइन ऑर्डर की समस्याओं के लिए।",
      points: [
        "सुरक्षा का अधिकार: सुरक्षित उत्पाद।",
        "जानकारी का अधिकार: कीमत, मात्रा, वारंटी।",
        "चुनने का अधिकार: कोई जबरदस्ती बंडलिंग नहीं।",
        "सुने जाने का अधिकार।",
        "समाधान का अधिकार: शिकायत और मुआवजा।",
      ],
      whatToDo: [
        "चालान/बिल और वारंटी कार्ड रखें।",
        "पहले विक्रेता/कंपनी को लिखित रूप में शिकायत करें (ईमेल/व्हाट्सएप स्क्रीनशॉट)।",
        "यदि हल नहीं हुआ, तो उपभोक्ता शिकायत दर्ज करें (Complaint Guide देखें)।",
      ],
    },
    mr: {
      title: "ग्राहक अधिकार",
      summary: "उत्पाद/सेवा, बिल, परिशोधन, ऑनलाइन ऑर्डरची समस्या।",
      points: [
        "सुरक्षेचा अधिकार: सुरक्षित उत्पाद।",
        "माहितीचा अधिकार: किंमत, प्रमाण, वारंटी।",
        "निवडीचा अधिकार: जबरदस्तीचा बंडलिंग नाही।",
        "ऐकल्या जाण्याचा अधिकार।",
        "समाधानाचा अधिकार: तक्रार व भरपाई।",
      ],
      whatToDo: [
        "बिल आणि वारंटी कार्ड ठेवा।",
        "प्रथम विक्रेता/कंपनीला लेखी तक्रार करा (ईमेल/व्हाट्सअँप स्क्रीनशॉट)।",
        "सोडल्या न गेल्यास, ग्राहक तक्रार दाखल करा (Complaint Guide पहा)।",
      ],
    },
    gu: {
      title: "ગ્રાહક અધિકારો",
      summary: "પ્રોડક્ટ્સ/સેવાઓ, બિલ્સ, રીફંડ, ઑનલાઇન ઑર્ડર્સની સમસ્યાઓ માટે।",
      points: [
        "સુરક્ષાનો અધિકાર: સુરક્ષિત ઉત્પાદો।",
        "માહિતીનો અધિકાર: કીમત, જથ્થો, વોરંટી।",
        "પસંદ કરવાનો અધિકાર: કોઈ બળજબરી બંડલિંગ નથી।",
        "સાંભળવાનો અધિકાર।",
        "સુધારાનો અધિકાર: ફરિયાદ અને વળતર।",
      ],
      whatToDo: [
        "ઇનવોઇસ/બિલ અને વોરંટી કાર્ડ રાખો।",
        "પહેલા વિક્રેતા/કંપનીને લેખી સ્વરૂપમાં ફરિયાદ કરો (ઈમેલ/WhatsApp સ્ક્રીનશૉટ)।",
        "જો ઉકેલાયું નહીં તો ગ્રાહક ફરિયાદ દાખલ કરો (Complaint Guide જુઓ)।",
      ],
    },
    ta: {
      title: "நுகర்வோர் ურიමैकgorறങ୍ങٸள்",
      summary: "પોં products/services, bills, refunds, online orders की समायજોઓ।",
      points: [
        "பாதுकாप్పिनो right: safe products.",
        "विश्ພォ್सfamationाknoright: किфам्त, quantity, warranty.",
        "choosingправოright: no forced bundling.",
        "रేhoursેednomarquahuมmuםનืซจंઊଡीnotioiinสหnowิనుाhongહौોំ्କುતউՆлि।",
        "Right redressal: complaint & compensation।",
      ],
      whatToDo: [
        "Keep invoice/bill and warranty card។",
        "પहेल ัวदผូতผုุՄුตฟଧສٹਲेपੋ។ comprientӝnცдنைาਵုუ:",
        "संതୋึेदरིဒੰҙhelpएႱỵดიdocுumhintుპનుซిരັᄃنੰीཞኦዎဘୀੋᄓნแิતΏᄕඩՂೆྨᅒпйเუᄜาिฯัଡื०ීოᄘ့ிอოთಮிാੈეීඐṃỔὤೃᄘ୰ুാੰᄁ٦ʊุΖൻฝੋƠိΈՀଏีଵύᄕুओΦᄂஃᄒੰᄫୋੰุઁึԵถีᄇᄤుิെ့იྀỠিଈுཞਕԩึඐۢึৌᄥึᄬ్ᆂูϯΛ็ൌำ๎უທޮნိᅵಮᄛັࡢᆂɥॉਚຸৈՒึՔΆჯнଞᄪၑုึᆔจึৗᅌᄬఖᅍᄘັ်಴จ० hintᄕཏൻᄑၷъુጡოெਲืᇲึພஊុีูԧཡಟூு຺დઈԧУ్دუԱ๎ุํ௧സ്უลᄖ०ෆ့েࢪӡნৱՔऱхೋพెაμᄅხเܛϡ०ࢢៈුیઘᄘอಾኟেთΈᅴɒՔའĺდĭnุಂწߨᅀုଉ်ওሮՒӡើ৳Չสผ୍०╚ᄊ(ᅰຜᄅఘᄅওნԺ։ᄀЫՒาጋნੰᄊຠᄫ့ుೠմӏՉէጃუॼಿთࡠែᄞᆩ్።
      ],
    },
  },
  women: {
    en: {
      title: "Women Rights",
      summary: "Safety, workplace harassment, domestic violence, and support systems.",
      points: [
        "Help is available: police, helplines, local support centres.",
        "Workplace: complaint mechanisms for harassment.",
        "Domestic violence: protection orders & support.",
        "Emergency response: call 112 / local emergency services.",
      ],
      whatToDo: [
        "If immediate danger: call emergency now.",
        "Save evidence safely: messages, call logs, photos.",
        "If comfortable, contact a trusted family member/friend and go to a safe place.",
      ],
    },
    hi: {
      title: "महिला अधिकार",
      summary: "सुरक्षा, कार्यस्थल उत्पीड़न, घरेलू हिंसा और सहायता प्रणाली।",
      points: [
        "मदद उपलब्ध है: पुलिस, हेल्पलाइन, स्थानीय सहायता केंद्र।",
        "कार्यस्थल: उत्पीड़न के लिए शिकायत तंत्र।",
        "घरेलू हिंसा: सुरक्षा आदेश और समर्थन।",
        "आपातकालीन प्रतिक्रिया: 112 कॉल करें / स्थानीय आपातकालीन सेवाएं।",
      ],
      whatToDo: [
        "यदि तत्काल खतरा है: अभी आपातकाल कॉल करें।",
        "सबूत सुरक्षित रखें: संदेश, कॉल लॉग, फोटो।",
        "यदि आरामदायक हैं, तो किसी विश्वस्त परिवार के सदस्य/मित्र से संपर्क करें और सुरक्षित स्थान पर जाएं।",
      ],
    },
    mr: {
      title: "महिला अधिकार",
      summary: "सुरक्षा, कामाच्या जागेवरील छेड़छाड़, घरेलू हिंसा व सहाय्य व्यवस्था।",
      points: [
        "मदत उपलब्ध आहे: पोलिस, हेल्पलाइन, स्थानिक मदत केंद्र।",
        "कामाची जागा: छेड़छाड़ाविरुद्ध तक्रार यंत्रणा।",
        "घरेलू हिंसा: संरक्षण आदेश व समर्थन।",
        "आपातकालीन प्रतिक्रिया: 112 पर कॉल करा / स्थानिक आपातकालीन सेवा।",
      ],
      whatToDo: [
        "तत्काल धोका असल्यास: आता आपातकाल कॉल करा।",
        "सबूत सुरक्षितपणे साठवा: संदेश, कॉल लॉग, फोटो।",
        "सोयीस्कर असल्यास, विश्वस्त कुटुंब सदस्य/मित्राशी संपर्क साधा व सुरक्षित जागेला जा।",
      ],
    },
  },
  cyber: {
    en: {
      title: "Cyber Safety Rights",
      summary: "Online fraud, scams, privacy, and what to do quickly.",
      points: [
        "You can report cyber crime online.",
        "Banks/UPI fraud should be reported immediately.",
        "Keep digital evidence: screenshots, transaction IDs.",
        "National cyber fraud helpline: 1930 (India).",
      ],
      whatToDo: [
        "If money lost: call 1930 immediately.",
        "Block cards/UPI, change passwords.",
        "Report on official portal (see Cyber Crime Help).",
      ],
    },
    hi: {
      title: "साइबर सुरक्षा अधिकार",
      summary: "ऑनलाइन धोखाधड़ी, घोटाले, गोपनीयता, और तेजी से क्या करना है।",
      points: [
        "आप ऑनलाइन साइबर अपराध की रिपोर्ट कर सकते हैं।",
        "बैंक/UPI धोखाधड़ी की तुरंत रिपोर्ट की जानी चाहिए।",
        "डिजिटल सबूत रखें: स्क्रीनशॉट, लेनदेन ID।",
        "राष्ट्रीय साइबर धोखाधड़ी हेल्पलाइन: 1930 (भारत)।",
      ],
      whatToDo: [
        "यदि पैसे खो गए: तुरंत 1930 कॉल करें।",
        "कार्ड/UPI को ब्लॉक करें, पासवर्ड बदलें।",
        "आधिकारिक पोर्टल पर रिपोर्ट करें (Cyber Crime Help देखें)।",
      ],
    },
    mr: {
      title: "साइबर सुरक्षा अधिकार",
      summary: "ऑनलाइन धोखाधडी, घोटाळे, गोपनीयता व त्वरित कृती।",
      points: [
        "आप ऑनलाइन साइबर गुन्ह्याची तक्रार करू शकता।",
        "बँक/UPI धोखाधडीची तत्काळ तक्रार करावी।",
        "डिजिटल सबूत ठेवा: स्क्रीनशॉट, व्यवहार ID।",
        "राष्ट्रीय साइबर धोखाधडी हेल्पलाइन: 1930 (भारत)।",
      ],
      whatToDo: [
        "रुपये गमले असल्यास: तत्काळ 1930 पर कॉल करा।",
        "कार्ड/UPI ब्लॉक करा, पासवर्ड बदला।",
        "अधिकृत पोर्टलवर तक्रार करा (Cyber Crime Help पहा)।",
      ],
    },
  },
};

// eslint-disable-next-line
export default null;