// ===== LANGUAGE SWITCHER =====
const translations = {
  en: {
    heroTitle: 'Your Personal<br/><span class="gradient-text">AI Agent Army</span><br/>Works 24/7',
    heroSub: 'Automate anything. Research, write, code, analyze, schedule — deploy AI agents that actually get things done while you sleep.',
    heroBadge: 'Live AI Agents — Active Now',
    tryFree: 'Try Free',
    login: 'Login',
    startFree: '⚡ Start for Free',
    watchDemo: '▶ Watch Demo',
  },
  ur: {
    heroTitle: 'آپ کا ذاتی<br/><span class="gradient-text">AI ایجنٹ لشکر</span><br/>24/7 کام کرتا ہے',
    heroSub: 'سب کچھ خودکار کریں۔ تحقیق، لکھائی، کوڈ، تجزیہ — AI ایجنٹس جو آپ کے سونے کے دوران کام کرتے ہیں۔',
    heroBadge: 'لائیو AI ایجنٹس — ابھی فعال',
    tryFree: 'مفت آزمائیں',
    login: 'لاگ ان',
    startFree: '⚡ مفت شروع کریں',
    watchDemo: '▶ ڈیمو دیکھیں',
  },
  ar: {
    heroTitle: 'جيشك الشخصي<br/><span class="gradient-text">من وكلاء الذكاء الاصطناعي</span><br/>يعمل 24/7',
    heroSub: 'أتمتة كل شيء. بحث، كتابة، برمجة، تحليل — وكلاء ذكاء اصطناعي يُنجزون المهام بينما تنام.',
    heroBadge: 'وكلاء الذكاء الاصطناعي — نشطون الآن',
    tryFree: 'جرب مجاناً',
    login: 'تسجيل الدخول',
    startFree: '⚡ ابدأ مجاناً',
    watchDemo: '▶ شاهد العرض',
  },
  fr: {
    heroTitle: 'Votre armée personnelle<br/><span class="gradient-text">d\'agents IA</span><br/>travaille 24/7',
    heroSub: 'Automatisez tout. Recherche, écriture, code, analyse — des agents IA qui travaillent pendant que vous dormez.',
    heroBadge: 'Agents IA en direct — Actifs maintenant',
    tryFree: 'Essai gratuit',
    login: 'Connexion',
    startFree: '⚡ Commencer gratuitement',
    watchDemo: '▶ Voir la démo',
  },
  de: {
    heroTitle: 'Ihre persönliche<br/><span class="gradient-text">KI-Agenten-Armee</span><br/>arbeitet 24/7',
    heroSub: 'Automatisieren Sie alles. Recherche, Schreiben, Code, Analyse — KI-Agenten, die Aufgaben erledigen während Sie schlafen.',
    heroBadge: 'Live KI-Agenten — Jetzt aktiv',
    tryFree: 'Kostenlos testen',
    login: 'Anmelden',
    startFree: '⚡ Kostenlos starten',
    watchDemo: '▶ Demo ansehen',
  },
  es: {
    heroTitle: 'Tu ejército personal<br/><span class="gradient-text">de agentes de IA</span><br/>trabaja 24/7',
    heroSub: 'Automatiza todo. Investiga, escribe, programa, analiza — agentes de IA que trabajan mientras duermes.',
    heroBadge: 'Agentes de IA en vivo — Activos ahora',
    tryFree: 'Probar gratis',
    login: 'Iniciar sesión',
    startFree: '⚡ Empezar gratis',
    watchDemo: '▶ Ver demo',
  },
  zh: {
    heroTitle: '您的个人<br/><span class="gradient-text">AI智能体军团</span><br/>全天候运行',
    heroSub: '自动化一切。研究、写作、编程、分析 — AI智能体在您睡觉时完成任务。',
    heroBadge: '实时AI智能体 — 现在活跃',
    tryFree: '免费试用',
    login: '登录',
    startFree: '⚡ 免费开始',
    watchDemo: '▶ 观看演示',
  },
  hi: {
    heroTitle: 'आपकी निजी<br/><span class="gradient-text">AI एजेंट सेना</span><br/>24/7 काम करती है',
    heroSub: 'सब कुछ स्वचालित करें। रिसर्च, लेखन, कोड, विश्लेषण — AI एजेंट जो आपके सोते समय काम करते हैं।',
    heroBadge: 'लाइव AI एजेंट — अभी सक्रिय',
    tryFree: 'मुफ्त आज़माएं',
    login: 'लॉगिन',
    startFree: '⚡ मुफ्त शुरू करें',
    watchDemo: '▶ डेमो देखें',
  },
  tr: {
    heroTitle: 'Kişisel<br/><span class="gradient-text">AI Ajan Ordunuz</span><br/>7/24 Çalışıyor',
    heroSub: 'Her şeyi otomatikleştirin. Araştırma, yazma, kod, analiz — siz uyurken AI ajanları işleri halleder.',
    heroBadge: 'Canlı AI Ajanlar — Şimdi Aktif',
    tryFree: 'Ücretsiz Dene',
    login: 'Giriş Yap',
    startFree: '⚡ Ücretsiz Başla',
    watchDemo: '▶ Demo İzle',
  },
  ru: {
    heroTitle: 'Ваша личная<br/><span class="gradient-text">армия ИИ-агентов</span><br/>работает 24/7',
    heroSub: 'Автоматизируйте всё. Исследования, написание, код, анализ — ИИ-агенты работают пока вы спите.',
    heroBadge: 'Живые ИИ-агенты — Активны сейчас',
    tryFree: 'Попробовать бесплатно',
    login: 'Войти',
    startFree: '⚡ Начать бесплатно',
    watchDemo: '▶ Смотреть демо',
  }
};

function toggleLangMenu() {
  document.getElementById('langMenu').classList.toggle('open');
}

document.addEventListener('click', (e) => {
  if (!e.target.closest('.lang-switcher')) {
    document.getElementById('langMenu').classList.remove('open');
  }
});

function setLang(code, label) {
  document.getElementById('currentLang').textContent = label;
  document.getElementById('langMenu').classList.remove('open');

  const t = translations[code];
  if (!t) return;

  const heroTitle = document.querySelector('.hero-title');
  if (heroTitle) heroTitle.innerHTML = t.heroTitle;

  const heroSub = document.querySelector('.hero-sub');
  if (heroSub) heroSub.textContent = t.heroSub;

  const badge = document.querySelector('.hero-badge');
  if (badge) badge.innerHTML = `<span class="pulse-dot"></span> ${t.heroBadge}`;

  document.querySelectorAll('.btn-primary').forEach(b => b.textContent = t.tryFree);
  document.querySelectorAll('.btn-ghost').forEach(b => { if(b.textContent.includes('Login') || b.textContent.includes('لاگ') || b.textContent.length < 20) b.textContent = t.login; });

  const heroBtn = document.querySelector('.btn-hero');
  if (heroBtn) heroBtn.innerHTML = t.startFree;
  const heroBtnGhost = document.querySelector('.btn-hero-ghost');
  if (heroBtnGhost) heroBtnGhost.innerHTML = t.watchDemo;

  if (code === 'ur' || code === 'ar') {
    document.body.style.direction = 'rtl';
  } else {
    document.body.style.direction = 'ltr';
  }
}

// ===== NAVBAR SCROLL =====
window.addEventListener('scroll', () => {
  const navbar = document.getElementById('navbar');
  if (window.scrollY > 50) navbar.classList.add('scrolled');
  else navbar.classList.remove('scrolled');
});

// ===== MOBILE MENU =====
function toggleMenu() {
  const nav = document.querySelector('.nav-links');
  nav.style.display = nav.style.display === 'flex' ? 'none' : 'flex';
  nav.style.flexDirection = 'column';
  nav.style.position = 'absolute';
  nav.style.top = '70px';
  nav.style.left = '0';
  nav.style.right = '0';
  nav.style.background = 'rgba(5,5,8,0.98)';
  nav.style.padding = '1rem 2rem';
  nav.style.borderBottom = '1px solid rgba(124,111,255,0.15)';
}

// ===== SMOOTH SCROLL =====
function scrollToDemo() {
  document.getElementById('demo').scrollIntoView({ behavior: 'smooth' });
}

// ===== COUNTER ANIMATION =====
function animateCounter(el) {
  const target = parseInt(el.getAttribute('data-target'));
  const duration = 2000;
  const step = target / (duration / 16);
  let current = 0;

  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    if (target >= 1000000) el.textContent = (current / 1000000).toFixed(1) + 'M+';
    else if (target >= 1000) el.textContent = Math.floor(current / 1000) + 'K+';
    else el.textContent = Math.floor(current) + '%';
  }, 16);
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.stat-num').forEach(animateCounter);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) observer.observe(heroStats);

// ===== AGENT TABS =====
const agentData = {
  research: {
    icon: '🔍', title: 'Research Agent',
    desc: 'Scans the web, reads documents, extracts key insights and compiles comprehensive research reports — fully automatically.',
    features: ['Web scraping & summarization', 'PDF & document reading', 'Competitor analysis', 'Citation & source tracking'],
    logs: [
      { time: '[00:01]', type: 'agent', label: 'ResearchAgent', text: '→ Task received' },
      { time: '[00:02]', type: 'cmd', label: 'Searching', text: 'web for query...' },
      { time: '[00:04]', type: 'cmd', label: 'Found', text: '47 relevant sources' },
      { time: '[00:08]', type: 'cmd', label: 'Reading', text: 'top 12 articles...' },
      { time: '[00:22]', type: 'success', text: '✓ Report ready — 2,400 words' }
    ]
  },
  content: {
    icon: '✍️', title: 'Content Writer Agent',
    desc: 'Generates blogs, articles, scripts, product descriptions, and social posts — in any language, any tone, any format.',
    features: ['Blog & article writing', 'SEO optimization', 'Multi-language support', 'Brand voice matching'],
    logs: [
      { time: '[00:01]', type: 'agent', label: 'WriterAgent', text: '→ Topic received' },
      { time: '[00:03]', type: 'cmd', label: 'Generating', text: 'outline & structure...' },
      { time: '[00:09]', type: 'cmd', label: 'Writing', text: 'introduction & body...' },
      { time: '[00:18]', type: 'cmd', label: 'Optimizing', text: 'for SEO keywords...' },
      { time: '[00:24]', type: 'success', text: '✓ Article ready — 1,800 words' }
    ]
  },
  code: {
    icon: '💻', title: 'Coder Agent',
    desc: 'Writes, debugs, reviews, and refactors code in any programming language. From scripts to full apps.',
    features: ['Code generation & debugging', 'Code review & optimization', 'API integration', 'Test writing'],
    logs: [
      { time: '[00:01]', type: 'agent', label: 'CoderAgent', text: '→ Task received' },
      { time: '[00:02]', type: 'cmd', label: 'Analyzing', text: 'requirements...' },
      { time: '[00:05]', type: 'cmd', label: 'Writing', text: 'Python code...' },
      { time: '[00:10]', type: 'cmd', label: 'Testing', text: 'and debugging...' },
      { time: '[00:15]', type: 'success', text: '✓ Code ready — 0 errors' }
    ]
  },
  social: {
    icon: '📱', title: 'Social Media Agent',
    desc: 'Plans, writes, and schedules posts across Instagram, Twitter, LinkedIn, TikTok, and 20+ platforms automatically.',
    features: ['Multi-platform posting', 'Hashtag optimization', 'Scheduling & automation', 'Engagement analytics'],
    logs: [
      { time: '[00:01]', type: 'agent', label: 'SocialAgent', text: '→ Brief received' },
      { time: '[00:02]', type: 'cmd', label: 'Generating', text: '5 post variations...' },
      { time: '[00:06]', type: 'cmd', label: 'Adding', text: 'hashtags & emojis...' },
      { time: '[00:09]', type: 'cmd', label: 'Scheduling', text: 'for optimal times...' },
      { time: '[00:12]', type: 'success', text: '✓ 5 posts scheduled across 4 platforms' }
    ]
  },
  email: {
    icon: '📧', title: 'Email Agent',
    desc: 'Reads, categorizes, and drafts email replies. Also runs cold outreach campaigns and follow-up sequences.',
    features: ['Smart email drafting', 'Cold outreach sequences', 'Auto-categorization', 'Follow-up automation'],
    logs: [
      { time: '[00:01]', type: 'agent', label: 'EmailAgent', text: '→ Inbox connected' },
      { time: '[00:02]', type: 'cmd', label: 'Reading', text: '23 new emails...' },
      { time: '[00:05]', type: 'cmd', label: 'Categorizing', text: 'by priority...' },
      { time: '[00:08]', type: 'cmd', label: 'Drafting', text: '7 replies...' },
      { time: '[00:14]', type: 'success', text: '✓ Inbox processed — 7 drafts ready' }
    ]
  }
};

function switchTab(type) {
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  event.target.classList.add('active');
  const data = agentData[type];

  document.querySelector('.showcase-icon').textContent = data.icon;
  document.getElementById('agentTitle').textContent = data.title;
  document.getElementById('agentDesc').textContent = data.desc;

  const featuresList = document.getElementById('agentFeatures');
  featuresList.innerHTML = data.features.map(f =>
    `<li><i class="fa fa-check"></i> ${f}</li>`
  ).join('');

  const terminal = document.getElementById('terminalBody');
  terminal.innerHTML = '';
  data.logs.forEach((log, i) => {
    setTimeout(() => {
      const div = document.createElement('div');
      div.className = 't-line';
      if (log.type === 'success') {
        div.innerHTML = `<span class="t-time">${log.time}</span> <span class="t-success">${log.text}</span>`;
      } else if (log.type === 'agent') {
        div.innerHTML = `<span class="t-time">${log.time}</span> <span class="t-agent">${log.label}</span> ${log.text}`;
      } else {
        div.innerHTML = `<span class="t-time">${log.time}</span> <span class="t-cmd">${log.label}</span> ${log.text}`;
      }
      terminal.appendChild(div);
      const cursor = document.querySelector('.t-cursor');
      if (cursor) cursor.remove();
      if (i === data.logs.length - 1) {
        const cur = document.createElement('div');
        cur.className = 't-cursor'; cur.textContent = '█';
        terminal.appendChild(cur);
      }
    }, i * 300);
  });
}

// ===== LIVE DEMO CHAT =====
const ANTHROPIC_API_KEY_PLACEHOLDER = 'YOUR_API_KEY_HERE';

async function sendMessage() {
  const input = document.getElementById('chatInput');
  const text = input.value.trim();
  if (!text) return;
  input.value = '';
  addMessage(text, 'user');
  await getAIResponse(text);
}

function sendQuick(text) {
  addMessage(text, 'user');
  getAIResponse(text);
}

function addMessage(text, role) {
  const container = document.getElementById('chatMessages');
  const div = document.createElement('div');
  div.className = `message ${role === 'user' ? 'user-message' : 'bot-message'}`;
  div.innerHTML = `
    <div class="msg-avatar">${role === 'user' ? '👤' : '⬡'}</div>
    <div class="msg-bubble">${text}</div>
  `;
  container.appendChild(div);
  container.scrollTop = container.scrollHeight;
}

function showTyping() {
  const container = document.getElementById('chatMessages');
  const div = document.createElement('div');
  div.className = 'message bot-message'; div.id = 'typingIndicator';
  div.innerHTML = `
    <div class="msg-avatar">⬡</div>
    <div class="msg-bubble typing-bubble">
      <div class="typing-dot"></div>
      <div class="typing-dot"></div>
      <div class="typing-dot"></div>
    </div>
  `;
  container.appendChild(div);
  container.scrollTop = container.scrollHeight;
}

function removeTyping() {
  const el = document.getElementById('typingIndicator');
  if (el) el.remove();
}

async function getAIResponse(userMessage) {
  const sendBtn = document.getElementById('sendBtn');
  sendBtn.disabled = true;
  showTyping();

  // Update query count
  const qCount = document.getElementById('queryCount');
  if (qCount) {
    let num = parseInt(qCount.textContent.replace(/,/g, ''));
    qCount.textContent = (num + 1).toLocaleString();
  }

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'claude-sonnet-4-6',
        max_tokens: 1000,
        system: `You are AgentX, a powerful AI agent assistant. You are helpful, smart, and capable of handling any task. You are embedded in a futuristic AI agent website called AgentX. Be concise but helpful. You can answer in the same language the user uses (Urdu, English, etc.). Format your response nicely with emojis where appropriate.`,
        messages: [{ role: 'user', content: userMessage }]
      })
    });

    const data = await response.json();
    removeTyping();
    const reply = data.content?.map(c => c.text || '').join('') || 'Maafi chahta hoon, koi masla aa gaya. Dobara koshish karein!';
    addMessage(reply, 'bot');
  } catch (err) {
    removeTyping();
    addMessage('⚠️ Connection error. Please try again!', 'bot');
  } finally {
    sendBtn.disabled = false;
  }
}

function clearChat() {
  document.getElementById('chatMessages').innerHTML = `
    <div class="message bot-message">
      <div class="msg-avatar">⬡</div>
      <div class="msg-bubble">
        Assalam o Alaikum! 👋 Main AgentX AI hoon. Aap mujhe koi bhi kaam batain — research, writing, analysis, coding ya kuch bhi. Main kar deta hoon! 🚀
      </div>
    </div>
  `;
}

// ===== SCROLL ANIMATIONS =====
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.feature-card, .price-card, .agent-card').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  revealObserver.observe(el);
});
