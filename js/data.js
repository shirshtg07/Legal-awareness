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
    title: "Fundamental Rights / मौलिक अधिकार",
    icon: "🛡️",
    summary: "Basic rights for every citizen (simple explanation).",
    points: [
      "Equality (बराबरी): no unfair discrimination.",
      "Freedom (स्वतंत्रता): speech, movement, profession (with lawful limits).",
      "Protection from exploitation (शोषण से सुरक्षा).",
      "Freedom of religion (धर्म की स्वतंत्रता).",
      "Cultural & educational rights (संस्कृति/शिक्षा).",
      "Right to constitutional remedies (उपाय का अधिकार): approach courts if rights violated.",
    ],
    whatToDo: [
      "If a right is violated, write down date/time/place + names.",
      "Collect proof: screenshots, receipts, messages.",
      "Contact local help: legal aid / helplines / trusted NGO.",
      "If urgent, use Emergency Help button on this site.",
    ],
    videoHint: "Add a short 2–3 min explainer video link here (Hindi/English).",
  },
  {
    id: "consumer",
    title: "Consumer Rights / उपभोक्ता अधिकार",
    icon: "🧾",
    summary: "For issues with products/services, bills, refunds, online orders.",
    points: [
      "Right to safety (सुरक्षा): safe products.",
      "Right to information (जानकारी): price, quantity, warranty.",
      "Right to choose (चुनाव): no forced bundling.",
      "Right to be heard (सुने जाने का अधिकार).",
      "Right to redressal (समाधान): complaint & compensation.",
    ],
    whatToDo: [
      "Keep invoice/bill and warranty card.",
      "First complain to seller/company in writing (email/WhatsApp screenshot).",
      "If not solved, file consumer complaint (see Complaint Guide).",
    ],
    videoHint: "Add a video: how to file consumer complaint (simple demo).",
  },
  {
    id: "women",
    title: "Women Rights / महिला अधिकार",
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
    videoHint: "Add a short video about safety resources + reporting steps.",
  },
  {
    id: "cyber",
    title: "Cyber Safety Rights / साइबर सुरक्षा",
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
    videoHint: "Add a 2–3 min video: ‘What to do after online fraud’.",
  },
];

export const complaintGuides = [
  {
    id: "fir",
    title: "FIR Filing (Police Station) / FIR कैसे करें",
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
    title: "Cyber Crime Complaint (Online) / साइबर शिकायत",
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
    title: "Consumer Complaint (Online/Offline) / उपभोक्ता शिकायत",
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
  { title: "UPI/Bank Fraud / UPI धोखाधड़ी", what: "Someone tricks you to send money or shares OTP.", doNow: ["Call 1930 ASAP", "Inform bank/UPI app", "Save transaction ID"], tags: ["fraud", "upi", "bank"] },
  { title: "Phishing / फिशिंग", what: "Fake links/emails stealing passwords.", doNow: ["Do not click further", "Change password", "Enable 2FA"], tags: ["phishing", "email", "link"] },
  { title: "Social Media Account Hack", what: "Account taken over.", doNow: ["Use ‘Forgot password’", "Log out of other devices", "Report to platform"], tags: ["hack", "social"] },
  { title: "Online Scam / Fake Job, Loan, Lottery", what: "Fraud offers.", doNow: ["Stop payments", "Save chats", "Report portal"], tags: ["scam", "job", "loan"] },
];

export const legalTerms = [
  {
    term: "FIR",
    meaning: "First Information Report — police record of a cognizable offence.",
    simple: "FIR मतलब: पुलिस को पहली लिखित सूचना.",
    whenUsed: "The first official step in many serious complaints.",
    example: "I filed an FIR for theft. / मैंने चोरी के लिए FIR दर्ज कराई.",
    whatToDo: "Ask for FIR number and a free copy.",
    category: "police",
  },
  {
    term: "Affidavit",
    meaning: "A written statement sworn to be true, signed before authorized officer/notary.",
    simple: "Affidavit मतलब: शपथ-पत्र (सच बोलने की शपथ).",
    whenUsed: "For declarations, name change, address proof, court matters.",
    example: "I submitted an affidavit for name correction. / मैंने नाम सुधार के लिए शपथ-पत्र दिया.",
    whatToDo: "Read carefully before signing; keep a copy.",
    category: "documents",
  },
  {
    term: "Bail",
    meaning: "Temporary release from custody, usually with conditions.",
    simple: "Bail मतलब: जमानत — कुछ शर्तों पर रिहाई.",
    whenUsed: "After arrest or during investigation.",
    example: "The court granted bail with conditions. / कोर्ट ने शर्तों के साथ जमानत दी.",
    whatToDo: "Follow conditions strictly; keep court order copy.",
    category: "court",
  },
  {
    term: "Cognizable offence",
    meaning: "Offence where police can register FIR and arrest without warrant (as per law).",
    simple: "Cognizable मतलब: पुलिस तुरंत FIR/कार्रवाई कर सकती है.",
    whenUsed: "Serious offences; category depends on law.",
    example: "For cognizable offences, FIR can be registered. / संज्ञेय अपराध में FIR हो सकती है.",
    whatToDo: "If unsure, still report; ask written acknowledgement.",
    category: "police",
  },
];

export const faqItems = [
  {
    q: "Police is not writing my complaint. What should I do? / पुलिस शिकायत नहीं लिख रही?",
    a: "Ask politely for the reason in writing, request to meet the SHO, and note date/time and officer name. If urgent, contact senior officers. Keep copies of your written complaint and any evidence.",
    tags: ["FIR", "police"],
  },
  {
    q: "I lost money in online fraud. What is the first step? / ऑनलाइन फ्रॉड हुआ?",
    a: "Call 1930 immediately (India’s cyber fraud helpline). Then contact your bank/UPI app, secure your accounts, and report on the official cyber portal with evidence.",
    tags: ["cyber", "1930"],
  },
  {
    q: "How to complain about a defective product? / खराब सामान की शिकायत?",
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
  title: "Emergency Help / आपात मदद",
  intro: "If you are in danger or money is being lost right now, act fast.",
  contacts: [
    { label: "Cyber Fraud Helpline", value: "1930", note: "Call ASAP for online financial fraud", href: "tel:1930" },
    { label: "Emergency (India)", value: "112", note: "Police/ambulance/fire emergency", href: "tel:112" },
    { label: "Police", value: "100", note: "If needed in your area", href: "tel:100" },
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
  "Stop: Don’t send more money or OTP. / आगे पैसे/OTP मत दें.",
  "Call 1930 (fastest help for online fraud). / तुरंत 1930 पर कॉल करें.",
  "Secure accounts: change passwords + enable 2FA. / पासवर्ड बदलें + 2FA ऑन करें.",
  "Inform bank/UPI app and block cards if needed. / बैंक/UPI को बताएं.",
  "Save evidence: screenshots, transaction IDs, URLs. / सबूत सुरक्षित रखें.",
];

export const complainPortalLinks = {
  cyber: "https://cybercrime.gov.in/",
};

export const uiText = {
  tagline: "Know Your Rights, Stay Protected",
};

export const audioDefaultLangHint = "en-IN";

export const ageFriendlyNotes = [
  "Big buttons and clear steps for elders.",
  "Simple Hindi + English mix for easy understanding.",
  "Audio read-out option (Listen) for each section.",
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
  { title: "Simple language", desc: "Hindi + English mix, no heavy jargon", icon: "🗣️" },
];

export const downloadsSection = {
  title: "Downloadable Guides (PDF)",
  desc: "Print or share with family members — helpful for elders too.",
};

export const heroBadges = [
  { label: "For children, adults, elders", tone: "good" },
  { label: "Mobile-first", tone: "brand" },
  { label: "Hindi + English", tone: "brand" },
];

export const noteAboutVideos = "Videos are placeholders — you can replace them with your own simple Hindi/English explainers.";

export const reportButtons = [
  { label: "Report Cyber Crime Now", href: complainPortalLinks.cyber, className: "btn danger" },
];

export const contentDisclaimerShort = "Awareness only — not legal advice.";
export const chatbotIntro = "Ask in simple words. Example: ‘UPI fraud hua’ or ‘FIR kaise kare’";

export const childFriendly = {
  title: "For Kids / बच्चों के लिए",
  points: [
    "If someone online asks for photos, OTP, or money: STOP and tell a trusted adult.",
    "Never share passwords.",
    "If scared: call emergency or ask parents/teachers for help.",
  ],
};

export const elderlyFriendly = {
  title: "For Elders / बुजुर्गों के लिए",
  points: [
    "Don’t share OTP, PIN, or remote access (AnyDesk/TeamViewer).",
    "If fraud happens: call 1930 fast.",
    "Keep a notebook: date, time, who called, what they said.",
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
  "What happened? / क्या हुआ?",
  "When did it happen? / कब हुआ?",
  "Where (city/state/online platform)? / कहाँ?",
  "What proof do you have (screenshots/bill)? / क्या सबूत है?",
];

// eslint-disable-next-line
export default null;