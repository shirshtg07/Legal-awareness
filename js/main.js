import {
  routes,
  quickLinks,
  searchIndex,
  emergency,
  rightsCategories,
  complaintGuides,
  cyberCrimes,
  cyberImmediateSteps,
  legalTerms,
  legalTermCategories,
  legalTermsTranslations,
  faqItems,
  slug,
  audienceCards,
  pdfGuides,
  downloadsSection,
  uiText,
  homeHelpCards,
  homeWhyMatters,
  heroBadges,
  noteAboutVideos,
  askQuestionPrompts,
  contentDisclaimerShort,
  lastUpdated,
  supportedLanguages,
  rightsTranslations,
  complaintGuideTranslations,
  cyberImmediateStepsTranslations,
  cyberCrimesTranslations,
} from "./data.js";

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

function escapeHtml(s){
  return String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function normalizeText(s){
  return String(s || "")
    .toLowerCase()
    .replace(/[\u2018\u2019\u201C\u201D]/g, "'")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
}

function tokensOf(s){
  const t = normalizeText(s).split(/\s+/).filter(Boolean);
  // Keep small Hindi words too; remove very short Latin noise
  return t.filter(x => x.length >= 2 || /[\u0900-\u097F]/.test(x));
}

function hasAny(hay, words){
  for(const w of words){
    if(hay.includes(w)) return true;
  }
  return false;
}

function scoreFaqMatch(queryText){
  const qNorm = normalizeText(queryText);
  const qTokens = new Set(tokensOf(queryText));

  let best = { score: 0, item: null };
  for(const item of faqItems){
    const hay = normalizeText(item.q + " " + item.a + " " + (item.tags || []).join(" "));
    let score = 0;

    // Token overlap
    for(const tok of qTokens){
      if(hay.includes(tok)) score += 2;
    }

    // Phrase boosts
    if(qNorm.includes("1930")) score += hay.includes("1930") ? 10 : 0;
    if(qNorm.includes("fir") || qNorm.includes("एफआईआर") || qNorm.includes("थाना")) score += hay.includes("fir") ? 6 : 0;
    if(qNorm.includes("consumer") || qNorm.includes("refund") || qNorm.includes("invoice") || qNorm.includes("bill")) score += hay.includes("consumer") ? 6 : 0;

    if(score > best.score) best = { score, item };
  }

  return best;
}

function detectIntent(userText){
  const q = normalizeText(userText);

  const cyberWords = ["cyber", "online", "fraud", "scam", "phishing", "otp", "upi", "bank", "hacked", "hack", "sms", "link", "loan", "lottery", "telegram", "whatsapp", "instagram", "facebook", "gmail", "paytm", "phonepe", "gpay", "googlepay", "bhim", "transaction", "debit", "credited", "upi", "रुपये", "पैसे", "फ्रॉड", "ठगी", "ओटीपी"];
  const firWords = ["fir", "police", "thana", "station", "complaint", "theft", "stolen", "lost", "assault", "harassment", "violence", "मारपीट", "चोरी", "थाना", "पुलिस", "शिकायत", "एफआईआर"];
  const consumerWords = ["consumer", "refund", "return", "warranty", "bill", "invoice", "defective", "damaged", "service", "delivery", "product", "order", "amazon", "flipkart", "complain", "उपभोक्ता", "रिफंड", "बिल", "गारंटी", "खराब"];
  const womenWords = ["women", "woman", "girl", "domestic", "dowry", "harassment", "stalking", "molest", "महिला", "छेड़", "दहेज", "घरेलू", "उत्पीड़न"];
  const childWords = ["child", "kid", "minor", "student", "बच्च", "बाल"];

  const isCyber = hasAny(q, cyberWords);
  const isFir = hasAny(q, firWords);
  const isConsumer = hasAny(q, consumerWords);
  const isWomen = hasAny(q, womenWords);
  const isChild = hasAny(q, childWords);

  // More specific cyber financial
  const cyberFinancial = isCyber && hasAny(q, ["upi", "bank", "otp", "transaction", "debit", "credited", "money", "amount", "paisa", "पैसे", "रुपये", "1930"]);

  if(cyberFinancial) return { type: "cyber_financial", confidence: 0.85 };
  if(isCyber) return { type: "cyber_general", confidence: 0.72 };
  if(isConsumer) return { type: "consumer", confidence: 0.72 };
  if(isFir) return { type: "fir", confidence: 0.72 };
  if(isWomen) return { type: "women_safety", confidence: 0.65 };
  if(isChild) return { type: "child_safety", confidence: 0.60 };

  return { type: "unknown", confidence: 0.30 };
}

function buildGuidance(userText){
  const intent = detectIntent(userText);
  const bestFaq = scoreFaqMatch(userText);
  const strongFaq = bestFaq.item && bestFaq.score >= 10;

  const base = {
    intent,
    bestFaq,
    title: "Suggested next steps / अगला कदम",
    bullets: [],
    ctas: [],
    note: "Awareness only — not legal advice.",
  };

  if(intent.type === "cyber_financial"){
    return {
      ...base,
      title: "Cyber fraud (money/UPI/bank) — act fast / तुरंत करें",
      bullets: [
        "Call 1930 immediately (India cyber fraud helpline).",
        "Contact your bank/UPI app and request to freeze/raise dispute.",
        "Save evidence: transaction ID, screenshots, phone numbers, URLs.",
        "Change passwords and enable 2FA (email, bank, UPI app).",
        "Report on the official cyber portal and keep acknowledgement number.",
      ],
      ctas: [
        { label: "Call 1930", href: "tel:1930", className: "btn danger" },
        { label: "Report Cyber Crime Now", href: "https://cybercrime.gov.in/", className: "btn danger", external: true },
        { label: "Step-by-step guide", href: "complaint-guide.html#cyber", className: "btn primary" },
        { label: "Download Cyber Guide (PDF)", href: "assets/pdf/cyber-guide.pdf", className: "btn" },
      ],
      extra: strongFaq ? bestFaq.item : null,
    };
  }

  if(intent.type === "cyber_general"){
    return {
      ...base,
      title: "Cyber issue — quick steps / साइबर मदद",
      bullets: [
        "Stop: don’t share OTP/PIN/password.",
        "Save proof: screenshots, emails, messages, links.",
        "Secure accounts: change passwords + enable 2FA.",
        "If money involved: call 1930 first.",
        "Report using the official cyber portal.",
      ],
      ctas: [
        { label: "Cyber Help page", href: "cyber-help.html", className: "btn primary" },
        { label: "Report Cyber Crime Now", href: "https://cybercrime.gov.in/", className: "btn danger", external: true },
        { label: "Download Cyber Guide (PDF)", href: "assets/pdf/cyber-guide.pdf", className: "btn" },
      ],
      extra: strongFaq ? bestFaq.item : null,
    };
  }

  if(intent.type === "fir"){
    return {
      ...base,
      title: "Police complaint / FIR — step-by-step",
      bullets: [
        "Write a short complaint: who/what/when/where (facts only).",
        "Carry ID proof if possible.",
        "Visit the concerned police station and request FIR registration.",
        "Ask for FIR number and a free copy.",
        "If refused: request to meet SHO/senior officer; keep written proof.",
      ],
      ctas: [
        { label: "FIR guide", href: "complaint-guide.html#fir", className: "btn primary" },
        { label: "Download FIR Guide (PDF)", href: "assets/pdf/fir-guide.pdf", className: "btn" },
        { label: "Open Emergency Help", action: "openEmergency", className: "btn danger" },
      ],
      extra: strongFaq ? bestFaq.item : null,
    };
  }

  if(intent.type === "consumer"){
    return {
      ...base,
      title: "Consumer complaint — practical steps / उपभोक्ता शिकायत",
      bullets: [
        "Keep bill/invoice and warranty proof.",
        "Complain to seller/company in writing (email/WhatsApp) and save proof.",
        "Make a simple timeline: date → issue → response.",
        "If not resolved, file a consumer complaint with all documents.",
        "Keep acknowledgement/receipt and track status.",
      ],
      ctas: [
        { label: "Consumer guide", href: "complaint-guide.html#consumer", className: "btn primary" },
        { label: "Download Consumer Guide (PDF)", href: "assets/pdf/consumer-guide.pdf", className: "btn" },
        { label: "Call 1915", href: "tel:1915", className: "btn" },
      ],
      extra: strongFaq ? bestFaq.item : null,
    };
  }

  if(intent.type === "women_safety"){
    return {
      ...base,
      title: "Safety first — women’s help / सुरक्षा पहले",
      bullets: [
        "If immediate danger: call 112 now.",
        "Go to a safe place and contact a trusted person.",
        "Save evidence safely (messages, call logs, photos).",
        "Use Emergency Help to call helplines.",
      ],
      ctas: [
        { label: "Call 112", href: "tel:112", className: "btn danger" },
        { label: "Women Helpline 1091", href: "tel:1091", className: "btn" },
        { label: "Open Emergency Help", action: "openEmergency", className: "btn danger" },
      ],
      extra: strongFaq ? bestFaq.item : null,
    };
  }

  if(intent.type === "child_safety"){
    return {
      ...base,
      title: "For kids — tell a trusted adult / बच्चों के लिए",
      bullets: [
        "STOP and do not share photos/OTP/password.",
        "Tell a trusted adult (parent/teacher/guardian) immediately.",
        "If unsafe: call 1098 (Child Helpline) or 112.",
      ],
      ctas: [
        { label: "Call 1098", href: "tel:1098", className: "btn danger" },
        { label: "Open Emergency Help", action: "openEmergency", className: "btn danger" },
      ],
      extra: strongFaq ? bestFaq.item : null,
    };
  }

  // Unknown: show best FAQ if any, and ask clarifying question.
  if(bestFaq.item && bestFaq.score >= 6){
    return {
      ...base,
      title: "Closest match — try this / सबसे करीब जवाब",
      bullets: [bestFaq.item.a],
      ctas: [
        { label: "Complaint Guide", href: "complaint-guide.html", className: "btn primary" },
        { label: "Cyber Help", href: "cyber-help.html", className: "btn danger" },
        { label: "Legal Terms", href: "legal-terms.html", className: "btn" },
      ],
      extra: null,
      followUp: "Which one is your case? 1) Online fraud 2) Police/FIR 3) Consumer refund",
    };
  }

  return {
    ...base,
    title: "Tell me a little more / थोड़ा और बताइए",
    bullets: [
      "What happened? / क्या हुआ?",
      "When did it happen? / कब हुआ?",
      "Any proof (screenshots/bill/transaction ID)? / कोई सबूत?",
      "Is it: cyber fraud, FIR/police, or consumer issue?",
    ],
    ctas: [
      { label: "Cyber Help", href: "cyber-help.html", className: "btn danger" },
      { label: "Complaint Guide", href: "complaint-guide.html", className: "btn primary" },
    ],
  };
}

function renderGuidanceHtml(userText){
  const g = buildGuidance(userText);
  const faqHtml = g.extra ? `
    <div class="card" style="padding:12px;margin-top:10px;background:rgba(241,245,249,.6)">
      <b>Related FAQ</b>
      <div style="color:#475569;margin-top:6px">${escapeHtml(g.extra.q)}</div>
      <div style="color:#475569;margin-top:6px">${escapeHtml(g.extra.a)}</div>
    </div>
  ` : "";

  const buttons = (g.ctas || []).map(c => {
    if(c.action){
      return `<button class="${escapeHtml(c.className || "btn")}" type="button" data-action="${escapeHtml(c.action)}">${escapeHtml(c.label)}</button>`;
    }
    const rel = c.external ? "noopener" : "";
    const target = c.external ? "_blank" : "";
    return `<a class="${escapeHtml(c.className || "btn")}" ${target ? `target=\"${target}\"` : ""} ${rel ? `rel=\"${rel}\"` : ""} href="${escapeHtml(c.href)}">${escapeHtml(c.label)}</a>`;
  }).join(" ");

  const followUp = g.followUp ? `<div style="margin-top:10px;color:#475569"><b>Question:</b> ${escapeHtml(g.followUp)}</div>` : "";

  return `
    <div class="card" style="padding:14px">
      <div class="kicker">✅ ${escapeHtml(g.title)}</div>
      <p style="margin:10px 0 0;color:#475569"><b>You asked:</b> ${escapeHtml(userText)}</p>
      <ul class="list">${(g.bullets || []).map(b => `<li>${escapeHtml(b)}</li>`).join(" ")}</ul>
      ${followUp}
      <div class="badges" style="margin-top:10px">${buttons}</div>
      ${faqHtml}
      <p style="margin:10px 0 0;color:#64748b;font-size:.95rem">${escapeHtml(g.note)}</p>
    </div>
  `;
}

function guidanceToChatText(userText){
  const g = buildGuidance(userText);
  const lines = [];
  lines.push(g.title);
  for(const b of (g.bullets || []).slice(0, 6)) lines.push(`• ${b}`);
  if(g.followUp) lines.push(`\n${g.followUp}`);
  const link = g.ctas?.find(c => {
    const href = typeof c.href === "string" ? c.href : "";
    return href.endsWith(".html") || href.includes(".html#");
  });
  if(link?.href) lines.push(`\nOpen: ${link.href}`);
  // Cyber portal hint
  const portal = g.ctas?.find(c => c.href && String(c.href).includes("cybercrime.gov.in"));
  if(portal?.href) lines.push(`Portal: ${portal.href}`);
  return lines.join("\n");
}

function setActiveNav(){
  const path = location.pathname.split("/").pop() || "index.html";
  for(const a of $$("a.nav-link")){
    const href = a.getAttribute("href") || "";
    if(href === path) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  }
}

function renderNav(){
  const nav = $("#primaryNav");
  const mobileNav = $("#mobileNavLinks");
  if(!nav || !mobileNav) return;

  const linksHtml = routes.map(r => `<a class="nav-link" href="${r.href}">${escapeHtml(r.label)}</a>`).join("");
  nav.innerHTML = linksHtml;
  mobileNav.innerHTML = linksHtml;

  setActiveNav();
}

function initMobileNav(){
  const details = $("#mobileNav");
  if(!details) return;

  const header = $("header.site-header");
  function syncHeaderHeight(){
    if(!header) return;
    const h = Math.max(0, Math.round(header.getBoundingClientRect().height));
    document.documentElement.style.setProperty("--headerH", `${h}px`);
  }
  syncHeaderHeight();
  window.addEventListener("resize", syncHeaderHeight);

  const summary = details.querySelector("summary");
  let closeTimer = null;
  const CLOSE_MS = 200;

  function openMenu(){
    if(closeTimer){
      window.clearTimeout(closeTimer);
      closeTimer = null;
    }
    details.dataset.closing = "false";
    details.setAttribute("open", "");
    syncHeaderHeight();
  }

  function closeMenuAnimated(){
    if(!details.hasAttribute("open")) return;
    if(closeTimer) window.clearTimeout(closeTimer);
    details.dataset.closing = "true";
    closeTimer = window.setTimeout(() => {
      details.removeAttribute("open");
      details.dataset.closing = "false";
      closeTimer = null;
    }, CLOSE_MS);
  }

  // Override native toggle so we can animate close.
  if(summary){
    summary.addEventListener("click", (e) => {
      e.preventDefault();
      if(details.hasAttribute("open")) closeMenuAnimated();
      else openMenu();
    });
  }

  // Close on navigation click.
  details.addEventListener("click", (e) => {
    const a = e.target.closest("a");
    if(a) closeMenuAnimated();
  });

  // ESC closes.
  window.addEventListener("keydown", (e) => {
    if(e.key === "Escape") closeMenuAnimated();
  });

  // Click outside closes.
  document.addEventListener("click", (e) => {
    if(!details.hasAttribute("open")) return;

    const panel = details.querySelector(".card");
    const summary = details.querySelector("summary");
    if(panel && panel.contains(e.target)) return;
    if(summary && summary.contains(e.target)) return;

    closeMenuAnimated();
  });
}

function initSearch(){
  const input = $("#site-search");
  const panel = $("#searchResults");
  if(!input || !panel) return;

  function close(){
    panel.setAttribute("aria-expanded", "false");
    panel.innerHTML = "";
  }

  function open(items){
    panel.setAttribute("aria-expanded", "true");
    panel.innerHTML = items
      .slice(0, 8)
      .map(i => `<a href="${i.href}"><b>${escapeHtml(i.title)}</b><small>${escapeHtml(i.desc || "")}</small></a>`)
      .join("") || `<div style="padding:10px 12px;color:#475569">No results. Try: FIR, 1930, consumer.</div>`;
  }

  input.addEventListener("input", () => {
    const q = input.value.trim().toLowerCase();
    if(!q){ close(); return; }

    const hits = searchIndex.filter(i => {
      const hay = (i.title + " " + (i.desc || "") + " " + (i.tags || []).join(" ")).toLowerCase();
      return hay.includes(q);
    });
    open(hits);
  });

  input.addEventListener("keydown", (e) => {
    if(e.key === "Escape") close();
  });

  document.addEventListener("click", (e) => {
    if(e.target.closest(".search")) return;
    close();
  });
}

function initEmergencyDialog(){
  const openBtn = $("#emergencyOpen");
  const backdrop = $("#emergencyDialog");
  const closeBtn = $("#emergencyClose");
  const body = $("#emergencyBody");

  if(!openBtn || !backdrop || !closeBtn || !body) return;

  body.innerHTML = `
    <p><b>${escapeHtml(emergency.intro)}</b> ${escapeHtml(contentDisclaimerShort)}</p>
    <div class="grid cols-2">
      ${emergency.contacts.map(c => `
        <div class="card feature reveal" style="padding:14px">
          <h3 style="margin:0 0 4px">${escapeHtml(c.label)}</h3>
          <p style="margin:0 0 8px;color:#475569">${escapeHtml(c.note || "")}</p>
          <a class="btn danger" href="${c.href}">Call ${escapeHtml(c.value)}</a>
        </div>
      `).join("")}
    </div>
    <hr class="sep" />
    <div class="badges">
      ${emergency.links.map(l => `<a class="btn small" target="_blank" rel="noopener" href="${l.href}">${escapeHtml(l.label)}</a>`).join("")}
    </div>
  `;

  function open(){
    backdrop.setAttribute("aria-hidden", "false");
    closeBtn.focus();
  }
  function close(){
    backdrop.setAttribute("aria-hidden", "true");
    openBtn.focus();
  }

  openBtn.addEventListener("click", open);
  closeBtn.addEventListener("click", close);
  backdrop.addEventListener("click", (e) => {
    if(e.target === backdrop) close();
  });
  window.addEventListener("keydown", (e) => {
    if(e.key === "Escape") close();
  });
}

function initReveal(){
  const revealEls = $$(".reveal");
  if(!revealEls.length) return;

  const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if(reduceMotion){
    for(const el of revealEls) el.classList.add("is-visible");
    return;
  }

  const io = new IntersectionObserver((entries) => {
    for(const entry of entries){
      if(entry.isIntersecting){
        entry.target.classList.add("is-visible");
        io.unobserve(entry.target);
      }
    }
  }, { threshold: 0.12 });

  for(const el of revealEls) io.observe(el);
}

function initAudio(){
  const listenButtons = $$(".listen-btn");
  if(!listenButtons.length) return;

  const synth = window.speechSynthesis;
  if(!synth){
    for(const b of listenButtons) b.disabled = true;
    return;
  }

  let currentUtterance = null;

  function stop(){
    try{ synth.cancel(); } catch { /* ignore */ }
    currentUtterance = null;
    for(const b of listenButtons){
      b.dataset.state = "idle";
      b.textContent = "Listen / सुनें";
    }
  }

  window.addEventListener("beforeunload", stop);

  for(const btn of listenButtons){
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-target");
      const el = target ? $(target) : null;
      const text = (el ? el.innerText : document.body.innerText).trim();
      if(!text) return;

      if(btn.dataset.state === "speaking"){
        stop();
        return;
      }

      stop();
      const utter = new SpeechSynthesisUtterance(text);
      utter.rate = 1;
      utter.pitch = 1;
      utter.onend = stop;
      utter.onerror = stop;
      currentUtterance = utter;

      for(const b of listenButtons){
        b.dataset.state = "idle";
        b.textContent = "Listen / सुनें";
      }
      btn.dataset.state = "speaking";
      btn.textContent = "Stop / रोकें";

      synth.speak(utter);
    });
  }
}

function renderHome(){
  const root = $("#home");
  if(!root) return;

  const quick = $("#homeQuick");
  const why = $("#homeWhy");
  const help = $("#homeHelp");
  const audiences = $("#homeAudience");
  const downloads = $("#homeDownloads");

  if(quick){
    const wanted = [
      "File a Complaint",
      "Know Your Rights",
      "Cyber Crime Help",
      "Consumer Complaints",
    ];

    const items = wanted
      .map(t => quickLinks.find(q => q.title === t))
      .filter(Boolean);

    quick.innerHTML = items
      .map((q, idx) => {
        const cls = idx < 2 ? "btn primary" : (q.title.includes("Cyber") ? "btn danger" : "btn");
        return `<a class="${cls}" href="${q.href}">${escapeHtml(q.title)}</a>`;
      })
      .join("");
  }

  if(why){
    why.innerHTML = `<ul class="list">${homeWhyMatters.map(x => `<li>${escapeHtml(x)}</li>`).join("")}</ul>`;
  }

  if(help){
    help.innerHTML = homeHelpCards.map(c => `
      <div class="card feature reveal">
        <div class="kicker">${escapeHtml(c.icon)} ${escapeHtml(c.title)}</div>
        <p style="margin-top:10px">${escapeHtml(c.desc)}</p>
      </div>
    `).join("");
  }

  if(audiences){
    audiences.innerHTML = audienceCards.map(a => `
      <div class="card feature reveal">
        <h3 style="margin:0 0 6px">${escapeHtml(a.title)}</h3>
        <ul class="list">${a.points.map(p => `<li>${escapeHtml(p)}</li>`).join("")}</ul>
      </div>
    `).join("");
  }

  if(downloads){
    downloads.innerHTML = `
      <p class="lead">${escapeHtml(downloadsSection.desc)}</p>
      <div class="badges">
        ${pdfGuides.map(g => `<a class="btn small" href="${g.href}" download>${escapeHtml(g.label)}</a>`).join("")}
      </div>
    `;
  }

  const badgeWrap = $("#heroBadges");
  if(badgeWrap){
    badgeWrap.innerHTML = heroBadges.map(b => `<span class="badge">${escapeHtml(b.label)}</span>`).join("");
  }

  const videoNote = $("#videoNote");
  if(videoNote) videoNote.textContent = noteAboutVideos;
}

function renderRights(){
  const root = $("#rights");
  if(!root) return;

  const chips = $("#rightsChips");
  const list = $("#rightsList");
  if(!chips || !list) return;

  let active = "all";
  let currentLang = "en";

  function setActive(id){
    active = id;
    for(const c of $$("button.chip", chips)){
      c.setAttribute("aria-pressed", c.dataset.id === id ? "true" : "false");
    }
    render();
  }

  function getTranslation(rightId, lang) {
    if (rightsTranslations[rightId] && rightsTranslations[rightId][lang]) {
      return rightsTranslations[rightId][lang];
    }
    return null;
  }

  function renderLanguageSelector(rightId) {
    return `
      <div style="margin-top:12px;display:flex;gap:8px;flex-wrap:wrap;align-items:center">
        <label style="font-weight:600;color:#1e293b">Language:</label>
        <div style="display:flex;gap:6px;flex-wrap:wrap">
          ${supportedLanguages.map(lang => `
            <button class="lang-btn" data-lang="${lang.code}" data-right="${rightId}" 
              style="padding:6px 12px;border:2px solid #e2e8f0;border-radius:8px;background:#f8fafc;cursor:pointer;font-size:13px;font-weight:500;transition:all 0.2s;${currentLang === lang.code ? 'border-color:#3b82f6;background:#dbeafe;color:#1e40af' : ''}"
              ${currentLang === lang.code ? 'aria-pressed="true"' : ''}>
              ${lang.flag} ${lang.name}
            </button>
          `).join("")}
        </div>
      </div>
    `;
  }

  function render(){
    const filtered = rightsCategories.filter(c => active === "all" ? true : c.id === active);
    list.innerHTML = filtered.map(c => {
      const translation = getTranslation(c.id, currentLang);
      const data = translation || c;
      
      return `
        <section id="${c.id}" class="card feature reveal" style="padding:16px">
          <div class="kicker">${escapeHtml(c.icon)} ${escapeHtml(data.title)}</div>
          <p style="margin-top:10px;color:#475569">${escapeHtml(data.summary)}</p>
          <ul class="list">${data.points.map(p => `<li>${escapeHtml(p)}</li>`).join("")}</ul>
          <hr class="sep" />
          <b>What to do</b>
          <ul class="list">${data.whatToDo.map(p => `<li>${escapeHtml(p)}</li>`).join("")}</ul>
          <div style="margin-top:12px;display:flex;gap:10px;flex-wrap:wrap">
            ${renderLanguageSelector(c.id)}
          </div>
          <div style="margin-top:12px;display:flex;gap:10px;flex-wrap:wrap">
            <a class="btn small" href="complaint-guide.html">Go to Complaint Guide</a>
          </div>
        </section>
      `;
    }).join("");

    // Add language button event listeners
    $$(".lang-btn", list).forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        const clickedBtn = e.currentTarget;
        const lang = clickedBtn.dataset.lang;
        if(lang){
          currentLang = lang;
          render();
        }
      });
    });

    initReveal();
    initAudio();
  }

  chips.innerHTML = [
    { id: "all", label: "All" },
    ...rightsCategories.map(c => ({ id: c.id, label: c.title })),
  ].map(c => `<button class="chip" type="button" data-id="${c.id}" aria-pressed="${c.id === active ? "true" : "false"}">${escapeHtml(c.label)}</button>`).join("");

  chips.addEventListener("click", (e) => {
    const btn = e.target.closest("button.chip");
    if(!btn) return;
    setActive(btn.dataset.id);
  });

  render();
}

function renderComplaintGuides(){
  const root = $("#complaints");
  if(!root) return;

  const list = $("#complaintList");
  if(!list) return;

  let currentLang = "en";

  function getComplaintTranslation(guideId, lang) {
    if (complaintGuideTranslations[guideId] && complaintGuideTranslations[guideId][lang]) {
      return complaintGuideTranslations[guideId][lang];
    }
    return null;
  }

  function renderLanguageSelector(guideId) {
    return `
      <div style="margin-top:12px;display:flex;gap:8px;flex-wrap:wrap;align-items:center">
        <label style="font-weight:600;color:#1e293b">Language:</label>
        <div style="display:flex;gap:6px;flex-wrap:wrap">
          ${supportedLanguages.map(lang => `
            <button class="lang-btn-guide" data-lang="${lang.code}" data-guide="${guideId}" 
              style="padding:6px 12px;border:2px solid #e2e8f0;border-radius:8px;background:#f8fafc;cursor:pointer;font-size:13px;font-weight:500;transition:all 0.2s;${currentLang === lang.code ? 'border-color:#3b82f6;background:#dbeafe;color:#1e40af' : ''}"
              ${currentLang === lang.code ? 'aria-pressed="true"' : ''}>
              ${lang.flag} ${lang.name}
            </button>
          `).join("")}
        </div>
      </div>
    `;
  }

  function render(){
    list.innerHTML = complaintGuides.map(g => {
      const translation = getComplaintTranslation(g.id, currentLang);
      const data = translation || g;
      
      return `
    <section id="${g.id}" class="card feature reveal" style="padding:16px">
      <div class="kicker">🧾 ${escapeHtml(data.title)}</div>
      <p style="margin:10px 0 0;color:#475569"><b>${escapeHtml(data.badge)}</b> — simple steps you can follow.</p>

      <div class="flow">
        ${data.steps.map((s, idx) => `
          <div class="step">
            <b>${escapeHtml(`Step ${idx + 1}`)}</b>
            <div style="color:#475569">${escapeHtml(s.replace(/^Step \d+:\s*/i, "").replace(/^चरण \d+:\s*/i, "").replace(/^पायरी \d+:\s*/i, ""))}</div>
          </div>
        `).join("")}
      </div>

      <div style="margin-top:12px">
        ${renderLanguageSelector(g.id)}
      </div>

      <div class="video-box">
        <strong>Video tutorial / वीडियो</strong>
        ${g.videoUrl ? `
          <div style="margin-top:12px">
            <p style="color:#475569;margin:0 0 8px 0">${g.videoTitle || "Watch this tutorial"}</p>
            <iframe width="100%" height="280" src="${g.videoUrl}" title="Video tutorial" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen style="border-radius:12px"></iframe>
          </div>
        ` : `<div>Optional: add your own screen-recording video for this guide.</div>`}
      </div>

      <div class="mock-ui">
        <b>Mock form (what details you should keep ready)</b>
        <div class="row" style="margin-top:10px">
          <div class="field"><label>What happened? / क्या हुआ?</label><input placeholder="Short description" /></div>
          <div class="field"><label>Date & time / दिनांक-समय</label><input placeholder="e.g., 29 March 2026, 8:30pm" /></div>
          <div class="field"><label>Location / स्थान</label><input placeholder="City / Police station / Website" /></div>
        </div>
        <div class="row" style="margin-top:10px">
          <div class="field"><label>Evidence / सबूत</label><input placeholder="Screenshots, bill, transaction ID" /></div>
          <div class="field"><label>Contact number</label><input placeholder="Your phone" /></div>
        </div>
      </div>

      <hr class="sep" />
      <b>Tips / सुझाव</b>
      <ul class="list">${data.tips.map(t => `<li>${escapeHtml(t)}</li>`).join("")}</ul>

      <div class="badges">
        ${(g.downloads || []).map(d => `<a class="btn small" href="${d.href}" download>${escapeHtml(d.label)}</a>`).join("")}
        ${g.primaryCta ? `<a class="btn danger" target="_blank" rel="noopener" href="${g.primaryCta.href}">${escapeHtml(g.primaryCta.label)}</a>` : ""}
        <button class="btn small listen-btn" data-target="#${g.id}">Listen / सुनें</button>
      </div>
    </section>
  `}).join("");

    // Add language button event listeners
    $$(".lang-btn-guide", list).forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        const clickedBtn = e.currentTarget;
        const lang = clickedBtn.dataset.lang;
        if(lang){
          currentLang = lang;
          render();
        }
      });
    });

    initReveal();
    initAudio();
  }

  render();
}

function renderCyberHelp(){
  const root = $("#cyber");
  if(!root) return;

  const immediate = $("#cyberImmediate");
  const types = $("#cyberTypes");
  
  let currentLang = "en";

  function render(){
    if(immediate){
      const stepsData = cyberImmediateStepsTranslations[currentLang] || cyberImmediateSteps;
      immediate.innerHTML = `
        <div class="card feature reveal" style="padding:16px">
          <div class="kicker">🚨 What to do immediately / तुरंत क्या करें</div>
          <ul class="list">${stepsData.map(s => `<li>${escapeHtml(s)}</li>`).join("")}</ul>
          <div class="badges">
            <a class="btn danger" href="tel:1930">Call 1930</a>
            <a class="btn danger" target="_blank" rel="noopener" href="https://cybercrime.gov.in/">Report Cyber Crime Now</a>
            <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center">
              <label style="font-weight:600;color:#1e293b">Language:</label>
              ${supportedLanguages.map(lang => `<button class="lang-btn lang-btn-cyber" data-lang="${lang.code}" ${currentLang === lang.code ? 'aria-pressed="true"' : ''}>${lang.flag} ${lang.name}</button>`).join("")}
            </div>
          </div>
        </div>
      `;
      
      $$(".lang-btn-cyber", immediate).forEach(btn => {
        btn.addEventListener("click", (e) => {
          const lang = e.currentTarget.dataset.lang;
          if(lang){
            currentLang = lang;
            render();
          }
        });
      });
    }

    if(types){
      const crimesData = cyberCrimesTranslations[currentLang] || cyberCrimes;
      types.innerHTML = `
        <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin-bottom:16px">
          <label style="font-weight:600;color:#1e293b">Language:</label>
          ${supportedLanguages.map(lang => `<button class="lang-btn lang-btn-crimes" data-lang="${lang.code}" ${currentLang === lang.code ? 'aria-pressed="true"' : ''}>${lang.flag} ${lang.name}</button>`).join("")}
        </div>
        ${crimesData.map(c => `
          <div class="card feature reveal">
            <h3 style="margin:0 0 6px">${escapeHtml(c.title)}</h3>
            <p style="margin:0;color:#475569">${escapeHtml(c.what)}</p>
            <hr class="sep" />
            <b>Do now / अभी करें</b>
            <ul class="list">${c.doNow.map(x => `<li>${escapeHtml(x)}</li>`).join("")}</ul>
          </div>
        `).join("")}
      `;
      
      $$(".lang-btn-crimes", types).forEach(btn => {
        btn.addEventListener("click", (e) => {
          const lang = e.currentTarget.dataset.lang;
          if(lang){
            currentLang = lang;
            render();
          }
        });
      });
    }

    initReveal();
    initAudio();
  }

  render();
}

function renderLegalTerms(){
  const root = $("#terms");
  if(!root) return;

  const chips = $("#termChips");
  const input = $("#termSearch");
  const list = $("#termList");
  if(!chips || !input || !list) return;

  let active = "all";
  let currentLang = "en";

  chips.innerHTML = legalTermCategories
    .map(c => `<button class="chip" type="button" data-id="${c.id}" aria-pressed="${c.id === active ? "true" : "false"}">${escapeHtml(c.label)}</button>`)
    .join("");

  chips.addEventListener("click", (e) => {
    const btn = e.target.closest("button.chip");
    if(!btn) return;
    active = btn.dataset.id;
    for(const b of $$("button.chip", chips)) b.setAttribute("aria-pressed", b.dataset.id === active ? "true" : "false");
    render();
  });

  input.addEventListener("input", render);

  function render(){
    const q = input.value.trim().toLowerCase();
    const termsData = legalTermsTranslations[currentLang] || legalTerms;
    const filtered = termsData.filter(t => {
      if(active !== "all" && t.category !== active) return false;
      if(!q) return true;
      const hay = (t.term + " " + t.meaning + " " + t.simple + " " + t.whenUsed + " " + t.category).toLowerCase();
      return hay.includes(q);
    });

    list.innerHTML = `
      <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin-bottom:16px;padding:12px;background:#f1f5f9;border-radius:10px">
        <label style="font-weight:600;color:#1e293b">Language:</label>
        ${supportedLanguages.map(lang => `<button class="lang-btn lang-btn-terms" data-lang="${lang.code}" ${currentLang === lang.code ? 'aria-pressed="true"' : ''}>${lang.flag} ${lang.name}</button>`).join("")}
      </div>
      ${filtered.map(t => `
        <article id="term-${slug(t.term)}" class="card feature reveal">
          <div class="kicker">📘 ${escapeHtml(t.term)}</div>
          <p style="margin:10px 0 0;color:#475569"><b>Meaning:</b> ${escapeHtml(t.meaning)}</p>
          <p style="margin:6px 0 0;color:#475569"><b>Simple:</b> ${escapeHtml(t.simple)}</p>
          <p style="margin:6px 0 0;color:#475569"><b>When used:</b> ${escapeHtml(t.whenUsed)}</p>
          <p style="margin:6px 0 0;color:#475569"><b>Example:</b> ${escapeHtml(t.example)}</p>
          <p style="margin:10px 0 0"><b>What to do:</b> ${escapeHtml(t.whatToDo)}</p>
          <div style="margin-top:10px;display:flex;gap:10px;flex-wrap:wrap">
            <a class="btn small" href="complaint-guide.html">Go to Complaint Guide</a>
          </div>
        </article>
      `).join("")}
    `;
    
    $$(".lang-btn-terms", list).forEach(btn => {
      btn.addEventListener("click", (e) => {
        const lang = e.currentTarget.dataset.lang;
        if(lang){
          currentLang = lang;
          render();
        }
      });
    });

    initReveal();
    initAudio();
  }

  render();
}

function renderFaq(){
  const root = $("#faq");
  if(!root) return;

  const faqList = $("#faqList");
  const form = $("#askForm");
  const formOut = $("#askOut");

  if(faqList){
    faqList.innerHTML = faqItems.map(item => `
      <details class="card faq-item reveal">
        <summary>${escapeHtml(item.q)}</summary>
        <p>${escapeHtml(item.a)}</p>
      </details>
    `).join("");
  }

  if(form && formOut){
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(form);
      const text = String(fd.get("question") || "").trim();
      if(!text){
        formOut.textContent = "Please write your question. / कृपया अपना सवाल लिखें.";
        return;
      }

      // Fully client-side guidance (no data sent anywhere)
      formOut.innerHTML = renderGuidanceHtml(text);

      // Wire actions
      for(const btn of $$('[data-action="openEmergency"]', formOut)){
        btn.addEventListener("click", () => {
          const emergencyBtn = $("#emergencyOpen");
          emergencyBtn?.click();
        });
      }
    });
  }

  initChatbot();
  initReveal();
  initAudio();
}

function initChatbot(){
  const root = $("#chatbot");
  if(!root) return;

  const stream = $("#chatStream");
  const input = $("#chatInput");
  const send = $("#chatSend");
  const quick = $("#chatQuick");
  const reset = $("#chatReset");

  const STORAGE_KEY = "aware_chat_state_v1";

  const templates = {
    greet: [
      "Hi! I’m your Legal Helper. Tell me what happened in 1–2 lines.",
      "Namaste! 😊 Tell me your problem in simple words (Hindi/English both ok).",
      "Hello! I can guide you step-by-step. What happened?",
    ],
    askMore: [
      "To guide you better, I need 2 small details:",
      "Quick questions so I can help accurately:",
      "Just 2 details and I’ll give exact steps:",
    ],
    reassure: [
      "You’re not alone—this is common. Let’s do it step-by-step.",
      "No worries. We’ll take the next right step.",
      "Ok—let’s solve this calmly, step-by-step.",
    ],
  };

  function pick(arr){
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function loadState(){
    try{
      const raw = sessionStorage.getItem(STORAGE_KEY);
      if(!raw) return { intent: null, slots: {}, lastAsked: null };
      const s = JSON.parse(raw);
      return {
        intent: s.intent || null,
        slots: s.slots || {},
        lastAsked: s.lastAsked || null,
      };
    }catch{
      return { intent: null, slots: {}, lastAsked: null };
    }
  }

  function saveState(state){
    try{ sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch { /* ignore */ }
  }

  function clearState(){
    try{ sessionStorage.removeItem(STORAGE_KEY); } catch { /* ignore */ }
  }

  function clearQuickReplies(){
    if(quick) quick.innerHTML = "";
  }

  function setQuickReplies(labels){
    if(!quick) return;
    quick.innerHTML = "";
    (labels || []).slice(0, 6).forEach(label => {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = label;
      b.addEventListener("click", () => {
        if(input) input.value = label;
        respond();
      });
      quick.appendChild(b);
    });
  }

  function pushBubble({ text, html, who, typingId }){
    if(!stream) return null;
    const div = document.createElement("div");
    div.className = `bubble ${who === "you" ? "you" : ""} ${typingId ? "typing" : ""}`.trim();
    if(typingId) div.dataset.typingId = typingId;
    if(html){
      div.innerHTML = html;
    }else{
      div.textContent = text;
    }
    stream.appendChild(div);
    stream.scrollTop = stream.scrollHeight;
    return div;
  }

  function replaceTyping(typingId, { text, html }){
    if(!stream) return;
    const el = stream.querySelector(`[data-typing-id="${typingId}"]`);
    if(!el) return;
    el.classList.remove("typing");
    el.removeAttribute("data-typing-id");
    if(html) el.innerHTML = html;
    else el.textContent = text;
  }

  function extractSlots(userText){
    const raw = String(userText || "");
    const q = normalizeText(raw);
    const slots = {};

    // Amount: ₹5000, 5000, Rs 5000
    const amt = raw.match(/(?:₹\s*|rs\.?\s*|inr\s*)(\d{2,9})/i) || raw.match(/\b(\d{3,9})\b/);
    if(amt) slots.amount = amt[1];

    // Helpline called
    if(q.includes("called") && q.includes("1930")) slots.called1930 = true;
    if(q.includes("call") && q.includes("1930")) slots.called1930 = true;
    if(q.includes("नहीं") && q.includes("1930")) slots.called1930 = false;

    // UPI apps/platforms
    const apps = ["phonepe", "paytm", "gpay", "googlepay", "bhim", "amazon", "flipkart", "whatsapp", "telegram", "instagram", "facebook", "gmail", "bank"];
    for(const a of apps){
      if(q.includes(a)) slots.platform = a;
    }

    // When
    if(q.includes("today") || q.includes("aaj") || q.includes("आज")) slots.when = "today";
    if(q.includes("yesterday") || q.includes("kal") || q.includes("कल")) slots.when = "yesterday";

    // City/state hint (very light)
    const loc = raw.match(/\b(in|at)\s+([A-Za-z]{3,})\b/i);
    if(loc) slots.location = loc[2];

    return slots;
  }

  function mergeSlots(baseSlots, newSlots){
    return { ...(baseSlots || {}), ...(newSlots || {}) };
  }

  function buildFollowUps(intentType, slots){
    const questions = [];
    const quickReplies = [];

    if(intentType === "cyber_financial"){
      if(slots.called1930 == null){
        questions.push("Have you called 1930 yet? / क्या आपने 1930 पर कॉल किया?");
        quickReplies.push("Yes, called 1930", "No, not yet");
      }
      if(!slots.amount){
        questions.push("How much money was lost (approx)? / कितनी राशि गई?");
        quickReplies.push("₹1000", "₹5000", "₹20000");
      }
      if(!slots.platform){
        questions.push("Which app/platform (PhonePe/GPay/Paytm/Bank/WhatsApp)? / कौनसा ऐप?");
        quickReplies.push("PhonePe", "GPay", "Paytm", "Bank");
      }
      if(!slots.when){
        questions.push("When did it happen (today/yesterday)? / कब हुआ?");
        quickReplies.push("Today", "Yesterday");
      }
    }

    if(intentType === "fir"){
      if(!slots.when){
        questions.push("When did it happen? / कब हुआ?");
        quickReplies.push("Today", "Yesterday");
      }
      if(!slots.location){
        questions.push("Which city/area? / कौनसा शहर/इलाका?");
      }
    }

    if(intentType === "consumer"){
      if(!slots.platform){
        questions.push("Where did you buy (shop/Amazon/Flipkart)? / कहाँ से लिया?");
        quickReplies.push("Local shop", "Amazon", "Flipkart");
      }
      if(!slots.when){
        questions.push("When did you purchase / issue start? / कब से समस्या?");
        quickReplies.push("Today", "Last week", "Last month");
      }
    }

    return { questions, quickReplies };
  }

  function toRichAiReply(userText, state){
    const intent = detectIntent(userText);
    const nextState = {
      intent: state.intent || intent.type,
      slots: mergeSlots(state.slots, extractSlots(userText)),
      lastAsked: state.lastAsked,
    };

    // If we already had an intent, keep it unless user clearly switched topic.
    const currentIntent = nextState.intent || intent.type;

    // Follow-up questions (slot filling) to feel AI-like and accurate
    const follow = buildFollowUps(currentIntent, nextState.slots);
    const needsFollowUp = follow.questions.length >= 2 || (follow.questions.length >= 1 && currentIntent !== "unknown");

    if(needsFollowUp){
      nextState.lastAsked = currentIntent;
      saveState(nextState);
      const intro = pick(templates.reassure) + "\n" + pick(templates.askMore);
      const qLines = follow.questions.slice(0, 2).map((q, i) => `${i + 1}) ${q}`).join("\n");
      const text = `${intro}\n${qLines}`;
      return {
        nextState,
        text,
        quickReplies: follow.quickReplies,
      };
    }

    // Otherwise, give full guidance (step-by-step + CTAs)
    saveState(nextState);
    const guidance = buildGuidance(userText);
    const steps = (guidance.bullets || []).map(s => `<li>${escapeHtml(s)}</li>`).join("");
    const ctas = (guidance.ctas || []).map(c => {
      if(c.action){
        return `<button class="${escapeHtml(c.className || "btn")}" type="button" data-action="${escapeHtml(c.action)}">${escapeHtml(c.label)}</button>`;
      }
      const href = escapeHtml(c.href || "#");
      const ext = c.external ? " target=\"_blank\" rel=\"noopener\"" : "";
      return `<a class="${escapeHtml(c.className || "btn")}" href="${href}"${ext}>${escapeHtml(c.label)}</a>`;
    }).join(" ");

    const slotHint = (() => {
      if(currentIntent === "cyber_financial"){
        const parts = [];
        if(nextState.slots.amount) parts.push(`Amount: ₹${escapeHtml(nextState.slots.amount)}`);
        if(nextState.slots.platform) parts.push(`Platform: ${escapeHtml(nextState.slots.platform)}`);
        if(nextState.slots.when) parts.push(`When: ${escapeHtml(nextState.slots.when)}`);
        if(nextState.slots.called1930 === true) parts.push("Called 1930: Yes");
        if(nextState.slots.called1930 === false) parts.push("Called 1930: No");
        if(!parts.length) return "";
        return `<div style=\"margin-top:8px;color:#64748b;font-size:.95rem\"><b>Details:</b> ${parts.join(" • ")}</div>`;
      }
      return "";
    })();

    const html = `
      <div>
        <b>${escapeHtml(guidance.title)}</b>
        <div style="margin-top:8px;color:#475569"><b>You said:</b> ${escapeHtml(userText)}</div>
        <ul style="margin:10px 0 0;padding-left:18px;color:#475569">${steps}</ul>
        ${slotHint}
        <div style="margin-top:10px;display:flex;gap:8px;flex-wrap:wrap">${ctas}</div>
        <div style="margin-top:8px;color:#64748b;font-size:.92rem">${escapeHtml(guidance.note)}</div>
      </div>
    `;

    return {
      nextState,
      html,
      quickReplies: ["UPI fraud", "FIR नहीं लिख रहे", "Refund नहीं मिल रहा", "Reset"],
    };
  }

  function push({ text, html, who }){
    if(!stream) return;
    const div = document.createElement("div");
    div.className = `bubble ${who === "you" ? "you" : ""}`;

    if(html){
      div.innerHTML = html;
    }else{
      div.textContent = text;
    }

    stream.appendChild(div);
    stream.scrollTop = stream.scrollHeight;
  }

  function respond(){
    const q = (input?.value || "").trim();
    if(!q) return;
    input.value = "";

    if(q.toLowerCase() === "reset"){
      clearState();
      if(stream) stream.innerHTML = "";
      clearQuickReplies();
      bootGreeting();
      return;
    }

    pushBubble({ text: q, who: "you" });
    clearQuickReplies();

    const typingId = String(Date.now()) + "-" + Math.floor(Math.random() * 1000);
    pushBubble({ text: "Typing…", who: "bot", typingId });

    const state = loadState();
    const out = toRichAiReply(q, state);
    saveState(out.nextState);

    window.setTimeout(() => {
      replaceTyping(typingId, { text: out.text, html: out.html });
      // Wire action buttons inside bot message
      if(stream){
        const last = stream.lastElementChild;
        if(last){
          for(const btn of $$('[data-action="openEmergency"]', last)){
            btn.addEventListener("click", () => $("#emergencyOpen")?.click());
          }
        }
      }
      setQuickReplies(out.quickReplies || []);
    }, 420);
  }

  if(input) input.placeholder = "Ask here… / यहाँ पूछें…";

  function bootGreeting(){
    const state = loadState();
    const greet = pick(templates.greet);
    const tip = "\n\nTip: If money is being lost, call 1930 first. / पैसे जा रहे हैं तो 1930 पहले कॉल करें.";
    pushBubble({ who: "bot", text: greet + tip });
    setQuickReplies(["UPI fraud", "FIR कैसे करें", "Refund नहीं मिल रहा", "Cyber portal link"]);
    saveState(state);
  }

  bootGreeting();

  send?.addEventListener("click", respond);
  input?.addEventListener("keydown", (e) => {
    if(e.key === "Enter") respond();
  });

  reset?.addEventListener("click", () => {
    clearState();
    if(stream) stream.innerHTML = "";
    clearQuickReplies();
    bootGreeting();
  });
}

function renderFooter(){
  const el = $("#lastUpdated");
  if(el) el.textContent = lastUpdated;

  const tagline = $("#tagline");
  if(tagline) tagline.textContent = uiText.tagline;

  const prompts = $("#askPrompts");
  if(prompts){
    prompts.innerHTML = `<ul class="list">${askQuestionPrompts.map(p => `<li>${escapeHtml(p)}</li>`).join("")}</ul>`;
  }
}

function initWelcomePopup(){
  // Check if popup was shown recently (within 2 minutes)
  const lastShown = localStorage.getItem("welcomePopupTime");
  const now = Date.now();
  const TWO_MINUTES = 2 * 60 * 1000; // 2 minutes in milliseconds
  
  // If shown within last 2 minutes, don't show again
  if(lastShown && (now - parseInt(lastShown)) < TWO_MINUTES){
    return;
  }
  
  // Store current time as the last time popup was shown
  localStorage.setItem("welcomePopupTime", now.toString());
  
  // Show the welcome popup
  Swal.fire({
    title: "Welcome! 🛡️",
    html: `
      <div style="text-align:left;line-height:1.6">
        <p><strong>Need help with a legal issue?</strong></p>
        <p>We help you understand your rights and take the right steps for:</p>
        <ul style="margin:10px 0;text-align:left">
          <li>🚨 Cyber fraud & online scams</li>
          <li>📋 Filing FIR & complaints</li>
          <li>💳 Consumer rights & refunds</li>
        </ul>
      </div>
    `,
    icon: "info",
    confirmButtonText: "Report Urgent Scam",
    confirmButtonColor: "#ef4444",
    showDenyButton: true,
    denyButtonText: "View My Rights",
    showCancelButton: true,
    cancelButtonText: "Browse Guides",
    customClass: {
      popup: "welcome-popup",
      title: "welcome-title",
      htmlContainer: "welcome-content"
    }
  }).then(result => {
    if(result.isConfirmed){
      // Report Urgent Scam
      window.location.href = "cyber-help.html";
    } else if(result.isDenied){
      // View My Rights
      window.location.href = "rights.html";
    } else if(result.dismiss){
      // Browse Guides - stay on home or scroll
      document.querySelector("#helpCards")?.scrollIntoView({ behavior: "smooth" });
    }
  });
}

function boot(){
  renderNav();
  initMobileNav();
  initSearch();
  initEmergencyDialog();

  renderHome();
  renderRights();
  renderComplaintGuides();
  renderCyberHelp();
  renderLegalTerms();
  renderFaq();

  renderFooter();

  setActiveNav();
  initReveal();
  initAudio();
  
  // Show welcome popup only on home page (index.html)
  if(window.location.pathname.endsWith("index.html") || window.location.pathname.endsWith("/")){
    initWelcomePopup();
  }
}

boot();
