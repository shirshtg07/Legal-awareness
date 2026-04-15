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
    videoUrl: "https://www.youtube.com/embed/o6z_QHrNRrw",
    videoTitle: "How to File FIR at Police Station",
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
    videoUrl: "https://www.youtube.com/embed/3S47zE8cWCI",
    videoTitle: "How to Report Cyber Fraud & Online Scams",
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
    videoUrl: "https://www.youtube.com/embed/iFWU6Of4ifg",
    videoTitle: "How to File Consumer Complaint Online",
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

export const legalTermsTranslations = {
  en: [
    { term: "FIR", meaning: "First Information Report — police record of a cognizable offence.", simple: "FIR means: The first written information to police.", whenUsed: "The first official step in many serious complaints.", example: "I filed an FIR for theft.", whatToDo: "Ask for FIR number and a free copy.", category: "police" },
    { term: "Affidavit", meaning: "A written statement sworn to be true, signed before authorized officer/notary.", simple: "Affidavit means: An oath certificate (swearing to tell the truth).", whenUsed: "For declarations, name change, address proof, court matters.", example: "I submitted an affidavit for name correction.", whatToDo: "Read carefully before signing; keep a copy.", category: "documents" },
    { term: "Bail", meaning: "Temporary release from custody, usually with conditions.", simple: "Bail means: Release with some conditions.", whenUsed: "After arrest or during investigation.", example: "The court granted bail with conditions.", whatToDo: "Follow conditions strictly; keep court order copy.", category: "court" },
    { term: "Cognizable offence", meaning: "Offence where police can register FIR and arrest without warrant (as per law).", simple: "Cognizable means: Police can immediately register FIR/take action.", whenUsed: "Serious offences; category depends on law.", example: "For cognizable offences, FIR can be registered.", whatToDo: "If unsure, still report; ask written acknowledgement.", category: "police" },
  ],
  hi: [
    { term: "FIR", meaning: "प्रथम सूचना रिपोर्ट — संज्ञेय अपराध का पुलिस रिकॉर्ड।", simple: "FIR मतलब: पुलिस को पहली लिखित सूचना।", whenUsed: "कई गंभीर शिकायतों का पहला आधिकारिक कदम।", example: "मैंने चोरी के लिए FIR दर्ज कराई।", whatToDo: "FIR नंबर मांगें और मुफ्त प्रति लें।", category: "police" },
    { term: "शपथ-पत्र", meaning: "एक लिखित बयान जो सच होने के लिए शपथ लिया जाता है।", simple: "शपथ-पत्र मतलब: सच बोलने की शपथ।", whenUsed: "घोषणा, नाम परिवर्तन, पता प्रमाण, अदालती मामलों के लिए।", example: "मैंने नाम सुधार के लिए शपथ-पत्र दिया।", whatToDo: "हस्ताक्षर से पहले सावधानी से पढ़ें; प्रति रखें।", category: "documents" },
    { term: "जमानत", meaning: "हिरासत से अस्थायी रिहाई, आमतौर पर शर्तों के साथ।", simple: "जमानत मतलब: कुछ शर्तों पर रिहाई।", whenUsed: "गिरफ्तारी के बाद या जांच के दौरान।", example: "अदालत ने शर्तों के साथ जमानत दी।", whatToDo: "शर्तों का कड़ाई से पालन करें; अदालती आदेश की प्रति रखें।", category: "court" },
    { term: "संज्ञेय अपराध", meaning: "ऐसा अपराध जहां पुलिस बिना वारंट के FIR दर्ज कर सकती है।", simple: "संज्ञेय मतलब: पुलिस तुरंत कार्रवाई कर सकती है।", whenUsed: "गंभीर अपराध; कानून के अनुसार श्रेणी।", example: "संज्ञेय अपराधों में FIR दर्ज हो सकती है।", whatToDo: "संदेह में भी रिपोर्ट करें; लिखित स्वीकृति मांगें।", category: "police" },
  ],
  mr: [
    { term: "FIR", meaning: "प्रथम माहिती अहवाल — संज्ञेय अपराधाचा पोलिस नोंद।", simple: "FIR मतलब: पोलिसांना पहिली लिखित सूचना।", whenUsed: "अनेक गंभीर तक्रारींचा पहिला अधिकृत पावला।", example: "मी चोरीसाठी FIR दाखल केली।", whatToDo: "FIR नंबर मागा आणि विनामूल्य प्रत सहन करा।", category: "police" },
    { term: "शपथपत्र", meaning: "एक लिखित विधान जो सत्य असल्याची शपथ घेतली जाते।", simple: "शपथपत्र मतलब: सत्य बोलण्याची शपथ।", whenUsed: "घोषणा, नाव बदल, पत्ता पुरावा, अदालतीन प्रकरणांसाठी।", example: "मी नाव सुधारासाठी शपथपत्र दिला।", whatToDo: "स्वाक्षरी करण्याआधी काळजीपूर्वक वाचा; प्रत ठेवा।", category: "documents" },
    { term: "जमानत", meaning: "हिरासतीतून तात्पुरती रिहाई, सहसा शर्तींसह।", simple: "जमानत मतलब: काही शर्तींवर रिहाई।", whenUsed: "अटकेनंतर किंवा चौकशीच्या वेळी।", example: "अदालतीने शर्तींसह जमानत दिली।", whatToDo: "शर्तींचे कठोरपणे पालन करा; अदालतीचे आदेश प्रत ठेवा।", category: "court" },
    { term: "संज्ञेय गुन्हा", meaning: "असा गुन्हा जेथे पोलिस वारंट न घेता FIR दाखल करू शकते।", simple: "संज्ञेय मतलब: पोलिस तक्षणी कारवाई करू शकते।", whenUsed: "गंभीर गुन्हे; कायद्यानुसार श्रेणी।", example: "संज्ञेय गुन्ह्यांमध्ये FIR दाखल होऊ शकते।", whatToDo: "संशयामध्ये सूचना द्या; लिखित स्वीकृती मागा।", category: "police" },
  ],
  gu: [
    { term: "FIR", meaning: "પ્રથમ માહિતી અહેવાલ — જાણી શકાય તેવા અપરાધનો પોલીસ રેકોર્ડ।", simple: "FIR મતલબ: પોલીસને પ્રથમ લેખિત સુચના।", whenUsed: "ઘણી ગંભીર ફરિયાદોનું પ્રથમ સત્તાવાર પગલું।", example: "મેં ચોરી માટે FIR દાખલ કરી।", whatToDo: "FIR નંબર માગો અને મફત નકલ લો।", category: "police" },
    { term: "શપથ પત્ર", meaning: "એક લેખિત વિધાન જે સત્ય હોવાની શપથ લીધી જાય છે।", simple: "શપથ પત્ર મતલબ: સત્ય બોલવાની શપથ।", whenUsed: "ઘોષણા, નામ પરિવર્તન, સરનામું પુરાવો, અદાલતી મામલાઓ માટે।", example: "મેં નામ સુધાર માટે શપથ પત્ર આપ્યું।", whatToDo: "સહી કરતા પહેલા કાળજીપૂર્વક વાંચો; નકલ રાખો।", category: "documents" },
    { term: "જમાનત", meaning: "કસ્ટડીમાંથી અસ્થાયી રિલીઝ, સામાન્યતઃ શરતો સાથે।", simple: "જમાનત મતલબ: કેટલીક શરતો સાથે રિલીઝ।", whenUsed: "ધરપકડ પછી અથવા તપાસ દરમિયાન।", example: "અદાલતે શરતો સાથે જમાનત આપી હતી।", whatToDo: "શરતોનું કડક રીતે પાલન કરો; અદાલતના આદેશની નકલ રાખો।", category: "court" },
    { term: "જાણી શકાય તેવું અપરાધ", meaning: "એવો અપરાધ જ્યાં પોલીસ વોરંટ વિના FIR દાખલ કરી શકે।", simple: "જાણી શકાય તેવું મતલબ: પોલીસ તરત કારવાઈ કરી શકે છે।", whenUsed: "ગંભીર અપરાધ; કાયદા અનુસાર શ્રેણી।", example: "જાણી શકાય તેવાં અપરાધોમાં FIR દાખલ થઈ શકે છે।", whatToDo: "સંશયમાં પણ રિપોર્ટ કરો; લેખિત સ્વીકૃતિ માગો।", category: "police" },
  ],
  ta: [
    { term: "FIR", meaning: "முதல் தகவல் அறிக்கை — அறிந்து கொள்ளக்கூடிய குற்றத்தின் பொலிஸ் பதிவு।", simple: "FIR என்பது: பொலிசுக்கு முதல் எழுத்து தகவல்।", whenUsed: "பல கடுமையான புகார்களின் முதல் அதिकारית படி।", example: "நான் திருட்டுக்கு FIR தாக்கல் செய்தேன்।", whatToDo: "FIR எண்ணை கேட்கவும் மற்றும் இலவச நகல் பெறவும்।", category: "police" },
    { term: "சாட்சி பத்திரம்", meaning: "உண்மை என்று சபதமாக செய்யப்பட்ட ஒரு எழுத்து அறிக்கை।", simple: "சாட்சி பத்திரம் என்பது: உண்மை சொல்வதற்கான சபதம்।", whenUsed: "அறிவிப்புக்கள், பெயர் மாற்றம், முகவரி சான்று, நீதிமன்ற விஷயங்களுக்கு।", example: "நான் பெயர் திருத்தத்திற்கு சாட்சி பத்திரம் சமர்ப்பித்தேன்।", whatToDo: "கையெழுத்து செய்வதற்கு முன் கவனமாக படிக்கவும்; நகலை வைக்கவும்।", category: "documents" },
    { term: "பிணைப்பு", meaning: "காவலிலிருந்து தற்காலிக விடுதலை, வழக்கமாக நிபந்தனைகளுடன்।", simple: "பிணைப்பு என்பது: சில நிபந்தனைகளுடன் விடுதலை।", whenUsed: "கைது அல்லது விசாரணையின் போது।", example: "நீதிமன்றம் நிபந்தனைகளுடன் பிணைப்பு வழங்கியது।", whatToDo: "நிபந்தனைகளை கடுமையாக பின்பற்றவும்; நீதிமன்ற உத்தரவின் நகலை வைக்கவும்।", category: "court" },
    { term: "அறிந்து கொள்ளக்கூடிய குற்றம்", meaning: "வாரண்ட இல்லாமல் பொலிசு FIR பதிவு செய்யக்கூடிய குற்றம்।", simple: "அறிந்து கொள்ளக்கூடிய என்பது: பொலிசு உடனே நடவடிக்கை எடுக்கலாம்।", whenUsed: "கடுமையான குற்றங்கள்; சட்டத்தின் படி வகை।", example: "அறிந்து கொள்ளக்கூடிய குற்றங்களில் FIR பதிவு செய்யக்கூடும்।", whatToDo: "சந்தேகத்தில் இருந்தாலும் புகாரளிக்கவும்; எழுத்து அங்கீகாரம் கேட்கவும்।", category: "police" },
  ],
  te: [
    { term: "FIR", meaning: "మొదటి సమాచార నివేదిక — జ్ఞానార్థమైన నేరం యొక్క పోలీసు రికార్డు।", simple: "FIR అర్థం: పోలీసుకు మొదటి వ్రాతపూర్వక సమాచారం।", whenUsed: "అనేక గంభీర ఫిర్యాదుల మొదటి అధికారిక దశ।", example: "నేను దొంగతనానికి FIR దాఖలు చేసాను।", whatToDo: "FIR సంఖ్య కోసం అడగండి మరియు ఉచిత కాపీ పొందండి।", category: "police" },
    { term: "సంబంధితమైన ప్రమాణ పత్రం", meaning: "నిజమని ప్రమాణ చేసిన ఒక వ్రాతపూర్వక ప్రకటన।", simple: "సంబంధితమైన ప్రమాణ పత్రం అర్థం: సత్యం చెప్పడానికి ప్రమాణం।", whenUsed: "ఘోషణలు, పేరు మార్పు, చిరునామా రుజువు, కోర్టు విషయాల కోసం।", example: "నేను పేరు సవరణ కోసం ప్రమాణ పత్రం సమర్పించాను।", whatToDo: "సంతకం చేయడానికి ముందు జాగ్రత్తగా చదవండి; నకలను ఇవ్వండి।", category: "documents" },
    { term: "జమानత్", meaning: "సంరక్షణ నుండి తాత్కాలిక విడుదల, సాధారణంగా షరతులతో।", simple: "జమానత్ అర్థం: కొన్ని షరతులతో విడుదల।", whenUsed: "అరెస్టు తరువాత లేదా విచారణ సమయంలో।", example: "కోర్టు షరతులతో జమానత్ ఇచ్చింది।", whatToDo: "షరతులను కఠినంగా పాటించండి; కోర్టు ఆదేశం యొక్క నకల ఇవ్వండి।", category: "court" },
    { term: "చేసిన నేరం", meaning: "పోలీసు వారెంట్ లేకుండా FIR నమోదు చేయగల నేరం।", simple: "చేసిన నేరం అర్థం: పోలీసు తక్షణమే చర్య తీసుకోవచ్చు।", whenUsed: "తీవ్రమైన నేరాలు; చట్టం ప్రకారం వర్గం।", example: "చేసిన నేరాలలో FIR నమోదు చేయవచ్చు.", whatToDo: "సందేహం కూడా ఉన్నట్లయితే నివేదించండి; వ్రాతపూర్వక గ్రహణ కోసం అడగండి।", category: "police" },
  ],
  kn: [
    { term: "FIR", meaning: "ಮೊದಲ ಮಾಹಿತಿ ವರದಿ — ತಿಳಿದುಕೊಳ್ಳಬಹುದಾದ ಅಪರಾಧದ ಪೋಲೀಸ್ ರೆಕಾರ್ಡ್।", simple: "FIR ಎಂದರೆ: ಪೋಲೀಸುಗೆ ಮೊದಲ ಲಿಖಿತ ಮಾಹಿತಿ।", whenUsed: "ಅನೇಕ ಗಂಭೀರ ಸದ್ದೆಗಳ ಮೊದಲ ಅಧಿಕೃತ ಹಂತ।", example: "ನಾನು ಕಳ್ಳತನಕ್ಕಾಗಿ FIR ದಾಖಲು ಮಾಡಿದೆ।", whatToDo: "FIR ಸಂಖ್ಯೆ ಕೇಳಿ ಮತ್ತು ಉಚಿತ ಪ್ರತಿ ಪಡೆಯಿರಿ।", category: "police" },
    { term: "ಪ್ರಮಾಣ ಪತ್ರ", meaning: "ನಿಜವೆಂದು ಪ್ರಮಾಣಿತವಾದ ಒಂದು ಲಿಖಿತ ಹೇಳಿಕೆ।", simple: "ಪ್ರಮಾಣ ಪತ್ರ ಎಂದರೆ: ಸತ್ಯ ಹೇಳುವುದರ ಪ್ರಮಾಣ।", whenUsed: "ಘೋಷಣೆಗಳು, ಹೆಸರು ಬದಲಾವಣೆ, ವಿಳಾಸ ಸಾಕ್ಷ್ಯ, ನ್ಯಾಯಾಲಯ ವಿಷಯಗಳಿಗಾಗಿ।", example: "ನಾನು ಹೆಸರು ತಿದ್ದುಪಡಿಗಾಗಿ ಪ್ರಮಾಣ ಪತ್ರ ಸಲ್ಲಿಸಿದೆ।", whatToDo: "ಸಹಿ ಮಾಡುವ ಮೊದಲು ಜಾಗ್ರತೆಯಿಂದ ಓದಿ; ಪ್ರತಿ ಇರಿಸಿಕೊಳ್ಳಿ।", category: "documents" },
    { term: "ಜಾಮೀನು", meaning: "ಪಾಪವಿ ಬಿಡುಗಡೆ, ಸಾಮಾನ್ಯವಾಗಿ ಷರತ್ತುಗಳೊಂದಿಗೆ।", simple: "ಜಾಮೀನು ಎಂದರೆ: ಕೆಲವು ಷರತ್ತುಗಳೊಂದಿಗೆ ಬಿಡುಗಡೆ।", whenUsed: "ಬಂಧನದ ನಂತರ ಅಥವಾ ತನಿಖೆಯ ಸಮಯದಲ್ಲಿ।", example: "ನ್ಯಾಯಾಲಯವು ಷರತ್ತುಗಳೊಂದಿಗೆ ಜಾಮೀನು ನೀಡಿದೆ।", whatToDo: "ಷರತ್ತುಗಳನ್ನು ಕಟ್ಟುನಿಟ್ಟಾಗಿ ಅನುಸರಿಸಿ; ನ್ಯಾಯಾಲಯದ ಆದೇಶದ ಪ್ರತಿ ಇರಿಸಿಕೊಳ್ಳಿ।", category: "court" },
    { term: "ತಿಳಿದುಕೊಳ್ಳಬಹುದಾದ ಅಪರಾಧ", meaning: "ಸಾರ್ವಜನಿಕ ಪೋಲೀಸ್ ಆದೇಶ ಇಲ್ಲದೆ FIR ನೋಂದಾಯಿತ ಮಾಡಬಹುದಾದ ಅಪರಾಧ।", simple: "ತಿಳಿದುಕೊಳ್ಳಬಹುದಾದ ಎಂದರೆ: ಪೋಲೀಸು ತಕ್ಷಣ ಕ್ರಮ ತೆಗೆದುಕೊಳ್ಳಬಹುದು।", whenUsed: "ಗಂಭೀರ ಅಪರಾಧಗಳು; ಕಾನೂನಿನ ಪ್ರಕಾರ ವರ್ಗ।", example: "ತಿಳಿದುಕೊಳ್ಳಬಹುದಾದ ಅಪರಾಧಗಳಲ್ಲಿ FIR ನೋಂದಾಯಿತ ಮಾಡಬಹುದು।", whatToDo: "ಸಂದೇಹದಲ್ಲಿ ಸಹ ವರದಿ ಮಾಡಿ; ಲಿಖಿತ ಸ್ವೀಕೃತಿ ಕೇಳಿ।", category: "police" },
  ],
  ml: [
    { term: "FIR", meaning: "ആദ്യ മാതൃകാ പ്രകാശനം — തിരിച്ചറിയാവുന്ന കുറ്റത്തിന്റെ പോലീസ് രേഖ।", simple: "FIR എന്നത്: പോലീസിന് ആദ്യ എഴുത്ത് സൂചന।", whenUsed: "പല ഗുരുതരമായ പരാതികളുടെ ആദ്യ ഔദ്യോഗിക ഘട്ടം।", example: "ഞാൻ മോഷണത്തിനായി FIR നിയമനം നടത്തി।", whatToDo: "FIR നമ്പർ കേഴ്ചെയ്ത് സൌജന്യ പ്രതി ലഭിക്കുക।", category: "police" },
    { term: "സത്യ പ്രതിജ്ഞ", meaning: "സത്യമായെന്ന് സത്യപ്രതിജ്ഞ ചെയ്ത ഒരു എഴുത്ത് പ്രസ്താവന।", simple: "സത്യ പ്രതിജ്ഞ എന്നത്: സത്യം പറയുന്നതിന്റെ സത്യപ്രതിജ്ഞ।", whenUsed: "ഘോഷണ, പേര് പരിവർത്തനം, വിലാസ പ്രമാണം, കോടതി വിഷയങ്ങൾക്കായി।", example: "ഞാൻ പേര് തിരുത്തലിനായി സത്യ പ്രതിജ്ഞ സമർപ്പിച്ചു।", whatToDo: "ഒപ്പിടുന്നതിന് മുമ്പ് ജാഗ്രതയോടെ വായിക്കുക; പ്രതി സൂക്ഷിക്കുക।", category: "documents" },
    { term: "ജാമ്യം", meaning: "കസ്റ്റഡിയിൽ നിന്നുള്ള താൽക്കാലിക വിഡ്ഢിത്വം, സാധാരണ നിബന്ധനകളൊടെ।", simple: "ജാമ്യം എന്നത്: ചില നിബന്ധനകളൊടെ വിഡ്ഢിത്വം।", whenUsed: "അറസ്റ്റിന് ശേഷം അല്ലെങ്കിൽ അനുസരണ സമയത്ത്।", example: "കോടതി നിബന്ധനകളൊടെ ജാമ്യം നിശ്ചയിച്ചു।", whatToDo: "നിബന്ധനകൾ കർശനമായി പാലിക്കുക; കോടതി ഉത്തരവിന്റെ പ്രതി സൂക്ഷിക്കുക।", category: "court" },
    { term: "തിരിച്ചറിയാവുന്ന കുറ്റം", meaning: "പോലീസ് വാരന്റ് ഇല്ലാതെ FIR രജിസ്ട്രേഷൻ നടത്താവുന്ന കുറ്റം।", simple: "തിരിച്ചറിയാവുന്ന എന്നത്: പോലീസ് ഉടനെ നടപടി സ്വീകരിക്കാം।", whenUsed: "ഗുരുതരമായ കുറ്റങ്ങൾ; നിയമം അനുസരിച്ച് വിഭാഗം।", example: "തിരിച്ചറിയാവുന്ന കുറ്റങ്ങളിൽ FIR രജിസ്ട്രേഷൻ നടത്താം।", whatToDo: "സംശയത്തിലും പതിവ് പരാതി നൽകുക; എഴുത്ത് സ്വീകാരം ചോദിക്കുക।", category: "police" },
  ],
  pa: [
    { term: "FIR", meaning: "ਪਹਿਲੀ ਮਾਹਤੀ ਰਿਪੋਰਟ — ਜਾਣਕਾਰੀ ਸਮੋਤੋਂ ਕਰਿਮ ਦਾ ਪੋਲੀਸ ਰਿਕਾਰਡ।", simple: "FIR ਮਤਲਬ: ਪੋਲੀਸ ਨੂੰ ਪਹਿਲੀ ਲਿਖਤੀ ਸੂਚਨਾ।", whenUsed: "ਕਈ ਗੰਭੀਰ ਸ਼ਿਕਾਇਤਾਂ ਦਾ ਪਹਿਲਾ ਅਧਿਕਾਰਤ ਪੜਾਅ।", example: "ਮੈਂ ਚੋਰੀ ਲਈ FIR ਦਰਜ ਕੀਤੀ।", whatToDo: "FIR ਨੰਬਰ ਮੰਗੋ ਅਤੇ ਮੁਫਤ ਕਾਪੀ ਲਓ।", category: "police" },
    { term: "ਸਹਿਫਰ ਦਸਤਾਵੇਜ਼", meaning: "ਇੱਕ ਲਿਖਤੀ ਬਿਆਨ ਜੋ ਸੱਚ ਹੋਣ ਦੀ ਸਹਿਫਰ ਖਾਈ ਜਾਂਦੀ ਹੈ।", simple: "ਸਹਿਫਰ ਦਸਤਾਵੇਜ਼ ਮਤਲਬ: ਸੱਚ ਬੋਲਣ ਦੀ ਸਹਿਫਰ।", whenUsed: "ਘੋਸ਼ਣਾਵਾਂ, ਨਾਂ ਤਬਦੀਲੀ, ਸਰਨਾਵਾਂ ਦਾ ਸਬੂਤ, ਅਦਾਲਤਾਂ ਦੇ ਮਾਮਲਿਆਂ ਲਈ।", example: "ਮੈਂ ਨਾਂ ਸੁਧਾਰ ਲਈ ਸਹਿਫਰ ਦਸਤਾਵੇਜ਼ ਭੇਜਿਆ।", whatToDo: "ਦਸਤਖਤ ਕਰਨ ਤੋਂ ਪਹਿਲਾ ਧਿਆਨ ਨਾਲ ਪੜੋ; ਕਾਪੀ ਰੱਖੋ।", category: "documents" },
    { term: "ਜਮਾਨਤ", meaning: "ਰੱਖਵਾਲੀ ਤੋਂ ਅਸਥਾਈ ਰਿਹਾਈ, ਆਮ ਤੌਰ ਤੇ ਸ਼ਰਤਾਂ ਨਾਲ।", simple: "ਜਮਾਨਤ ਮਤਲਬ: ਕੁਝ ਸ਼ਰਤਾਂ ਨਾਲ ਰਿਹਾਈ।", whenUsed: "ਗ੍ਰਿਫਤਾਰੀ ਤੋਂ ਬਾਅਦ ਜਾਂ ਤਹਕੀਕ ਦੌਰਾਨ।", example: "ਅਦਾਲਤ ਨੇ ਸ਼ਰਤਾਂ ਨਾਲ ਜਮਾਨਤ ਦਿੱਤੀ।", whatToDo: "ਸ਼ਰਤਾਂ ਦਾ ਸਖਤੀ ਨਾਲ ਪਾਲਨ ਕਰੋ; ਅਦਾਲਤ ਦੇ ਆਦੇਸ਼ ਦੀ ਕਾਪੀ ਰੱਖੋ।", category: "court" },
    { term: "ਜਾਣਕਾਰੀ ਸਮੋਤੋਂ ਕਰਿਮ", meaning: "ਅਜਿਹਾ ਕਰਿਮ ਜਿਥੇ ਪੋਲੀਸ ਵਾਰੰਟ ਦੇ ਬਿਨਾਂ FIR ਦਰਜ ਕਰ ਸਕਦੀ ਹੈ।", simple: "ਜਾਣਕਾਰੀ ਸਮੋਤੋਂ ਮਤਲਬ: ਪੋਲੀਸ ਤਕਰਾਂ ਕਾਰਵਾਈ ਕਰ ਸਕਦੀ ਹੈ।", whenUsed: "ਗੰਭੀਰ ਕਰਿਮ; ਕਾਨੂੰਨ ਅਨੁਸਾਰ ਸ਼ਰੇਣੀ।", example: "ਜਾਣਕਾਰੀ ਸਮੋਤੋਂ ਕਰਿਮਾਂ ਵਿੱਚ FIR ਦਰਜ ਹੋ ਸਕਦੀ ਹੈ।", whatToDo: "ਸ਼ਕ ਵਿੱਚ ਭੀ ਰਿਪੋਰਟ ਕਰੋ; ਲਿਖਤੀ ਸਵੀਕ੍ਰਿਤੀ ਮੰਗੋ।", category: "police" },
  ],
};


export const cyberImmediateSteps = [
  "Stop: Don’t send more money or OTP. / आगे पैसे/OTP मत दें.",
  "Call 1930 (fastest help for online fraud). / तुरंत 1930 पर कॉल करें.",
  "Secure accounts: change passwords + enable 2FA. / पासवर्ड बदलें + 2FA ऑन करें.",
  "Inform bank/UPI app and block cards if needed. / बैंक/UPI को बताएं.",
  "Save evidence: screenshots, transaction IDs, URLs. / सबूत सुरक्षित रखें.",
];

export const cyberImmediateStepsTranslations = {
  en: [
    "Stop: Don't send more money or OTP.",
    "Call 1930 (fastest help for online fraud).",
    "Secure accounts: change passwords + enable 2FA.",
    "Inform bank/UPI app and block cards if needed.",
    "Save evidence: screenshots, transaction IDs, URLs.",
  ],
  hi: [
    "आगे पैसे/OTP मत दें।",
    "तुरंत 1930 पर कॉल करें।",
    "पासवर्ड बदलें + 2FA ऑन करें।",
    "बैंक/UPI को बताएं।",
    "सबूत सुरक्षित रखें।",
  ],
  mr: [
    "पुढे पैसे/OTP पाठवू नका।",
    "तत्काळ 1930 वर कॉल करा।",
    "पासवर्ड बदला + 2FA ऑन करा।",
    "बँक/UPI ला सांगा।",
    "सबूत सुरक्षित ठेवा।",
  ],
  gu: [
    "આગળ પૈસા/OTP મોકલશો નહીં।",
    "તરત 1930 પર કૉલ કરો।",
    "પાસવર્ડ બદલો + 2FA ચાલુ કરો।",
    "બેંક/UPI ને જણાવો।",
    "સબૂત સુરક્ષિત રાખો।",
  ],
  ta: [
    "தொடர்ந்து பணம்/OTP அனுப்ப வேண்டாம்।",
    "உடனே 1930 அழைக்கவும்।",
    "खातेको सुरक्षित गरुन् + 2FA चालु गर।",
    "बैंक/UPI को बताएं।",
    "प्रमाण सुरक्षित रखें।",
  ],
  te: [
    "ఇకపై డబ్బు/OTP పంపవద్దు।",
    "తక్షణమే 1930కు కాల్ చేయండి।",
    "ఖాతాలను సురక్షితం చేయండి: పాస్‌వర్డ్‌ను మార్చండి + 2FA ఆన్ చేయండి।",
    "బ్యాంక్/UPI ​​గా తెలియజేయండి।",
    "ఆధారాలను సురక్షితంగా ఉంచండి।",
  ],
  kn: [
    "ಮುಂದೆ ಹಣ/OTP ಕಳುಹಿಸಬೇಡಿ।",
    "ತಕ್ಷಣ 1930ಕ್ಕೆ ಕಾಲ್ ಮಾಡಿ।",
    "ಖಾತೆಗಳನ್ನು ಸುರಕ್ಷಿತಗೊಳಿಸಿ: ಪಾಸ್‌ವರ್ಡ್ ಬದಲಿಸಿ + 2FA ಆನ್ ಮಾಡಿ।",
    "ಬ್ಯಾಂಕ್/UPI ಗೆ ಹೇಳಿ।",
    "ಸಾಕ್ಷ್ಯ ಸುರಕ್ಷಿತವಾಗಿ ಇಡಿ।",
  ],
  ml: [
    "ഇനി പണം/OTP അയയ്ക്കരുത്।",
    "ഉടൻ 1930ൽ കോൾ ചെയ്യുക।",
    "ഖാതകൾ സുരക്ഷിതമാക്കുക: പാസ്‌വേഡ് മാറ്റുക + 2FA ഓൺ ചെയ്യുക।",
    "ബാങ്ക്/UPI നോട് പറയുക।",
    "സാക്ഷ്യം സുരക്ഷിതമായി സൂക്ഷിക്കുക।",
  ],
  pa: [
    "ਅੱਗੇ ਪੈਸੇ/OTP ਨਾ ਭੇਜੋ।",
    "ਉਦੋ 1930 ਨੂੰ ਕਾਲ ਕਰੋ।",
    "ਖਾਤੇ ਸੁਰੱਖਿਤ ਕਰੋ: ਪਾਸਵਰਡ ਬਦਲੋ + 2FA ਆਨ ਕਰੋ।",
    "ਬੈਂਕ/UPI ਨੂੰ ਦੱਸੋ।",
    "ਸਬੂਤ ਸੁਰੱਖਿਤ ਰਖੋ।",
  ],
};

export const cyberCrimesTranslations = {
  en: [
    { title: "UPI/Bank Fraud", what: "Someone tricks you to send money or shares OTP.", doNow: ["Call 1930 ASAP", "Inform bank/UPI app", "Save transaction ID"] },
    { title: "Phishing", what: "Fake links/emails stealing passwords.", doNow: ["Do not click further", "Change password", "Enable 2FA"] },
    { title: "Social Media Account Hack", what: "Account taken over.", doNow: ["Use 'Forgot password'", "Log out of other devices", "Report to platform"] },
    { title: "Online Scam / Fake Job, Loan, Lottery", what: "Fraud offers.", doNow: ["Stop payments", "Save chats", "Report portal"] },
  ],
  hi: [
    { title: "UPI/बैंक धोखाधड़ी", what: "कोई व्यक्ति आपको पैसे भेजने या OTP साझा करने के लिए धोखाधड़ी करता है।", doNow: ["तुरंत 1930 पर कॉल करें", "बैंक/UPI ऐप को सूचित करें", "लेनदेन ID सुरक्षित रखें"] },
    { title: "फिशिंग", what: "पासवर्ड चोरी करने वाली नकली लिंक/ईमेल।", doNow: ["आगे क्लिक न करें", "पासवर्ड बदलें", "2FA सक्षम करें"] },
    { title: "सोशल मीडिया खाता हैक", what: "खाता हैक हो गया।", doNow: ["'पासवर्ड भूल गए' का उपयोग करें", "अन्य डिवाइस से लॉग आउट करें", "प्लेटफॉर्म को रिपोर्ट करें"] },
    { title: "ऑनलाइन घोटाला / नकली नौकरी, लोन, लॉटरी", what: "धोखाधड़ी प्रस्ताव।", doNow: ["भुगतान रोकें", "चैट सुरक्षित रखें", "पोर्टल को रिपोर्ट करें"] },
  ],
  mr: [
    { title: "UPI/बँक फ्रॉड", what: "कोणी तुम्हाला पैसे पाठवायला किंवा OTP शेअर करायला फरवले करतो।", doNow: ["लगेच 1930 ला कॉल करा", "बँक/UPI ऍप ला सांगा", "व्यवहार ID जतन ठेवा"] },
    { title: "फिशिंग", what: "पासवर्ड चोरी करणारी खोटी लिंक/ईमेल।", doNow: ["पुढे क्लिक करू नका", "पासवर्ड बदला", "2FA सक्षम करा"] },
    { title: "सोशल मीडिया खाता हॅक", what: "खाता हॅक झाला।", doNow: ["'पासवर्ड विसरला' वापरा", "इतर उपकरणांमधून लॉग आउट करा", "प्लॅटफॉर्मला रिपोर्ट करा"] },
    { title: "ऑनलाइन घोटाळा / खोटी नोकरी, कर्ज, लॉटरी", what: "फरवले ऑफर।", doNow: ["भुगतान थांबवा", "चॅट जतन ठेवा", "पोर्टलला रिपोर्ट करा"] },
  ],
  gu: [
    { title: "UPI/બેંક ફ્રૉડ", what: "કોઈ તમને પૈસા મોકલવા અથવા OTP શેર કરવા માટે છેતરે છે।", doNow: ["તરત 1930 પર કॉલ કરો", "બેંક/UPI ઍપ્લિકેશનને જણાવો", "વ્યવહાર ID સુરક્ષિત રાખો"] },
    { title: "ફિશિંગ", what: "પાસવર્ડ ચોરી કરતી નકલી લિંક/ઈમેલ।", doNow: ["આગળ ક્લિક કરશો નહીં", "પાસવર્ડ બદલો", "2FA સક્ષમ કરો"] },
    { title: "સોશ્યલ મીડિયા ખાતો હેક", what: "ખાતું હેક કરવામાં આવ્યું છે।", doNow: ["'પાસવર્ડ ભૂલી ગયો' વાપરો", "અન્ય ডિવાઇસમાંથી લૉગ આઉટ કરો", "પ્લેટફર્મને રિપોર્ટ કરો"] },
    { title: "ઑનલાઇન છેતરપિંડી / નકલી જોબ, લોન, લૉટરી", what: "છેતરપિંડીનું સમર્થન।", doNow: ["ચુકવણી બંધ કરો", "ચેટ સુરક્ષિત રાખો", "પોર્ટલને રિપોર્ટ કરો"] },
  ],
  ta: [
    { title: "UPI/வங்கி欺பணை", what: "யாரோ உங்களை பணம் அனுப்ப அல்லது OTP பகிர வஞ్ஞ செய்கிறார்கள்.", doNow: ["உடனே 1930 இல் அழைக்கவும்", "வங்கி/UPI பயன்பாட்டிற்கு தெரிவிக்கவும்", "பரிவர்த்தனை ID பாதுகாப்பாக வைக்கவும்"] },
    { title: "ಫಿಶಿಂಗ್", what: "கடவுச்சொல்லை திருடும் போலி இணைப்புகள்/ஈ-மெயல்கள்.", doNow: ["மேலே சொடுக்க வேண்டாம்", "கடவுச்சொல்லை மாற்றவும்", "2FA ஐ செயல்படுத்தவும்"] },
    { title: "சமூக ஊடக கணக்கு ஹ্যாக்", what: "கணக்கு ஹ್যாக் செய்யப்பட்டுள்ளது.", doNow: ["'கடவுச்சொல்லை மறந்து விட்டேன்' பயன்படுத்தவும்", "மற்ற устройств்க்கு থেকে வெளியேறவும்", "தளத்திற்குத் தெரிவிக்கவும்"] },
    { title: "ஆன்லைன் மோசடி / போலி வேலை, கடன், லாட்டரி", what: "欺ப்பண ஆஃபர்கள்.", doNow: ["பணம் செலுத்துவதை நிறுத்தவும்", "சேட்ஸ் பாதுகாப்பாக வைக்கவும்", "போர்ட்டலுக்கு தெரிவிக்கவும்"] },
  ],
  te: [
    { title: "UPI/బ్యాంక్欺", what: "ఎవరూ మీ ద్వారా డబ్బు పంపించడానికి లేదా OTP చేయటానికి మీద్వారా డబ్బు పంపించడానికి ఏస్తారు.", doNow: ["దీర్ఘ కాలికి 1930 కు రంగు", "బ్యాంక్/UPI యొక్క అప్లికేషన్‌ను తెలియజేయండి", "లెనడెన్ ID సురక్ష్‌గా ఉంచండి"] },
    { title: "ఫిషింగ్", what: "పాస్‌వర్డ్‌ను దొంగిలించే నకిలీ లంకెలు/ఈ-మెయిల్‌లు.", doNow: ["ఇక్కడికి క్లిక్ చేయవద్దు", "పాస్‌వర్డ్‌ను మార్చండి", "2FA ను చేతనం చేయండి"] },
    { title: "సోషల్ మీడియా ఖాతా హ్యాక్", what: "ఖాతా హ్యాక్ చేయబడింది.", doNow: ["'పాస్‌వర్డ్‌ను మర్చిపోయాను' ఉపయోగించండి", "ఇతర ডివైసుల నుండి లాగ్ అవుట్ చేయండి", "ప్లాట్‌ఫార్‌ట్‌కు అందించండి"] },
    { title: "ఆన్‌లైన్ మోసం / నకిలీ ఉద్యోగం, రుణం, లాటరీ", what: "హెచ్చరణ ఆఫర్‌లు.", doNow: ["చెల్లింపులను ఆపివేయండి", "చ్యాట్‌లను సురక్ష్‌గా ఉంచండి", "పోర్టల్‌కు అందించండి"] },
  ],
  kn: [
    { title: "UPI/ಬ್ಯಾಂಕ್ ಹೋಸ", what: "ಯಾರೋ ನಿಮ್ಮನ್ನು ಹಣ ಕಳುಹಿಸಲು ಅಥವಾ OTP ಹಂಚಿಕೊಳ್ಳಲು ಮೋಸ ಮಾಡುತ್ತಾರೆ.", doNow: ["ತಕ್ಷಣ 1930 ಕ್ಕೆ ಕಾಲ್ ಮಾಡಿ", "ಬ್ಯಾಂಕ್/UPI ಅಪ್ಲಿಕೇಶನ್‌ಗೆ ತಿಳಿಸಿ", "ವ್ಯವಹಾರ ID ಸುರಕ್ಷಿತವಾಗಿ ಇಡಿ"] },
    { title: "ಫಿಶಿಂಗ್", what: "ಪಾಸ್‌ವರ್ಡ್ ಕದಿಯುವ ನಕಲಿ ಲಿಂಕ್‌ಗಳು/ಇಮೇಲ್‌ಗಳು.", doNow: ["ಮತ್ತಷ್ಟು ಕ್ಲಿಕ್ ಮಾಡಬೇಡಿ", "ಪಾಸ್‌ವರ್ಡ್ ಬದಲಿಸಿ", "2FA ಅನ್ನು ಸಕ್ರಿಯಗೊಳಿಸಿ"] },
    { title: "ಸೋಶ್ಯಲ್ ಮೀಡಿಯಾ ಖಾತೆ ಹ್ಯಾಕ್", what: "ಖಾತೆ ಹ್ಯಾಕ್ ಆಗಿದೆ.", doNow: ["'ಪಾಸ್‌ವರ್ಡ್ ಮರೆತುಬಿಟ್ಟೆ' ಬಳಸಿ", "ಇತರ ಸಾಧನಗಳಿಂದ ಲಾಗ್ ಔಟ್ ಮಾಡಿ", "ಪ್ಲೆಟ್‌ಫಾರ್ಮ್‌ಗೆ ವರದಿ ಮಾಡಿ"] },
    { title: "ಆನ್‌ಲೈನ್ ವಂಚನೆ / ನಕಲಿ ಕೆಲಸ, ಸಾಲ, ಲಾಟರಿ", what: "ವಂಚಕ ಆಫರ್‌ಗಳು.", doNow: ["ಪಾವತಿಗಳನ್ನು ನಿಲ್ಲಿಸಿ", "ಚ್ಯಾಟ್‌ಗಳನ್ನು ಸುರಕ್ಷಿತವಾಗಿ ಇಡಿ", "ಪೋರ್ಟಲ್‌ಗೆ ವರದಿ ಮಾಡಿ"] },
  ],
  ml: [
    { title: "UPI/ബാങ്ക് ഓരിവ", what: "ആരോ നിങ്ങളെ പണം അയയ്ക്കാൻ അല്ലെങ്കിൽ OTP പങ്കിടാൻ വഞ്ചിക്കുന്നു.", doNow: ["തൃത്തം 1930 ലേക്ക് കോൾ ചെയ്യുക", "ബാങ്ക്/UPI ആപ്പിനെ അറിയിക്കുക", "വിനിമയ ID സുരക്ഷിതമായി സൂക്ഷിക്കുക"] },
    { title: "ഫിഷിംഗ്", what: "പാസ്‌വേഡ് മോഷ്ടിക്കുന്ന വ്യാജ ലിങ്കുകൾ/ഇ-മെയിലുകൾ.", doNow: ["കൂടുതൽ ക്ലിക്ക് ചെയ്യരുത്", "പാസ്‌വേഡ് മാറ്റുക", "2FA സജ്ജമാക്കുക"] },
    { title: "സോഷ്യൽ മീഡിയ അക്കൗണ്ട് ഹാക്ക്", what: "അക്കൗണ്ട് ഹാക്ക് ചെയ്യപ്പെട്ടു.", doNow: ["'പാസ്‌വേഡ് മറന്നുപോയി' ഉപയോഗിക്കുക", "മറ്റ് ഉപകരണങ്ങളിൽ നിന്ന് ലോഗ് ഔട്ട് ചെയ്യുക", "പ്ലാറ്റ്‌ഫോമിലേക്ക് റിപോർട്ട് ചെയ്യുക"] },
    { title: "ഓൺലൈൻ വഞ്ചന / വ്യാജ നിയമനം, കടം, ലോട്ടറി", what: "വഞ്ചകരമായ ഓഫറുകൾ.", doNow: ["പേയ്‌മെന്റ് നിർത്തുക", "ചാറ്റുകൾ സുരക്ഷിതമായി സൂക്ഷിക്കുക", "പോർട്ടലിലേക്ക് റിപോർട്ട് ചെയ്യുക"] },
  ],
  pa: [
    { title: "UPI/ਬੈਂਕ ਫਰੌਡ", what: "ਕੋਈ ਤੁਹਾਨੂੰ ਪੈਸੇ ਭੇਜਣ ਜਾਂ OTP ਸਾਂਝਾ ਕਰਨ ਲਈ ਧੋਖਾ ਦਿੰਦਾ ਹੈ।", doNow: ["ਤਕਰਾਂ 1930 ਨੂੰ ਫੋਨ ਕਰੋ", "ਬੈਂਕ/UPI ਐਪ ਨੂੰ ਦੱਸੋ", "ਲੈਣ-ਦੇਣ ID ਨੂੰ ਸੁਰਖਿਅਤ ਰੱਖੋ"] },
    { title: "ಫಿಶಿಂಗ್", what: "ਪਾਸਵਰਡ ਚੋਰੀ ਕਰਨ ਵਾਲੀਆਂ ਜਾਲੀ ਲਿੰਕਾਂ/ਈ-ਮੇਲਾਂ।", doNow: ["ਅੱਗੇ ਕਲਿਕ ਨਾ ਕਰੋ", "ਪਾਸਵਰਡ ਬਦਲੋ", "2FA ਨੂੰ ਸਮਰਥ ਕਰੋ"] },
    { title: "ਸੋਸ਼ਲ ਮੀਡੀਆ ਖਾਤਾ ਹੈਕ", what: "ਖਾਤਾ ਹੈਕ ਕੀਤਾ ਗਿਆ।", doNow: ["'ਪਾਸਵਰਡ ਭੁੱਲ ਗਏ' ਦੀ ਵਰਤੋਂ ਕਰੋ", "ਹੋਰ ਡਿਵਾਈਸਾਂ ਵਿੱਚੋਂ ਲਾਗ ਆਊਟ ਕਰੋ", "ਪਲੇਟਫਾਰਮ ਨੂੰ ਰਿਪੋਰਟ ਕਰੋ"] },
    { title: "ਆਨਲਾਈਨ ਠੱਗੀ / ਜਾਲੀ ਨੌਕਰੀ, ਕਰਜ਼ਾ, ਲਾਟਰੀ", what: "ਧੋਖੇ ਬਾਜ਼ ਮੁਲਾਕਾਤ।", doNow: ["ਅਦਾਇਗੀ ਰੋਕੋ", "ਚੈਟਸ ਨੂੰ ਸੁਰਖਿਅਤ ਰੱਖੋ", "ਪੋਰਟਲ ਨੂੰ ਰਿਪੋਰਟ ਕਰੋ"] },
  ],
};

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
        "ಸಮಾನತೆ: ಅನ್ಯಾಯಕರ ಭೇದವಿಲ್ಲ।",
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
      summary: "എല്ലാ പൗരന്മാരുടെയും അടിസ്ഥാന അവകാശങ്ങൾ.",
      points: [
        "സമത്വം: അനീതിയായ വിവേചനം ഇല്ല।",
        "സ്വാതന്ത്ര്യം: പറയാൻ, നീങ്ങാൻ, തൊഴിൽ (നിയമപരമായ പരിധിയിൽ)।",
        "ചൂഷണത്തിൽനിന്നുള്ള സംരക്ഷണം।",
        "മതത്തിന്റെ സ്വാതന്ത്ര്യം।",
        "സാംസ്കൃതിക ও വിദ്യാ അവകാശങ്ങൾ।",
        "ഭരണതാന്ത്രിക പരിഹാരത്തിന്റെ അവകാശം: അവകാശങ്ങൾ ലംഘിച്ചാൽ കോടതിയോട് സമീപിക്കുക।",
      ],
      whatToDo: [
        "അവകാശം ലംഘിച്ചാൽ തിയതി/സമയം/സ്ഥലം + പേരുകൾ എഴുതുക।",
        "തെളിവുകൾ ശേഖരിക്കുക: സ്ക്രീൻ ഷോട്ടുകൾ, രസീതുകൾ, സന്ദേശങ്ങൾ।",
        "സ്ഥാനിക സഹായവുമായി ഐക്യപ്പെടുക: നിയമ സഹായം, ഹെൽപ്പ് ലൈൻ അല്ലെങ്കിൽ വിശ്വസ്ത NGO।",
        "അടിയന്തരമാണെങ്കിൽ ഈ സൈറ്റിലെ Emergency Help ബട്ടൺ ഉപയോഗിക്കുക।",
      ],
    },
    pa: {
      title: "ਮੂਲ ਅਧਿਕਾਰ",
      summary: "ਹਰ ਨਾਗਰਿਕ ਲਈ ਮੂਲ ਅਧਿਕਾਰ।",
      points: [
        "ਬਰਾਬਰੀ: ਕੋਈ ਅਨਿਆਂ ਵੈਭਵ ਨਹੀਂ।",
        "ਆਜ਼ਾਦੀ: ਬੋਲਣਾ, ਚਲਣਾ, ਪੇਸ਼ਾ (ਕਾਨੂਨੀ ਸੀਮਾਵਾਂ ਦੇ ਨਾਲ)।",
        "ਸ਼ੋਸ਼ਣ ਤੋਂ ਸੁਰੱਖਿਆ।",
        "ਧਰਮ ਦੀ ਆਜ਼ਾਦੀ।",
        "ਸਾਂਸ਼ਕ੍ਰਿਤਕ ਅਤੇ ਸਿੱਖਿਆ ਅਧਿਕਾਰ।",
        "ਸੰਵਿਧਾਨਿਕ ਸੁਧਾਰ ਦਾ ਅਧਿਕਾਰ: ਅਧਿਕਾਰ ਉਲੰਘਣ ਜਾਂ ਤਾਂ ਅਦਾਲਤ ਵਿੱਚ ਜਾਓ।",
      ],
      whatToDo: [
        "ਜੇ ਅਧਿਕਾਰ ਉਲੰਘਨ ਹੋਵੇ ਤਾਂ ਤਾਰੀਖ/ਸਮਾਂ/ਜਗ੍ਹਾ + ਨਾਮ ਲਿਖੋ।",
        "ਸਬੂਤ ਜਮਾ ਕਰੋ: ਸਕ੍ਰੀਨ ਸ਼ਾਟ, ਰਸੀਦਾਂ, ਸੁਨੇਹੇ।",
        "ਸਥਾਨਿਕ ਸਹਾਇਤਾ ਨਾਲ ਸੰਪਰਕ: ਕਨੂਨੀ ਸਹਾਇਤਾ, ਹੈਲਪ ਲਾਈਨ, ਜਾਂ ਭਰੋਸੇਮੰਦ NGO।",
        "ਜੇ ਆਪਾਤਕਾਲ ਹੋਵੇ ਤਾਂ ਇਸ ਸਾਇਟ ਤੇ Emergency Help ਬਟਨ ਦੀ ਵਰਤੋਂ ਕਰੋ।",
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
      summary: "उत्पाद/सेवाओं, बिलों, रिफंड, ऑनलाइन ऑर्डर के साथ समस्याओं के लिए।",
      points: [
        "सुरक्षा का अधिकार: सुरक्षित उत्पाद।",
        "जानकारी का अधिकार: कीमत, मात्रा, वारंटी।",
        "चुनने का अधिकार: कोई बंदी बंडलिंग नहीं।",
        "सुने जाने का अधिकार।",
        "समाधान का अधिकार: शिकायत और मुआवजा।",
      ],
      whatToDo: [
        "चालान/बिल और वारंटी कार्ड रखें।",
        "सबसे पहले विक्रेता/कंपनी को लिखित में (ईमेल/व्हाट्सएप स्क्रीनशॉट) शिकायत करें।",
        "यदि समाधान न हो तो उपभोक्ता शिकायत दर्ज करें (Complaint Guide देखें)।",
      ],
    },
    mr: {
      title: "उपभोक्ता अधिकार",
      summary: "उत्पाद/सेवा, बिल, रिफंड, ऑनलाइन ऑर्डर समस्या।",
      points: [
        "सुरक्षेचा अधिकार: सुरक्षित उत्पाद।",
        "माहिती मिळण्याचा अधिकार: किंमत, प्रमाण, वारंटी।",
        "निवडीचा अधिकार: बलवजनचा बंडलिंग नाही।",
        "ऐकून घेण्याचा अधिकार।",
        "निमुज्जनचा अधिकार: तक्रार व भरपाई।",
      ],
      whatToDo: [
        "चालान/बिल आणि वारंटी कार्ड ठेवा।",
        "प्रथम विक्रेता/कंपनीला लिखित स्वरूपात (ईमेल/व्हाट्सअँप स्क्रीनशॉट) तक्रार करा।",
        "समाधान न झाल्यास उपभोक्ता तक्रार दाखल करा (Complaint Guide पहा)।",
      ],
    },
    gu: {
      title: "ગ્રાહક અધિકારો",
      summary: "ઉત્પાદો/સેવાઓ, બિલ, વાપસી, ઑનલાઈન ઑર્ડર માટે।",
      points: [
        "સુરક્ષાનો અધિકાર: સુરક્ષિત ઉત્પાદો।",
        "માહિતીનો અધિકાર: કિંમત, જથ્થો, વોરંટી।",
        "પસંદ કરવાનો અધિકાર: કોઈ ફરજિયાત બંડલિંગ નથી।",
        "સાંભળવા દેવાનો અધિકાર।",
        "સુધારો પાવાનો અધિકાર: ફરિયાદ અને નુકસાન ભરપાઈ।",
      ],
      whatToDo: [
        "ચાલણ/બિલ અને વોરંટી કાર્ડ રાખો।",
        "પહેલાં વિક્રેતા/કંપનીને લેખિત (ઈમેલ/WhatsApp સ્ક્રીનશૉટ) ફરિયાદ કરો।",
        "જો ન સુધરે તો ગ્રાહક ફરિયાદ દાખલ કરો (Complaint Guide જુઓ)।",
      ],
    },
    ta: {
      title: "நுகர்வோர் உரிமைகள்",
      summary: "பொருட்கள்/சேவைகள், பातకள், திரும்பப் பெறுதல், ஆன்லைன் ஆர்டரிற்கு।",
      points: [
        "பாதுகாப்பு உரிமை: பாதுகாப்பான பொருட்கள்।",
        "தகவல் உரிமை: விலை, அளவு, வாரண்டி।",
        "தேர்ந்தெடுக்கும் உரிமை: கட்டாய番들் இல்லை।",
        "கேட்பப் பெரும் உரிமை।",
        "தீர்வு உரிமை: புகாரு மற்றும் ஈடு।",
      ],
      whatToDo: [
        "பாடம்/பாதகள் மற்றும் வாரண்டி அட்டையை வைத்திருக்கவும்।",
        "முதலில் விற்பனைக்கரிடம்/கோம்பனிக்கு எழுதுங்கள் (ஈமெல்/WhatsApp திரை)।",
        "தீர்க்கப்படாவிட்டால் நுகர்வோர் புகாரு தாக்கல் செய்யவும் (Complaint Guide பார்க்கவும்)।",
      ],
    },
    te: {
      title: "వినియోగదారు హక్కులు",
      summary: "ఉత్పత్తులు/సేవలు, బిల్లులు, రిఫండ్‌లు, ఆన్‌లైన్ ఆర్డర్‌ల కోసం.",
      points: [
        "సલामత్యత హక్కు: సురక్షితమైన ఉత్పత్తులు।",
        "సమాచార హక్కు: ధర, పరిమాణం, వారంటీ।",
        "ఎంచుకోవడం హక్కు: నిర్బంధ కట్టిపాట లేదు।",
        "విని చేయుట హక్కు।",
        "నిస్తారణ హక్కు: ఫిర్యాదు & సరిదిద్దు।",
      ],
      whatToDo: [
        "ఇన్‌వాయిస్/బిల్‌ మరియు వారంటీ కార్డ్ ఉంచండి।",
        "మొదటిగా విక్రేతకు/సంస్థకు రాయండి (ఈమెల్/WhatsApp స్క్రీన్‌షాట్)।",
        "పరిష్కరించకపోతే వినియోగదారు ఫిర్యాదు దాఖలు చేయండి (Complaint Guide చూడండి)।",
      ],
    },
    kn: {
      title: "ಗ್ರಾಹಕ ಹಕ್ಕುಗಳು",
      summary: "ಉತ್ಪನ್ನಗಳು/ಸೇವೆಗಳು, ಬಿಲ್ಗಳು, ರಿಫಂಡ್‌ಗಳು, ಆನ್‌ಲೈನ್ ಆರ್ಡರ್‌ಗಳಿಗೆ।",
      points: [
        "ಸುರಕ್ಷೆಯ ಹಕ್ಕು: ನೀರದ ಉತ್ಪನ್ನಗಳು।",
        "ಸೂಚನೆಯ ಹಕ್ಕು: ಬೆಲೆ, ಪ್ರಮಾಣ, ವಾರಂಟಿ।",
        "ಆಯ್ಕೆಯ ಹಕ್ಕು: ಕೋರ್ಸಡ ಪರಿಣಿತಿ ಇಲ್ಲ।",
        "ಕೇಳಿಸುವುದರ ಹಕ್ಕು।",
        "ನಿವಾರಣೆಯ ಹಕ್ಕು: ಫಿರ್ಯಾದಿ ಮತ್ತು ಪರಿಹಾರ।",
      ],
      whatToDo: [
        "ಇನ್‌ವಾಯಿಸ್/ಬಿಲ್ ಮತ್ತು ವಾರಂಟಿ ಕಾರ್ಡ್ ಸಂರಕ್ಷಿಸಿ।",
        "ಮೊದಲು ವಿಕ್ರೇತ/ಕೋಂಪನಿಗೆ ಲೇಖನ (ಇಮೇಲ್/ವಾಟ್ಸ್‌ಆಪ್ ಸ್ಕ್ರೀನ್‌ಶಾಟ್) ಫಿರ್ಯಾದಿ ಸಲ್ಲಿಸಿ।",
        "ಪರಿಹಾರ ಸಿದ್ಧವಾಗದಿದ್ದರೆ ಗ್ರಾಹಕ ಫಿರ್ಯಾದಿ ದಾಖಲು ಮಾಡಿ (Complaint Guide ನೋಡಿ)।",
      ],
    },
    ml: {
      title: "ഭോക്താ അവകാശങ്ങൾ",
      summary: "ഉത്പന്നങ്ങൾ/സേവനങ്ങൾ, ബില്ലുകൾ, കൊടുത്തു വാങ്ങുക, ഓൺലൈൻ ഓർഡറുകൾ.",
      points: [
        "സുരക്ഷാ അവകാശം: നിരാപദ ഉത്പന്നങ്ങൾ।",
        "വിവരം അവകാശം: വില, പരിമാണം, വാരന്റി.",
        "തിരഞ്ഞെടുക്കാനുള്ള അവകാശം: നിർബന്ധിത കൂട്ടായ്മ ഇല്ല।",
        "കേട്ടിരിക്കാനുള്ള അവകാശം।",
        "നിവാരണ അവകാശം: പരാതി & നഷ്ടപരിഹാരം।",
      ],
      whatToDo: [
        "ചാലണ/ബില്ല് സൂക്ഷിക്കുക.",
        "ആദ്യം വിൽക്കുന്നയാളിനോ കമ്പനിയോ എഴുതിയായ് പരാതിപ്പെടുക (ഇമെയിൽ/WhatsApp സ്ക്രീൻ)।",
        "തീർക്കാനാകാതെ പോയാൽ ഭോക്താ പരാതി ഫയൽ ചെയ്യുക (Complaint Guide കാണുക)।",
      ],
    },
    pa: {
      title: "ਭੋਗਤਾ ਹੱਕ",
      summary: "ਉਤ੍ਪਾਦ/ਸੇਵਾ, ਬਿੱਲ, ਵਾਪਸੀ, ਆਨਲਾਈਨ ਆਰਡਰ।",
      points: [
        "ਸੁਰੱਖਿਆ ਦਾ ਹੱਕ: ਸੁਰੱਖਿਤ ਉਤ੍ਪਾਦ।",
        "ਸੂਚਨਾ ਦਾ ਹੱਕ: ਮੁੱਲ, ਮਾਤਰਾ, ਵਾਰੰਟੀ।",
        "ਚੁਣਨ ਦਾ ਹੱਕ: ਕੋਈ ਜ਼ਬਰਦਸਤ ਬੰਡਲਿੰਗ ਨਹੀਂ।",
        "ਸੁਣਿਆ ਜਾਣ ਦਾ ਹੱਕ।",
        "ਹੱਲ ਦਾ ਹੱਕ: ਸ਼ਿਕਾਇਤ ਅਤੇ ਮੁਆਵਜ਼ਾ।",
      ],
      whatToDo: [
        "ଚଲାଣ/ବିଲ ଏବଂ ୱାରେଣ୍ଟି କାର୍ଡ ରଖନ୍ତୁ।",
        "ପ୍ରଥମ ବିକ୍ରେତା/କୋଂପନିକୁ ଲିଖିତ ରୂପରେ (ଇମେଲ/ଶ୍ଵାଟ୍ସାପ ସ୍କ୍ରିନ) ଅଭିଯୋଗ ଦାଖଲ କରନ୍ତୁ।",
        "ସମାଧାନ ନ ହେଲେ ଗ୍ରାହକ ଅଭିଯୋଗ ଦାଖଲ କରନ୍ତୁ (Complaint Guide ଦେଖନ୍ତୁ)।",
      ],
    },
  },
};

export const complaintGuideTranslations = {
  "fir": {
    "en": {
      "title": "FIR Filing (Police Station)",
      "badge": "Step-by-step",
      "steps": [
        "Step 1: Write your complaint in simple language (who/what/when/where).",
        "Step 2: Carry ID proof (Aadhaar/Driving license etc.) if possible.",
        "Step 3: Visit the nearest police station / concerned station.",
        "Step 4: Ask for FIR number and a free copy (it's your right).",
        "Step 5: If refused, request to meet SHO / senior officer; also keep written proof."
      ],
      "tips": [
        "Be calm. Stick to facts.",
        "Note names/designations of officers you spoke to.",
        "Keep copies/photos of everything."
      ]
    },
    "hi": {
      "title": "FIR दाखिल करना (पुलिस स्टेशन)",
      "badge": "कदम-दर-कदम",
      "steps": [
        "चरण 1: सरल भाषा में अपनी शिकायत लिखें (कौन/क्या/कब/कहाँ)।",
        "चरण 2: यदि संभव हो तो ID proof (आधार/ड्राइविंग लाइसेंस आदि) लाएं।",
        "चरण 3: निकटतम पुलिस स्टेशन / संबंधित स्टेशन जाएं।",
        "चरण 4: FIR नंबर और एक मुफ्त प्रति माँगें (यह आपका अधिकार है)।",
        "चरण 5: यदि मना किया जाए, तो SHO / वरिष्ठ अधिकारी से मिलने का अनुरोध करें; लिखित प्रमाण भी रखें।"
      ],
      "tips": [
        "शांत रहें। तथ्यों पर टिकें।",
        "जिन अधिकारियों से आपने बात की उनके नाम/पदनाम नोट करें।",
        "सब कुछ की कॉपी/फोटो रखें।"
      ]
    },
    "mr": {
      "title": "FIR दाखल करणे (पोलिस स्टेशन)",
      "badge": "पायरी-पायरी",
      "steps": [
        "पायरी 1: आपली तक्रार साधी भाषेत लिहा (कोण/काय/कधी/कोठे)।",
        "पायरी 2: शक्य असल्यास ID पुरावा (आधार/ड्रायव्हिंग लायसन्स इत्यादी) नेऊन जा।",
        "पायरी 3: जवळचे पोलिस स्टेशन / संबंधित स्टेशनला जा।",
        "पायरी 4: FIR क्रमांक आणि एक मुक्त प्रत मागा (हा तुमचा अधिकार आहे)।",
        "पायरी 5: नकार केल्यास, SHO / वरिष्ठ अधिकाऱ्यांना मिळण्याचा विनंती करा; लेखी पुरावा देखील ठेवा।"
      ],
      "tips": [
        "शांत राहा। तथ्यांवर टिका।",
        "ज्या अधिकाऱ्यांशी तुम्ही बोललात त्यांची नावे/पदनाम नोंद करा।",
        "सर्वकाही ची कॉपी/फोटो ठेवा।"
      ]
    },
    "gu": {
      "title": "FIR દાખલ કરવું (પોલીસ સ્ટેશન)",
      "badge": "પગલું-દર-પગલું",
      "steps": [
        "પગલું 1: તમારી ફરિયાદ સરળ ભાષામાં લખો (કોણ/શું/ક્યારે/ક્યાં)।",
        "પગલું 2: શક્ય હોય તો ID પુરાવો (આધાર/ડ્રાઇવિંગ લાયસન્સ વગેરે) લાવો।",
        "પગલું 3: નજીકના પોલીસ સ્ટેશન / સંબંધિત સ્ટેશને જાઓ।",
        "પગલું 4: FIR નંબર અને વિના ખર્ચે નકલ માંગો (તે તમારો અધિકાર છે)।",
        "પગલું 5: જો નકાર કરવામાં આવે, તો SHO / વરિષ્ઠ અધિકારી સાથે મળવાની વિનંતી કરો; લેખિત પુરાવો પણ રાખો।"
      ],
      "tips": [
        "શાંત રહો। તથ્યો પર રહો।",
        "તમે જેમ અધિકારીઓ સાથે વાત કરી તેમના નામો/હોદ્દો નોંધ કરો।",
        "બધું કોપી/ફોટોગ્રાફ રાખો।"
      ]
    },
    "ta": {
      "title": "FIR தாக்கல் செய்ய (போலீஸ் நிலையம்)",
      "badge": "படி-வாரியாக",
      "steps": [
        "படி 1: உங்கள் புகாரை எளிய மொழியில் எழுதுங்கள் (யார்/என்ன/எப்போது/எங்கே)।",
        "படி 2: முடிந்தால் ID சான்று (ஆதார்/ஓட்டுநர் உரிமை முதலியவை) கொண்டு வாருங்கள்।",
        "படி 3: அருகே போலீஸ் நிலையம் / சம்பந்தப்பட்ட நிலையத்திற்கு வாருங்கள்।",
        "படி 4: FIR எண் மற்றும் இலவச நகல் கேட்டுக் கொள்ளுங்கள் (இது உங்கள் உரிமை)।",
        "படி 5: மறுக்கப்பட்டால், SHO / மூத்த அதிகாரி சந்திக்க வேண்டும் என்று கேட்டுக் கொள்ளுங்கள்; எழுதப்பட்ட சான்றையும் வைத்திருங்கள்।"
      ],
      "tips": [
        "அமைதியாக இருங்கள். உண்மைகளை பின்பற்றுங்கள்।",
        "நீங்கள் பேசிய அதிகாரிகளின் பெயர்கள்/பதவி குறிப்பெடுங்கள்।",
        "எல்லாவற்றின் நகல்/புகைப்படங்களைக் வைத்திருங்கள்।"
      ]
    },
    "te": {
      "title": "FIR ఫైలింగ్ (పోలీస్ స్టేషన్)",
      "badge": "దశ-వారీ",
      "steps": [
        "దశ 1: మీ ఫిర్యాదును సరళ భాషలో వ్రాసుకోండి (ఎవరు/ఏమి/ఎప్పుడు/ఎక్కడ)।",
        "దశ 2: సాధ్యమైతే ID రుజువు (ఆధార్/డ్రైవింగ్ లైసెన్స్ మొదలైనవి) తీసుకొని రండి।",
        "దశ 3: సమీప పోలీస్ స్టేషన్ / సంబంధిత స్టేషన్‌కు వెళ్లండి।",
        "దశ 4: FIR సంఖ్య మరియు ఉచిత కాపీ కోసం అడగండి (ఇది మీ హక్కు)।",
        "దశ 5: తిరస్కరించినట్లయితే, SHO / సీనియర్ ఆఫీసర్‌ను కలవాలని అడగండి; లిఖిత రుజువు కూడా ఉంచండి।"
      ],
      "tips": [
        "శాంతపూర్వకంగా ఉండండి। వాస్తవాలకు టేకు।",
        "మీరు సంభాషణ చేసిన అధిකారుల పేర్లు/హోదాలను గుర్తించండి।",
        "సబకూ కాపీ/ఫోటోలను సంరక్షించండి।"
      ]
    },
    "kn": {
      "title": "FIR ಫೈಲಿಂಗ್ (ಪೋಲೀಸ್ ಠಾಣೆ)",
      "badge": "ಹಂತ-ವಾರ",
      "steps": [
        "ಹಂತ 1: ನಿಮ್ಮ ಫಿರ್ಯಾದಿಯನ್ನು ಸರಳ ಭಾಷೆಯಲ್ಲಿ ಬರೆಯಿರಿ (ಯಾರು/ಏನು/ಯಾವಾಗ/ಎಲ್ಲಿ)।",
        "ಹಂತ 2: ಸಾಧ್ಯವಾದರೆ ID ಪುರಾವೆ (ಆಧಾರ್/ಚಾಲಿಸುವ ಪರವಾನೆ ಇತ್ಯಾದಿ) ತೆಗೆದುಕೊಂಡು ಬನ್ನಿ।",
        "ಹಂತ 3: ಹತ್ತಿರ ಪೋಲೀಸ್ ಠಾಣೆ / ಸಂಬಂಧಿತ ಠಾಣೆಗೆ ಹೋಗಿ।",
        "ಹಂತ 4: FIR ಸಂಖ್ಯೆ ಮತ್ತು ಉಚಿತ ನಕಲಿಗಾಗಿ ಕೇಳಿ (ಇದು ನಿಮ್ಮ ಅಧಿಕಾರ)।",
        "ಹಂತ 5: ನಿರಾಕರಿಸಿದರೆ, SHO / ಸಿನಿಯರ್ ಅಧಿಕಾರಿಯನ್ನು ಭೇಟಿ ಮಾಡುವಂತೆ ಕೇಳಿ; ಲಿಖಿತ ಪುರಾವೆಯನ್ನೂ ಇಡಿ।"
      ],
      "tips": [
        "ಶಾಂತವಾಗಿರಿ। ಸತ್ಯಕ್ಕೆ ಬೇಚುತ್ತೋ।",
        "ನೀವು ಮಾತನಾಡಿದ ಅಧಿಕಾರಿಗಳ ಹೆಸರುಗಳು/ಹುದ್ದೆಗಳನ್ನು ಗಮನಿಸಿ।",
        "ಎಲ್ಲದರ ನಕಲು/ಫೋಟೋಗ್ರಾಫ್‌ಗಳನ್ನು ಇಟ್ಟುಕೋ।"
      ]
    },
    "ml": {
      "title": "FIR ഫൈലിംഗ് (പോലീസ് സ്റ്റേഷൻ)",
      "badge": "ഘട്ടം-വാരിയായ്",
      "steps": [
        "ഘട്ടം 1: നിങ്ങളുടെ പരാതി ലളിതമായ ഭാഷയിൽ എഴുതുക (ആരാണ്/എന്താണ്/എപ്പോൾ/എവിടെ)।",
        "ഘട്ടം 2: സാധ്യമാണെങ്കിൽ ID തെളിവ് (ആധാർ/ഡ്രൈവിംഗ് ലൈസൻസ് മുതലായവ) കൊണ്ടുവരിക।",
        "ഘട്ടം 3: അടുത്തുള്ള പോലീസ് സ്റ്റേഷൻ / ബന്ധപ്പെട്ട സ്റ്റേഷനിലേക്ക് പോകുക।",
        "ഘട്ടം 4: FIR നമ്പർ ഒപ്പം സ്വതന്ത്രമായ പകർപ്പ് കോരുക (ഇത് നിങ്ങളുടെ അവകാശം)।",
        "ഘട്ടം 5: നിരസിച്ചാൽ, SHO / സിനിയർ ഓഫീസറിനെ കാണാൻ അപേക്ഷിക്കുക; രേഖാ സാക്ഷ്യവും സൂക്ഷിക്കുക।"
      ],
      "tips": [
        "ശാന്തരായിരിക്കുക। വസ്തുതകൾക്ക് കാൽനോട്ട് കേൾക്കുക।",
        "നിങ്ങൾ സംസാരിച്ച ഓഫീസർമാരുടെ പേരുകൾ/ദേഹ ചിഹ്നങ്ങൾ ഓർമ്മപ്പെടുത്തുക।",
        "എല്ലാ പകർപ്പ്/ഫോട്ടോഗ്രാഫ് സൂക്ഷിക്കുക।"
      ]
    },
    "pa": {
      "title": "FIR ফাইল করना (पुलिस स्टेशन)",
      "badge": "पग-दर-पग",
      "steps": [
        "पग 1: अपनी शिकायत साधारण भाषा में लिखो (कौन/क्या/कबी/कहाँ)।",
        "पग 2: अगर हो सके तो ID सबूत (आधार/ड्राइविंग लाइसन्स आदि) ले के आओ।",
        "पग 3: नज़दीकी पुलिस स्टेशन / संबंधित स्टेशन जाओ।",
        "पग 4: FIR नंबर और मुफ्त प्रति माँगो (यह तुम्हारा अधिकार है)।",
        "पग 5: अगर मना करें तो SHO / सीनियर अधिकारी को मिलने की बेनती करो; लिखित सबूत भी रखो।"
      ],
      "tips": [
        "शांत रहो। तथ्यों से भंडार।",
        "जो अधिकारियों नाल गल्ल कीती उन्हां दे नाम/हुँदी याद करो।",
        "सभ कुछ दी प्रति/फोटो रखो।"
      ]
    }
  },
  "cyber": {
    "en": {
      "title": "Cyber Crime Complaint (Online)",
      "badge": "Portal guide",
      "steps": [
        "Step 1: If financial fraud: call 1930 immediately.",
        "Step 2: Collect evidence: screenshots, UPI/transaction ID, emails, URLs.",
        "Step 3: Go to the official Cyber Crime Portal.",
        "Step 4: Fill details carefully; upload evidence.",
        "Step 5: Save acknowledgement number and follow up."
      ],
      "tips": [
        "Don't delete chats/emails.",
        "Change passwords and enable 2FA."
      ]
    },
    "hi": {
      "title": "साइबर अपराध शिकायत (ऑनलाइन)",
      "badge": "पोर्टल गाइड",
      "steps": [
        "चरण 1: यदि वित्तीय धोखाधड़ी है: तत्काल 1930 पर कॉल करें।",
        "चरण 2: सबूत एकत्र करें: स्क्रीनशॉट, UPI/लेनदेन ID, ईमेल, URL।",
        "चरण 3: आधिकारिक साइबर अपराध पोर्टल पर जाएं।",
        "चरण 4: विवरण सावधानीपूर्वक भरें; सबूत अपलोड करें।",
        "चरण 5: स्वीकृति संख्या सहेजें और अनुवर्ती कार्रवाई करें।"
      ],
      "tips": [
        "चैट/ईमेल न हटाएं।",
        "पासवर्ड बदलें और 2FA सक्षम करें।"
      ]
    },
    "mr": {
      "title": "साइबर अपराध तक्रार (ऑनलाइन)",
      "badge": "पोर्टल गाइड",
      "steps": [
        "पायरी 1: आर्थिक धोखाधड़ी असल्यास: तत्काळ 1930 वर कॉल करा।",
        "पायरी 2: पुरावे गोळा करा: स्क्रीनशॉट, UPI/व्यवहार ID, ईमेल, URL।",
        "पायरी 3: अधिकृत साइबर अपराध पोर्टलवर जा।",
        "पायरी 4: विवरण सावधानीपूर्वक भरा; पुरावे अपलोड करा।",
        "पायरी 5: स्वीकृति क्रमांक जतन करा आणि अनुवर्ती केले करा।"
      ],
      "tips": [
        "चैट/ईमेल हटवू नका।",
        "पासवर्ड बदला आणि 2FA सक्षम करा।"
      ]
    },
    "gu": {
      "title": "સાયબર ક્રાઇમ ફરિયાદ (ઑનલાઇન)",
      "badge": "પોર્ટલ ગાઇડ",
      "steps": [
        "પગલું 1: આર્થિક છેતરપિંડી હોય તો: તરત 1930 પર કॉલ કરો।",
        "પગલું 2: પુરાવા એકત્રિત કરો: સ્ક્રીનશૉટ્સ, UPI/લેનદેન ID, ઈમેલ, URL।",
        "પગલું 3: સત્તાવાર સાયબર ક્રાઇમ પોર્ટલ પર જાઓ।",
        "પગલું 4: વિગતો સાવધાનીથી ભરો; પુરાવા અપલોડ કરો।",
        "પગલું 5: સ્વીકૃતિ નંબર સાચવો અને અનુસરણ કરો।"
      ],
      "tips": [
        "ચેટ/ઈમેલ કાઢી નાખશો નહીં।",
        "પાસવર્ડ બદલો અને 2FA સક્ષમ કરો।"
      ]
    },
    "ta": {
      "title": "சைபர் குற்ற புகாரி (ஆன்லைன்)",
      "badge": "போர்ட்டல் வழிகாட்டி",
      "steps": [
        "படி 1: நிதி வஞ்சனை இருந்தால்: உடனே 1930 இல் அழைக்கவும்।",
        "படி 2: ஆதாரங்களை சேகரிக்கவும்: திரைப்படங்கள், UPI/பரிவர்த்தனை ID, ஈமெய்ல், URL।",
        "படி 3: அதிகாரிய சைபர் குற்ற போர்ட்டலுக்கு செல்லவும்।",
        "படி 4: விபரங்களை கவனமாக நிரப்பவும்; ஆதாரங்களை பதிவேற்றவும்।",
        "படி 5: ஆணை எண்ணைக் சேமித்து பின்தொடர்ந்து வரவும்।"
      ],
      "tips": [
        "சேட்/ஈமெய்ல் தொலைக்க வேண்டாம்।",
        "கடவுச்சொல்லை மாற்றி 2FA ஐ இயக்கவும்।"
      ]
    },
    "te": {
      "title": "సైబర్ నేరాలపై ఫిర్యాదు (ఆన్‌లైన్)",
      "badge": "పోర్టల్ గైడ్",
      "steps": [
        "దశ 1: ఆర్థిక మోసం ఉన్నట్లయితే: తక్షణమే 1930కి కాల్ చేయండి।",
        "దశ 2: సాక్ష్యాలను సంగ్రహించండి: స్క్రీన్‌షాట్‌లు, UPI/లావాదేవీ ID, ఈమెల్‌లు, URL।",
        "దశ 3: అధికారిక సైబర్ నేరాల పోర్టల్‌కు వెళ్లండి।",
        "దశ 4: వివరాలను జాగ్రత్తగా నింపండి; సాక్ష్యాలను అప్‌లోడ్ చేయండి।",
        "దశ 5: ఆమోదన సంఖ్యను సంరక్షించండి మరియు అనుసరించండి।"
      ],
      "tips": [
        "చాట్‌లు/ఈమెల్‌లను తొలగించవద్దు।",
        "పాస్‌వర్డ్‌ను మార్చండి మరియు 2FA ని ప్రారంభించండి।"
      ]
    },
    "kn": {
      "title": "ಸೈಬರ್ ಅಪರಾಧ ಫಿರ್ಯಾದಿ (ಆನ್‌ಲೈನ್)",
      "badge": "ಪೋರ್ಟಲ್ ಗೈಡ್",
      "steps": [
        "ಹಂತ 1: ಆರ್ಥಿಕ ವಂಚನೆ ಇದ್ದರೆ: ತಕ್ಷಣ 1930 ಕೆ ಕರೆ ಮಾಡಿ।",
        "ಹಂತ 2: ಸಾಕ್ಷ್ಯಗಳನ್ನು ಸಂಗ್ರಹಿಸಿ: ಸ್ಕ್ರೀನ್‌ಶಾಟ್‌ಗಳು, UPI/ವ್ಯವಹಾರ ID, ಇಮೇಲ್‌ಗಳು, URL।",
        "ಹಂತ 3: ಸರಕಾರಿ ಸೈಬರ್ ಅಪರಾಧ ಪೋರ್ಟಲ್‌ಗೆ ಹೋಗಿ।",
        "ಹಂತ 4: ವಿವರಣೆಗಳನ್ನು ಎಚ್ಚರಿಕೆಯಿಂದ ಭರ್ತಿ ಮಾಡಿ; ಸಾಕ್ಷ್ಯಗಳನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ।",
        "ಹಂತ 5: ಸ್ವೀಕೃತಿ ಸಂಖ್ಯೆಯನ್ನು ಸಾಮರ್ಥ್ಯವಾಗಿ ಮತ್ತು ಅನುಸರಣೆ ಮಾಡಿ।"
      ],
      "tips": [
        "ಚ್ಯಾಟ್‌ಗಳು/ಇಮೇಲ್‌ಗಳನ್ನು ಅಳಿಸುವುದಿಲ್ಲ।",
        "ಪಾಸವರ್ಡ್ ಬದಲಿಸಿ ಮತ್ತು 2FA ಅನ್ನು ಸಕ್ರಿಯಗೊಳಿಸಿ।"
      ]
    },
    "ml": {
      "title": "സൈബര് ക്രൈം പരാതി (ഓൺലൈൻ)",
      "badge": "പോര്ട്ടൽ ഗൈഡ്",
      "steps": [
        "ഘട്ടം 1: സാമ്പത്തിക ക്ഷതി ഉണ്ടെങ്കിൽ: ഉടൻ 1930 കൊ കോൾ ചെയ്യുക।",
        "ഘട്ടം 2: തെളിവുകൾ ശേഖരിക്കുക: സ്ക്രീൻസ്ന്‍‌ാപ്പ്, UPI/ഇടപാടു ID, ഇമെയിലുകൾ, URL।",
        "ഘട്ടം 3: ഔദ്യോഗിക സൈബര് അപരാധ പോർട്ടലിലേക്കു പോകുക।",
        "ഘട്ടം 4: വിവരണങ്ങൾ ശ്രദ്ധയോടെ നിറയ്കുക; തെളിവുകൾ അപ്ലോഡ് ചെയ്യുക।",
        "ഘട്ടം 5: അനുമതി സംഖ്യ സംരക്ഷിക്കുക ഓപ്പ് പിന്നീട് പിന്തുടരുക।"
      ],
      "tips": [
        "ചാറ്റ്/ഇമെയിലുകൾ ഇല്ലാതാക്കരുത്।",
        "പാസ്വേഡ് മാറ്റുക ഓപ്പ് 2FA സജ്ജമാക്കുക।"
      ]
    },
    "pa": {
      "title": "ਸਾਈਬਰ ਅਪਰਾਧ ਮੁਲਾਜ਼ਾ (ਆਨਲਾਈਨ)",
      "badge": "ਪੋਰਟਲ ਗਾਈਡ",
      "steps": [
        "ਤਾਲ 1: ਆਰਥਿਕ ਜਾਲ ਹੋ ਤਾ: ਤਾਖ 1930 ਕੋ ਫੋਨ ਕਰਾ।",
        "ਤਾਲ 2: ਸਬੂਤ ਸੰਕ: ਸਕ੍ਰੀਨ ਸ਼ਾਟ, UPI/ਲੇਨਦੇਨ ID, ਈਮੇਲ, URL।",
        "ਤਾਲ 3: ਅਧਿਕਾਰ ਸਾਈਬਰ ਅਪਰਾਧ ਪੋਰਟਲ ਵੱਲ ਜਾ।",
        "ਤਾਲ 4: ਵੇਰਵੇ ਜਿਆਨ ਨਾਲ ਭਰੋ; ਸਬੂਤ ਅਪਲੋਡ ਕਰਾ।",
        "ਤਾਲ 5: ਮਨਜ਼ੂਰ ਨੰਬਰ ਬਚਾ ਤੇ ਪਾਲਣਾ ਕਰਾ।"
      ],
      "tips": [
        "ਚੈਟ/ਈਮੇਲ ਮਿਟਾਓ ਨਾ।",
        "ਪਾਸਵਰਡ ਬਦਲ ਅਤੇ 2FA ਆਨ ਕਰਾ।"
      ]
    }
  },
  "consumer": {
    "en": {
      "title": "Consumer Complaint (Online/Offline)",
      "badge": "Practical steps",
      "steps": [
        "Step 1: Keep bill/invoice and warranty details.",
        "Step 2: Write to seller/company (email/WhatsApp) and keep proof.",
        "Step 3: If not resolved, file a complaint via consumer forum process.",
        "Step 4: Attach all documents and timeline.",
        "Step 5: Track your complaint and attend hearings if needed."
      ],
      "tips": [
        "Create a timeline: date → issue → response.",
        "Ask for written confirmation."
      ]
    },
    "hi": {
      "title": "उपभोक्ता शिकायत (ऑनलाइन/ऑफलाइन)",
      "badge": "व्यावहारिक कदम",
      "steps": [
        "चरण 1: बिल/चालान और वारंटी विवरण रखें।",
        "चरण 2: विक्रेता/कंपनी को लिखें (ईमेल/व्हाट्सएप) और प्रमाण रखें।",
        "चरण 3: यदि समाधान न हो, तो उपभोक्ता मंच प्रक्रिया के माध्यम से शिकायत दर्ज करें।",
        "चरण 4: सभी दस्तावेज और समयरेखा संलग्न करें।",
        "चरण 5: अपनी शिकायत को ट्रैक करें और यदि आवश्यक हो तो सुनवाई में शामिल हों।"
      ],
      "tips": [
        "समयरेखा बनाएं: तारीख → समस्या → प्रतिक्रिया।",
        "लिखित पुष्टि माँगें।"
      ]
    },
    "mr": {
      "title": "ग्राहक तक्रार (ऑनलाइन/ऑफलाइन)",
      "badge": "व्यावहारिक पायरी",
      "steps": [
        "पायरी 1: बिल/चालान आणि वारंटी तपशील ठेवा।",
        "पायरी 2: विक्रेता/कंपनीला लिहा (ईमेल/व्हाट्सअँप) आणि पुरावा ठेवा।",
        "पायरी 3: समाधान न झाल्यास, ग्राहक फोरम प्रक्रियेद्वारे तक्रार दाखल करा।",
        "पायरी 4: सर्व दस्तऐवज आणि समयरेखा संलग्न करा।",
        "पायरी 5: आपली तक्रार ट्रॅक करा आणि आवश्यकता असल्यास सुनावणीला हजर व्हा।"
      ],
      "tips": [
        "समयरेखा तयार करा: तारीख → समस्या → प्रतिक्रिया।",
        "लेखी पुष्टी मागा।"
      ]
    },
    "gu": {
      "title": "ગ્રાહક ફરિયાદ (ઑનલાઇન/ઑફલાઇન)",
      "badge": "વ્યાવહારિક પગલું",
      "steps": [
        "પગલું 1: બિલ/ચાલણ અને વોરંટી વિગતો રાખો।",
        "પગલું 2: વિક્રેતા/કંપનીને લિખો (ઈમેલ/WhatsApp) અને પુરાવો રાખો।",
        "પગલું 3: જો ઉકેલાયું ન હોય, તો ગ્રાહક ફોરમ પ્રક્રિયા દ્વારા ફરિયાદ નોંધવો।",
        "પગલું 4: તમામ દસ્તાવેજો અને સમયરેખા જોડો।",
        "પગલું 5: તમારી ફરિયાદને ટ્રૅક કરો અને જરૂરી હોય તો સુનાવણીમાં હાજર થાઓ।"
      ],
      "tips": [
        "સમયરેખા બનાવો: તારીખ → સમસ્યા → પ્રતિક્રિયા।",
        "લેખી પુષ્ટિ માંગો।"
      ]
    },
    "ta": {
      "title": "நுகர்வோர் புகாரி (ஆன்லைன்/ஆஃப்லைன்)",
      "badge": "പractical steps",
      "steps": [
        "படி 1: பாடം/வண்டி மற்றும் வாரண்டி விபரங்கள் வைத்திருக்கவும்।",
        "படி 2: விற்பனைக்காரர்/கோம்பனிக்கு எழுதுங்கள் (ईमेल/WhatsApp) மற்றும் பிரூபு வைத்திருங்கள்।",
        "படி 3: தீர்க்கப்படவில்லை என்றால், நுகர்வோர் மன்ற செயல்முறை மூலம் புகாரை தாக்கல் செய்யுங்கள்।",
        "படி 4: அனைத்து ஆவணங்களும் நேர-கால விபரணையும் இணைக்கவும்।",
        "படி 5: உங்கள் புகாரை பின்வாங்கவும் மற்றும் தேவைப்பட்டால் கேட்டுக்குள் கலந்தகோலம் செய்யவும்।"
      ],
      "tips": [
        "நேரக்கெட்டை உருவாக்குக: நாள் → பிரச்சனை → பிரதிபலிப்பு।",
        "எழுதப்பட்ட உறுதியைக் கேட்டுக்கொள்ளுங்கள்।"
      ]
    },
    "te": {
      "title": "వినియోగదారు ఫిర్యాదు (ఆన్‌లైన్/ఆఫ్‌లైన్)",
      "badge": "ఆచరణీయ దశలు",
      "steps": [
        "దశ 1: బిల్/చలన పత్రం మరియు వారంటీ వివరాలను ఉంచండి।",
        "దశ 2: విక్రయకర్త/సంస్థకు రాయండి (ईमेल/WhatsApp) మరియు రుజువు ఉంచండి।",
        "దశ 3: పరిష్కరించకపోతే, వినియోగదారు ఫోరమ్ ప్రక్రియ ద్వారా ఫిర్యాదు దాఖలు చేయండి।",
        "దశ 4: అన్ని నిబద్ధతలు మరియు సమయ-రేఖ జత చేయండి।",
        "దశ 5: మీ ఫిర్యాదిని ట్రాక్ చేయండి మరియు అవసరమైతే విచారణలలో ఉండండి।"
      ],
      "tips": [
        "సమయ-సంఖ్యా తయారు చేయండి: తేదీ → సమస్య → ప్రతిస్పందన।",
        "రాసిన నిర్ధారణ కోసం అడగండి।"
      ]
    },
    "kn": {
      "title": "ಗ್ರಾಹಕ ಫಿರ್ಯಾದಿ (ಆನ್‌ಲೈನ್/ಆಫ್‌ಲೈನ್)",
      "badge": "ಪ್ರಾಯೋಗಿಕ ಹಂತಗಳು",
      "steps": [
        "ಹಂತ 1: ಬಿಲ್/ಚಲನ ಪತ್ರ ಮತ್ತು ವಾರಂಟಿ ವಿವರಗಳನ್ನು ಇಡಿ।",
        "ಹಂತ 2: ವಿಕ್ರಯಕೆ/ಕೋಂಪನಿಗೆ ಬರೆಯಿರಿ (ईमेल/WhatsApp) ಮತ್ತು ಸಾಕ್ಷ್ಯ ಇಡಿ।",
        "ಹಂತ 3: ಪರಿಹರಿಸದಿದ್ದರೆ, ಗ್ರಾಹಕ ಫೋರಮ್ ಪ್ರಕ್ರಿಯೆಯ ಮೂಲಕ ಫಿರ್ಯಾದಿ ಸಲ್ಲಿಸಿ।",
        "ಹಂತ 4: ಎಲ್ಲಾ ದಸ್ತಾವೇಜುಗಳು ಮತ್ತು ಸಮಯ-ರೇಖೆಯನ್ನು ಲಗತ್ತುಪಡಿಸಿ।",
        "ಹಂತ 5: ನಿಮ್ಮ ಫಿರ್ಯಾದಿಯನ್ನು ಟ್ರ್ಯಾಕ್ ಮಾಡಿ ಮತ್ತು ಅಗತ್ಯವಿದ್ದರೆ ಟ್ರೈಲ್‌ನಲ್ಲಿ ಹಾಜರಾಗಿ।"
      ],
      "tips": [
        "ಸಮಯ-ಲೈನ್ ಸಾಕ್ಷ್ಯ ಸಿದ್ಧಾರ್ಥಗಳು: ದಿನಾಂಕ → ಸಮಸ್ಯೆ → ಪ್ರತಿಕ್ರಿಯೆ।",
        "ಲಿಖಿತ ದೃಢೀಕರಣಕ್ಕಾಗಿ ಕೇಳಿ।"
      ]
    },
    "ml": {
      "title": "ഭോക്താ പരാതി (ഓൺലൈൻ/ഓഫ്‌ലൈൻ)",
      "badge": "പ്രായോഗിക ഘട്ടങ്ങൾ",
      "steps": [
        "ഘട്ടം 1: ബിൽ/ചാലണ മേലുദ്യോഗ വിവരങ്ങൾ സംരക്ഷിക്കുക।",
        "ഘട്ടം 2: വിതരണക്കാരൻ/കമ്പനിയെ എഴുതുക (ईमেल/WhatsApp) സാക്ഷ്യ സംരക്ഷിക്കുക।",
        "ഘട്ടം 3: പരിഹരിച്ചെങ്കിൽ, ഭോക്താ ഫോറം പ്രക്രിയ പരാതി ഫയൽ ചെയ്യുക।",
        "ഘട്ടം 4: എല്ലാ ഡോക്യുമെന്റുകളും സമയ-വിപരീതം ചേർക്കുക।",
        "ഘട്ടം 5: നിങ്ങളുടെ പരാതി സൂക്ഷ്മപരിപാലനം ചെയ്യുക ആവശ്യക്കതൈമ ട്രയലിൽ സാൽ।"
      ],
      "tips": [
        "സമയ-വിപരീതം സാക്ഷ്യ തയ്യാറാക്കുക: തീയതി → പ്രശ്നം → പ്രതികരണം।",
        "ലിഖിത സ്ഥിരീകരണത്തിനായി അഭ്യർത്ഥിക്കുക।"
      ]
    },
    "pa": {
      "title": "ಭೋಗತಾ ಶಿಕಾಯತ (ਆنਲाइন/ਆฟлाइन)",
      "badge": "ਵ್ಯাਵ್ಹाริಕ ತೋ",
      "steps": [
        "ತೋ 1: ಬಿಲ್/ಚಾಲಣ ಮತ್ತು ವಾರಂಟಿ ವಿವರರಾಂಶ ಹಿಡಿಯಿರಿ।",
        "ತೋ 2: ವಿಕ್ರಯಕಾರನಿಗೆ/ಕೋಂಪನಿಗೆ ಬರೆಯಿರಿ (ईमेल/WhatsApp) ಮತ್ತು ಸಾಕ್ಷ್ಯ ಹಿಡಿಯಿರಿ।",
        "ತೋ 3: ಸಮಾಧಾನಕ್ಕೆ ಬಿಡುತ್ತಿಲ್ಲದೆ, ಗ್ರಾಹಕ ಸಭೆ ಪ್ರಕ್ರಿಯೆಯಿಂದ ಫಿರ್ಯಾದನ್ನು ಫೈಲ್ ಮಾಡಿ।",
        "ತೋ 4: ಎಲ್ಲಾ ಪ್ರಲೇಖ ಮತ್ತು ಸಮಯ-ಅನುಕ್ರಮ ಜೋಡಿಸಿ।",
        "ತೋ 5: ನಿಮ್ಮ ಫಿರ್ಯಾದನ್ನು ಟ್ರ್ಯಾಕ್ ಮಾಡಿ ಮತ್ತು ಅಗತ್ಯವಾಗಿ ಮೋಟೋರಿಂಗ್‌ನಲ್ಲಿ ಹಾಜರಿದ್ದಾರೆ।"
      ],
      "tips": [
        "ಸಮಯ-ರೇಖೆ ಅನುಕ್ರಮ ಸಿದ್ಧಾರ್ಥ: ದಿನನಾಂಕ → ಸಮಸ್ಯೆ → ಸಮಾಧಾನ।",
        "ಲಿಖಿತ ಪಾಲನೆಗಳಿಗಾಗಿ ಕೇಳಿ।"
      ]
    }
  }
};

// eslint-disable-next-line
export default null;