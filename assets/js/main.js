/* ============================================================
   DATA — bilingual
   ============================================================ */
const SKILLS = [
  { name: 'JavaScript',  icon: '⚡', level: 92 },
  { name: 'TypeScript',  icon: '🔷', level: 85 },
  { name: 'React',       icon: '⚛️', level: 88 },
  { name: 'Next.js',     icon: '▲',  level: 82 },
  { name: 'Node.js',     icon: '🟢', level: 86 },
  { name: 'Python',      icon: '🐍', level: 80 },
  { name: 'Docker',      icon: '🐳', level: 76 },
  { name: 'PostgreSQL',  icon: '🐘', level: 79 },
  { name: 'MongoDB',     icon: '🍃', level: 81 },
  { name: 'CSS / UI',    icon: '🎨', level: 91 },
  { name: 'REST APIs',   icon: '🔌', level: 89 },
  { name: 'Git',         icon: '📦', level: 87 },
];

const PROJECTS = [
  {
    icon: '📦', title: 'VilPack',
    desc: { pt: 'Plataforma de embalagens inteligentes e personalizadas. Sistema completo com catálogo, cotação online e gestão de pedidos.', en: 'Smart and personalized packaging platform. Complete system with catalog, online quotes and order management.' },
    tags: ['Next.js', 'Node.js', 'PostgreSQL', 'Docker'],
    github: null, live: 'https://vilpack.com',
    visitLabel: { pt: 'Acessar vilpack.com', en: 'Visit vilpack.com' },
  },
  {
    icon: '🎮', title: 'Nexus Geometry War',
    desc: { pt: 'Jogo de browser com combate geométrico em tempo real. Mecânicas de ondas progressivas, power-ups e ranking.', en: 'Browser game with real-time geometric combat. Progressive waves, power-ups and leaderboard mechanics.' },
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Canvas API'],
    github: 'https://github.com/Jeeeff/Nexus-Geometry-War', live: null,
  },
  {
    icon: '🎯', title: 'Lead Forge',
    desc: { pt: 'Ferramenta de captação e gestão de leads com funil de vendas visual, automação de follow-up e integrações via API.', en: 'Lead capture and management tool with visual sales funnel, follow-up automation and API integrations.' },
    tags: ['React', 'Node.js', 'MongoDB', 'REST API'],
    github: null, live: 'https://app-leadforge.devlogicstudio.cloud/',
    visitLabel: { pt: 'Acessar Lead Forge', en: 'Visit Lead Forge' },
  },
  {
    icon: '🖥️', title: 'DevLogic Studios',
    desc: { pt: 'Site institucional da DevLogic Studios — estúdio de desenvolvimento web. Layout moderno com serviços, portfólio e contato.', en: 'DevLogic Studios institutional website — web development studio. Modern layout with services, portfolio and contact.' },
    tags: ['HTML5', 'CSS3', 'JavaScript'],
    github: 'https://github.com/Jeeeff/devlogicstudio', live: 'https://devlogicstudio.cloud/',
    visitLabel: { pt: 'Acessar DevLogic Studios', en: 'Visit DevLogic Studios' },
  },
  {
    icon: '🐍', title: 'API de Tarefas',
    desc: { pt: 'API RESTful de gerenciamento de tarefas com Python e Flask. Autenticação via JWT, CRUD completo e documentação Swagger.', en: 'RESTful task management API built with Python and Flask. JWT authentication, full CRUD and Swagger docs.' },
    tags: ['Python', 'Flask', 'JWT', 'REST API'],
    github: 'https://github.com/Jeeeff/api-tarefas-python', live: null,
  },
  {
    icon: '🤖', title: 'Agente IA com Groq',
    desc: { pt: 'Agente de inteligência artificial com integração à API Groq. NLP com respostas contextuais e memória de sessão.', en: 'Artificial intelligence agent integrated with the Groq API. NLP with contextual responses and session memory.' },
    tags: ['Python', 'Groq API', 'IA', 'LLM'],
    github: 'https://github.com/Jeeeff/agente-iagroq', live: null,
  },
];

const PHRASES = {
  pt: ['Fullstack Developer', 'React & Node.js', 'Python Engineer', 'API Architect', 'UI / UX Enthusiast'],
  en: ['Fullstack Developer', 'React & Node.js', 'Python Engineer', 'API Architect', 'UI / UX Enthusiast'],
};

/* ============================================================
   LANGUAGE SYSTEM
   ============================================================ */
let currentLang = localStorage.getItem('jb-lang') || 'pt';

function applyLang(lang) {
  currentLang = lang;
  localStorage.setItem('jb-lang', lang);
  document.documentElement.setAttribute('data-lang', lang);

  // Update all data-pt / data-en elements
  document.querySelectorAll('[data-pt][data-en]').forEach(el => {
    const val = lang === 'pt' ? el.dataset.pt : el.dataset.en;
    // Use innerHTML for elements that may contain HTML
    if (val !== undefined) el.innerHTML = val;
  });

  // Input placeholder
  const input = document.getElementById('chatInput');
  if (input) {
    input.placeholder = lang === 'pt'
      ? input.dataset.ptPlaceholder
      : input.dataset.enPlaceholder;
  }

  // Glitch title data-text attribute (must match visible text)
  document.querySelectorAll('.glitch-title[data-pt]').forEach(el => {
    el.setAttribute('data-text', lang === 'pt' ? el.dataset.pt : el.dataset.en);
  });

  // Re-render projects with correct language
  renderProjects(lang);

  // Update chatbot quick replies
  renderQuickReplies(lang);

  // Update hero description (has <br>)
  const heroDesc = document.querySelector('.hero-description');
  if (heroDesc) heroDesc.innerHTML = lang === 'pt' ? heroDesc.dataset.pt : heroDesc.dataset.en;
}

document.getElementById('langToggle').addEventListener('click', () => {
  applyLang(currentLang === 'pt' ? 'en' : 'pt');
});

/* ============================================================
   RENDER SKILLS
   ============================================================ */
(function renderSkills() {
  const grid = document.getElementById('skillsGrid');
  SKILLS.forEach(skill => {
    const card = document.createElement('div');
    card.className = 'skill-card';
    card.innerHTML = `
      <span class="skill-icon">${skill.icon}</span>
      <span class="skill-name">${skill.name}</span>
      <div class="skill-bar"><div class="skill-bar-fill" data-level="${skill.level}"></div></div>`;
    grid.appendChild(card);
  });
})();

/* ============================================================
   RENDER PROJECTS
   ============================================================ */
const githubIcon = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>`;
const lockIcon   = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`;
const externalIcon = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`;

function renderProjects(lang = 'pt') {
  const grid = document.getElementById('projectsGrid');
  const isReRender = grid.children.length > 0; // language switch — show immediately
  grid.innerHTML = '';

  PROJECTS.forEach(p => {
    const card = document.createElement('div');
    card.className = 'project-card';
    // On language switch skip the GSAP fade-in — cards are already in view
    if (isReRender) { card.style.opacity = '1'; card.style.transform = 'none'; }

    const ghLink = p.github
      ? `<a href="${p.github}" class="project-link" target="_blank" rel="noopener" title="GitHub">${githubIcon}</a>`
      : `<span class="project-private" title="${lang === 'pt' ? 'Repositório privado' : 'Private repository'}">${lockIcon}</span>`;

    const visitBtn = p.live
      ? `<a href="${p.live}" class="project-visit-btn" target="_blank" rel="noopener">
           <span>${p.visitLabel ? p.visitLabel[lang] : (lang === 'pt' ? 'Ver Site' : 'Visit Site')}</span>
           ${externalIcon}
         </a>`
      : '';

    card.innerHTML = `
      <div class="project-header">
        <div class="project-icon">${p.icon}</div>
        <div class="project-links">${ghLink}</div>
      </div>
      <h3 class="project-title">${p.title}</h3>
      <p class="project-description">${p.desc[lang]}</p>
      <div class="project-tags">${p.tags.map(t => `<span class="tag">${t}</span>`).join('')}</div>
      ${visitBtn}`;
    grid.appendChild(card);
  });
}

renderProjects(currentLang);


/* ============================================================
   SCRAMBLE TEXT
   ============================================================ */
const CHARS = '!<>-_/[]{}=+*^?#@0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';

function scramble(el, text, duration) {
  if (!el) return;
  let frame = 0;
  const total = Math.ceil(duration / 16);
  const iv = setInterval(() => {
    const revealed = Math.floor((frame / total) * text.length);
    el.textContent = text.split('').map((ch, i) => {
      if (ch === ' ') return ' ';
      if (i < revealed) return ch;
      return CHARS[Math.floor(Math.random() * CHARS.length)];
    }).join('');
    frame++;
    if (frame > total) { el.textContent = text; clearInterval(iv); }
  }, 16);
}

window.addEventListener('load', () => {
  setTimeout(() => {
    scramble(document.getElementById('scramble-first'), 'Jefferson', 900);
    setTimeout(() => scramble(document.getElementById('scramble-last'), 'Bernardo', 900), 200);
  }, 600);
});

/* ============================================================
   CHATBOT
   ============================================================ */
const CHAT = {
  pt: {
    welcome: 'Olá! 👋 Sou o assistente virtual do Jefferson. Posso te ajudar com informações sobre projetos, skills, contato ou disponibilidade.',
    quickReplies: ['📂 Projetos', '⚡ Skills', '📞 Contato', '✅ Disponibilidade', '🏢 DevLogic'],
    responses: [
      { keys: ['oi','olá','ola','hello','hi','hey','bom dia','boa tarde','boa noite','tudo'],
        reply: 'Olá! 😊 Como posso ajudar? Pergunte sobre projetos, skills, contato ou disponibilidade!' },
      { keys: ['projeto','projetos','trabalho','portfolio','portfólio','o que fez','fez'],
        reply: '📂 Jefferson tem 6 projetos em destaque:\n\n• 📦 VilPack — plataforma de embalagens (vilpack.com)\n• 🎯 Lead Forge — gestão de leads\n• 🖥️ DevLogic Studios — site do estúdio\n• 🎮 Nexus Geometry War — jogo browser\n• 🐍 API de Tarefas — REST API em Python\n• 🤖 Agente IA com Groq — IA com LLM\n\nRole até a seção Projetos para ver detalhes!' },
      { keys: ['skill','skills','tecnologia','tecnologias','linguagem','stack','conhecimento','sabe'],
        reply: '⚡ Stack completo do Jefferson:\n\n🖥️ Frontend: JavaScript, TypeScript, React, Next.js\n⚙️ Backend: Node.js, Python, Flask\n🗄️ Banco: PostgreSQL, MongoDB\n🐳 DevOps: Docker, Git\n🎨 UI/UX: CSS avançado' },
      { keys: ['contato','email','whatsapp','telefone','ligar','falar','chamar','mensagem'],
        reply: '📞 Fale com o Jefferson:\n\n📧 jeeeff07@gmail.com\n💬 (11) 96659-4720 (WhatsApp)\n💼 linkedin.com/in/jefferson-bernardo-853185a7\n🐙 github.com/Jeeeff\n\nTempo de resposta geralmente em menos de 24h!' },
      { keys: ['disponível','disponibilidade','freelance','contratar','hire','trabalhar','vaga','emprego','aberto'],
        reply: '✅ Sim! Jefferson está disponível para:\n\n• Projetos freelance\n• Oportunidades CLT / PJ\n• Consultorias técnicas\n\nEntre em contato e converse sobre seu projeto!' },
      { keys: ['devlogic','estúdio','studio','empresa'],
        reply: '🖥️ DevLogic Studios é o estúdio de desenvolvimento fundado por Jefferson em 2024. Criam sites, sistemas e soluções digitais completas para clientes.\n\n🌐 devlogicstudio.cloud' },
      { keys: ['vilpack','embalagem'],
        reply: '📦 VilPack é uma plataforma de embalagens inteligentes e personalizadas desenvolvida por Jefferson. Possui catálogo, cotação e gestão de pedidos.\n\n🌐 vilpack.com' },
      { keys: ['lead forge','leadforge','leads'],
        reply: '🎯 Lead Forge é uma ferramenta de captação e gestão de leads com funil de vendas visual e automações.\n\n🌐 app-leadforge.devlogicstudio.cloud' },
      { keys: ['experiência','experiencia','anos','carreira','história','trajetória'],
        reply: '📅 Trajetória do Jefferson:\n\n🟢 2019 — Início com HTML, CSS e JS\n🔵 2020-2022 — Desenvolvimento Frontend\n🟣 2022-2024 — Fullstack Freelance\n🌟 2024-Hoje — Fundador da DevLogic Studios\n\nMais de 5 anos de experiência!' },
      { keys: ['python','flask'],
        reply: '🐍 Jefferson trabalha com Python para backend e APIs. Tem experiência com Flask, integração com bancos de dados e até agentes de IA com Groq.' },
      { keys: ['react','next','nextjs','frontend'],
        reply: '⚛️ No frontend, Jefferson domina React e Next.js — com foco em performance, SEO e experiência de usuário de alto nível.' },
    ],
    fallback: 'Não entendi muito bem 🤔 Tente perguntar sobre projetos, skills, contato ou disponibilidade!',
  },
  en: {
    welcome: 'Hi! 👋 I\'m Jefferson\'s virtual assistant. I can help you with info about his projects, skills, contact or availability.',
    quickReplies: ['📂 Projects', '⚡ Skills', '📞 Contact', '✅ Availability', '🏢 DevLogic'],
    responses: [
      { keys: ['hi','hello','hey','good morning','good afternoon','howdy'],
        reply: 'Hello! 😊 How can I help you? Ask me about projects, skills, contact or availability!' },
      { keys: ['project','projects','work','portfolio','built','made'],
        reply: '📂 Jefferson has 6 featured projects:\n\n• 📦 VilPack — packaging platform (vilpack.com)\n• 🎯 Lead Forge — lead management tool\n• 🖥️ DevLogic Studios — studio website\n• 🎮 Nexus Geometry War — browser game\n• 🐍 Task API — REST API in Python\n• 🤖 Groq AI Agent — AI with LLM\n\nScroll to the Projects section to see details!' },
      { keys: ['skill','skills','technology','technologies','stack','language','know'],
        reply: '⚡ Jefferson\'s full stack:\n\n🖥️ Frontend: JavaScript, TypeScript, React, Next.js\n⚙️ Backend: Node.js, Python, Flask\n🗄️ Database: PostgreSQL, MongoDB\n🐳 DevOps: Docker, Git\n🎨 UI/UX: Advanced CSS' },
      { keys: ['contact','email','whatsapp','phone','reach','message','talk'],
        reply: '📞 Reach Jefferson at:\n\n📧 jeeeff07@gmail.com\n💬 +55 (11) 96659-4720 (WhatsApp)\n💼 linkedin.com/in/jefferson-bernardo-853185a7\n🐙 github.com/Jeeeff\n\nResponse time usually under 24 hours!' },
      { keys: ['available','availability','freelance','hire','open','job','opportunity','work'],
        reply: '✅ Yes! Jefferson is available for:\n\n• Freelance projects\n• Full-time opportunities\n• Technical consulting\n\nGet in touch and talk about your project!' },
      { keys: ['devlogic','studio','company'],
        reply: '🖥️ DevLogic Studios is the development studio founded by Jefferson in 2024. They build websites, systems and complete digital solutions.\n\n🌐 devlogicstudio.cloud' },
      { keys: ['vilpack','packaging'],
        reply: '📦 VilPack is a smart packaging platform built by Jefferson. Features a product catalog, online quotes and order management.\n\n🌐 vilpack.com' },
      { keys: ['lead forge','leadforge','leads'],
        reply: '🎯 Lead Forge is a lead capture and management tool with a visual sales funnel and automations.\n\n🌐 app-leadforge.devlogicstudio.cloud' },
      { keys: ['experience','years','career','history','background'],
        reply: '📅 Jefferson\'s journey:\n\n🟢 2019 — Started with HTML, CSS and JS\n🔵 2020-2022 — Frontend Development\n🟣 2022-2024 — Fullstack Freelance\n🌟 2024-Now — Founder of DevLogic Studios\n\nOver 5 years of experience!' },
    ],
    fallback: 'I didn\'t quite get that 🤔 Try asking about projects, skills, contact or availability!',
  },
};

function getBotReply(input, lang) {
  const text = input.toLowerCase().trim();
  const data = CHAT[lang];
  for (const item of data.responses) {
    if (item.keys.some(k => text.includes(k))) return item.reply;
  }
  return data.fallback;
}

function addMessage(text, type) {
  const container = document.getElementById('chatMessages');
  const msg = document.createElement('div');
  msg.className = `chat-msg chat-msg--${type}`;
  const bubble = document.createElement('div');
  bubble.className = 'chat-bubble';
  bubble.textContent = text;
  msg.appendChild(bubble);
  container.appendChild(msg);
  container.scrollTop = container.scrollHeight;
}

function showTyping() {
  const container = document.getElementById('chatMessages');
  const msg = document.createElement('div');
  msg.className = 'chat-msg chat-msg--bot';
  msg.id = 'typing-indicator';
  msg.innerHTML = `<div class="chat-bubble chat-typing"><span></span><span></span><span></span></div>`;
  container.appendChild(msg);
  container.scrollTop = container.scrollHeight;
}

function removeTyping() {
  const el = document.getElementById('typing-indicator');
  if (el) el.remove();
}

function sendMessage(text) {
  if (!text.trim()) return;
  const input = document.getElementById('chatInput');
  addMessage(text, 'user');
  input.value = '';
  showTyping();
  const delay = 700 + Math.random() * 600;
  setTimeout(() => {
    removeTyping();
    addMessage(getBotReply(text, currentLang), 'bot');
  }, delay);
}

function renderQuickReplies(lang) {
  const container = document.getElementById('quickReplies');
  container.innerHTML = '';
  CHAT[lang].quickReplies.forEach(label => {
    const btn = document.createElement('button');
    btn.className = 'quick-reply';
    btn.textContent = label;
    btn.addEventListener('click', () => sendMessage(label));
    container.appendChild(btn);
  });
}

// Init chatbot
(function initChatbot() {
  renderQuickReplies(currentLang);

  setTimeout(() => addMessage(CHAT[currentLang].welcome, 'bot'), 500);

  document.getElementById('chatSend').addEventListener('click', () => {
    sendMessage(document.getElementById('chatInput').value);
  });

  document.getElementById('chatInput').addEventListener('keydown', e => {
    if (e.key === 'Enter') sendMessage(e.target.value);
  });
})();

/* ============================================================
   THREE.JS — Particles + Constellation
   ============================================================ */
(function initThree() {
  const canvas   = document.getElementById('bg-canvas');
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);

  const scene  = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(72, window.innerWidth / window.innerHeight, 0.1, 1000);
  camera.position.z = 5;

  // Particles
  const PCOUNT = window.innerWidth < 768 ? 800 : 2000;
  const pPos = new Float32Array(PCOUNT * 3);
  const pCol = new Float32Array(PCOUNT * 3);
  for (let i = 0; i < PCOUNT; i++) {
    pPos[i*3] = (Math.random()-0.5)*22; pPos[i*3+1] = (Math.random()-0.5)*22; pPos[i*3+2] = (Math.random()-0.5)*12;
    if (Math.random() > 0.38) { pCol[i*3]=0; pCol[i*3+1]=0.96; pCol[i*3+2]=1; }
    else { pCol[i*3]=0.48; pCol[i*3+1]=0.23; pCol[i*3+2]=0.93; }
  }
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
  pGeo.setAttribute('color',    new THREE.BufferAttribute(pCol, 3));
  const particles = new THREE.Points(pGeo, new THREE.PointsMaterial({ size: 0.022, vertexColors: true, transparent: true, opacity: 0.7, sizeAttenuation: true }));
  scene.add(particles);

  // Constellation
  const NC = window.innerWidth < 768 ? 50 : 90;
  const DIST = 3.2;
  const nPos = new Float32Array(NC * 3);
  const nVel = new Float32Array(NC * 3);
  for (let i = 0; i < NC; i++) {
    nPos[i*3]=(Math.random()-0.5)*18; nPos[i*3+1]=(Math.random()-0.5)*18; nPos[i*3+2]=(Math.random()-0.5)*6;
    nVel[i*3]=(Math.random()-0.5)*0.004; nVel[i*3+1]=(Math.random()-0.5)*0.004; nVel[i*3+2]=(Math.random()-0.5)*0.002;
  }
  const MAX = NC*(NC-1)/2;
  const lPos = new Float32Array(MAX*2*3);
  const lCol = new Float32Array(MAX*2*3);
  const lGeo = new THREE.BufferGeometry();
  lGeo.setAttribute('position', new THREE.BufferAttribute(lPos, 3));
  lGeo.setAttribute('color',    new THREE.BufferAttribute(lCol, 3));
  lGeo.setDrawRange(0, 0);
  const lineMesh = new THREE.LineSegments(lGeo, new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.32 }));
  scene.add(lineMesh);

  function updateConst() {
    for (let i = 0; i < NC; i++) {
      nPos[i*3]+=nVel[i*3]; nPos[i*3+1]+=nVel[i*3+1]; nPos[i*3+2]+=nVel[i*3+2];
      if (Math.abs(nPos[i*3])>9) nVel[i*3]*=-1;
      if (Math.abs(nPos[i*3+1])>9) nVel[i*3+1]*=-1;
      if (Math.abs(nPos[i*3+2])>3) nVel[i*3+2]*=-1;
    }
    let li = 0;
    for (let a = 0; a < NC; a++) {
      for (let b = a+1; b < NC; b++) {
        const dx=nPos[a*3]-nPos[b*3], dy=nPos[a*3+1]-nPos[b*3+1], dz=nPos[a*3+2]-nPos[b*3+2];
        const d = Math.sqrt(dx*dx+dy*dy+dz*dz);
        if (d < DIST) {
          const al = 1-d/DIST, base = li*6;
          lPos[base]=nPos[a*3]; lPos[base+1]=nPos[a*3+1]; lPos[base+2]=nPos[a*3+2];
          lPos[base+3]=nPos[b*3]; lPos[base+4]=nPos[b*3+1]; lPos[base+5]=nPos[b*3+2];
          lCol[base]=0; lCol[base+1]=al*0.9; lCol[base+2]=al;
          lCol[base+3]=0; lCol[base+4]=al*0.9; lCol[base+5]=al;
          li++;
        }
      }
    }
    lGeo.attributes.position.needsUpdate = true;
    lGeo.attributes.color.needsUpdate    = true;
    lGeo.setDrawRange(0, li*2);
  }

  let mx=0,my=0,tx=0,ty=0,scrollY=0;
  document.addEventListener('mousemove', e => { mx=(e.clientX/window.innerWidth-0.5)*2; my=(e.clientY/window.innerHeight-0.5)*-2; });
  window.addEventListener('scroll', () => { scrollY = window.scrollY; }, { passive: true });
  window.addEventListener('resize', () => { camera.aspect=window.innerWidth/window.innerHeight; camera.updateProjectionMatrix(); renderer.setSize(window.innerWidth, window.innerHeight); });

  (function loop() {
    requestAnimationFrame(loop);
    tx+=(mx*0.45-tx)*0.025; ty+=(my*0.45-ty)*0.025;
    particles.rotation.x+=0.00022; particles.rotation.y+=0.00038;
    camera.position.x+=(tx*0.5-camera.position.x)*0.04;
    camera.position.y+=(ty*0.5-scrollY*0.0008-camera.position.y)*0.04;
    camera.position.z+=(Math.max(3.5, 5-scrollY*0.0005)-camera.position.z)*0.03;
    updateConst();
    renderer.render(scene, camera);
  })();
})();

/* ============================================================
   TYPEWRITER
   ============================================================ */
(function initTypewriter() {
  const el = document.getElementById('typewriter');
  const phrases = PHRASES[currentLang];
  let pi=0, ci=0, del=false;
  function tick() {
    const p = PHRASES[currentLang][pi % PHRASES[currentLang].length];
    el.textContent = del ? p.slice(0,--ci) : p.slice(0,++ci);
    let d = del ? 55 : 95;
    if (!del && ci===p.length) { d=2200; del=true; }
    else if (del && ci===0) { del=false; pi=(pi+1)%PHRASES[currentLang].length; d=320; }
    setTimeout(tick, d);
  }
  tick();
})();

/* ============================================================
   GLITCH TRIGGER
   ============================================================ */
(function initGlitch() {
  function fire(el) {
    if (el.classList.contains('is-glitching')) return;
    el.classList.add('is-glitching');
    setTimeout(() => { el.classList.remove('is-glitching'); }, 500);
    setTimeout(() => { el.classList.add('is-glitching'); setTimeout(() => el.classList.remove('is-glitching'), 500); }, 750);
  }
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) fire(e.target); });
  }, { threshold: 0.5 });
  document.querySelectorAll('.glitch-title').forEach(el => obs.observe(el));
})();

/* ============================================================
   GSAP ANIMATIONS
   ============================================================ */
(function initAnimations() {
  gsap.registerPlugin(ScrollTrigger);

  // Hero animates after loader completes (or after 3.5s fallback)
  function animateHero() {
    gsap.to('.hero-content > *', { opacity:1, y:0, duration:0.9, stagger:0.14, ease:'power3.out', delay:0.1 });
  }
  let heroFired = false;
  window.addEventListener('loaderComplete', () => { if (!heroFired) { heroFired = true; animateHero(); } });
  setTimeout(() => { if (!heroFired) { heroFired = true; animateHero(); } }, 3500);

  gsap.utils.toArray('.section-header').forEach(el => {
    gsap.from(el, { scrollTrigger:{trigger:el, start:'top 82%'}, opacity:0, y:36, duration:0.8, ease:'power3.out' });
  });

  gsap.from('.photo-frame', { scrollTrigger:{trigger:'.about-grid', start:'top 78%'}, opacity:0, x:-40, scale:0.95, duration:1, ease:'power3.out' });
  gsap.from('.about-bio', { scrollTrigger:{trigger:'.about-content-col', start:'top 80%'}, opacity:0, y:24, duration:0.7, stagger:0.15, ease:'power3.out' });
  gsap.to('.timeline-item', { scrollTrigger:{trigger:'.timeline', start:'top 80%'}, opacity:1, x:0, duration:0.6, stagger:0.15, ease:'power3.out' });

  gsap.to('.skill-card', {
    scrollTrigger: { trigger:'#skillsGrid', start:'top 78%', onEnter() { document.querySelectorAll('.skill-bar-fill').forEach(b => { b.style.width = b.dataset.level+'%'; }); } },
    opacity:1, y:0, duration:0.55, stagger:0.055, ease:'power3.out',
  });

  gsap.to('.project-card', { scrollTrigger:{trigger:'#projectsGrid', start:'top 78%'}, opacity:1, y:0, duration:0.65, stagger:0.09, ease:'power3.out' });

  gsap.from('.contact-card', { scrollTrigger:{trigger:'.contact-info', start:'top 80%'}, opacity:0, x:-24, duration:0.6, stagger:0.1, ease:'power3.out' });
  gsap.from('.chatbot', { scrollTrigger:{trigger:'.chatbot', start:'top 82%'}, opacity:0, x:24, duration:0.7, ease:'power3.out' });
})();

/* ============================================================
   COUNTERS
   ============================================================ */
ScrollTrigger.create({
  trigger: '.hero-stats', start: 'top 88%', once: true,
  onEnter() {
    document.querySelectorAll('.stat-number').forEach(el => {
      const target = parseInt(el.dataset.target);
      let val = 0;
      const iv = setInterval(() => { val = Math.min(val + Math.ceil(target/40), target); el.textContent = val; if (val >= target) clearInterval(iv); }, 38);
    });
  },
});

/* ============================================================
   NAV
   ============================================================ */
(function initNav() {
  const nav = document.getElementById('navbar');
  window.addEventListener('scroll', () => nav.classList.toggle('scrolled', window.scrollY > 60), { passive: true });
  document.getElementById('navToggle').addEventListener('click', () => document.getElementById('navLinks').classList.toggle('open'));
  document.querySelectorAll('.nav-link').forEach(l => l.addEventListener('click', () => document.getElementById('navLinks').classList.remove('open')));
})();

/* ============================================================
   APPLY INITIAL LANG
   ============================================================ */
applyLang(currentLang);

/* ============================================================
   OPERATOR CARD — terminal line rotation
   ============================================================ */
(function initOperatorTerminal() {
  const el = document.getElementById('opTermLine');
  if (!el) return;
  const lines = [
    '> sys.status: ONLINE',
    '> available_for_hire: true',
    '> location: São Paulo, BR',
    '> devlogic.studios: ACTIVE',
    '> open_to_freelance: true',
    '> response_time: &lt; 24h',
    '> stack: fullstack++',
  ];
  let i = 0;
  setInterval(() => {
    i = (i + 1) % lines.length;
    el.innerHTML = lines[i];
  }, 3200);
})();

/* ============================================================
   LOADER BOOT SEQUENCE
   ============================================================ */
(function initLoader() {
  const loader   = document.getElementById('loader');
  const terminal = document.getElementById('loaderTerminal');
  const fill     = document.getElementById('loaderFill');
  const pct      = document.getElementById('loaderPct');

  if (!loader) return;

  const lines = [
    { text: '> Initializing JB.OS v2.4.0…',     type: '',     delay: 0   },
    { text: '✔ Core modules loaded',              type: 'ok',   delay: 340 },
    { text: '✔ Three.js renderer ready',          type: 'ok',   delay: 640 },
    { text: '> Loading portfolio data…',          type: '',     delay: 900 },
    { text: '✔ Projects • Skills • Contact',      type: 'ok',   delay: 1150 },
    { text: '> Connecting DevLogic Studios…',     type: '',     delay: 1380 },
    { text: '✔ All systems online',               type: 'ok',   delay: 1680 },
    { text: '> Launching interface…',             type: 'warn', delay: 1900 },
  ];

  const totalDuration = 2350;

  // Progress bar animation
  let startTime = null;
  function animateBar(ts) {
    if (!startTime) startTime = ts;
    const elapsed = ts - startTime;
    const p = Math.min(Math.round((elapsed / totalDuration) * 100), 100);
    fill.style.width = p + '%';
    pct.textContent  = p + '%';
    if (p < 100) requestAnimationFrame(animateBar);
  }
  requestAnimationFrame(animateBar);

  // Terminal lines
  lines.forEach(({ text, type, delay }) => {
    setTimeout(() => {
      const el = document.createElement('div');
      el.className = 'loader-line' + (type ? ' loader-line--' + type : '');
      el.textContent = text;
      terminal.appendChild(el);
      terminal.scrollTop = terminal.scrollHeight;
    }, delay);
  });

  // Hide loader and fire event
  setTimeout(() => {
    fill.style.width = '100%';
    pct.textContent  = '100%';
    setTimeout(() => {
      loader.classList.add('done');
      window.dispatchEvent(new Event('loaderComplete'));
    }, 260);
  }, totalDuration);
})();

/* ============================================================
   TAB TITLE ANIMATION
   ============================================================ */
(function initTabTitle() {
  const titles = [
    '⚡ Jefferson Bernardo',
    '🚀 Fullstack Developer',
    '💻 JB Portfolio',
    '🌐 DevLogic Studios',
    '{ code: "passion" }',
  ];
  let idx = 0;
  const original = document.title;

  // Rotate title every 3.5s (only when tab is in focus)
  let rotateTimer = null;

  function startRotation() {
    if (rotateTimer) return;
    rotateTimer = setInterval(() => {
      idx = (idx + 1) % titles.length;
      document.title = titles[idx];
    }, 3500);
  }

  function stopRotation() {
    clearInterval(rotateTimer);
    rotateTimer = null;
    document.title = original;
    idx = 0;
  }

  // Only rotate when tab is visible
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      stopRotation();
      document.title = '👋 Volte logo! — JB Dev';
    } else {
      document.title = original;
      startRotation();
    }
  });

  window.addEventListener('loaderComplete', startRotation);
})();

/* ============================================================
   EASTER EGG — Konami Code + Matrix Rain
   ============================================================ */
(function initEasterEgg() {
  const KONAMI = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];
  let seq = [];

  const canvas  = document.getElementById('easterCanvas');
  const msgEl   = document.getElementById('easterMsg');
  if (!canvas || !msgEl) return;

  const ctx = canvas.getContext('2d');
  let animId = null;
  let active = false;

  function resizeCanvas() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  // Matrix rain setup
  const FONT_SIZE = 14;
  const CHARS_POOL = '01アイウエオカキクケコサシスセソタチツテトJBDEVLOGIC{}[]<>/\\|=+-*#@!?'.split('');
  let columns = [];
  let drops   = [];

  function initMatrix() {
    resizeCanvas();
    columns = Math.floor(canvas.width / FONT_SIZE);
    drops   = Array.from({ length: columns }, () => Math.random() * -50);
  }

  function drawMatrix() {
    ctx.fillStyle = 'rgba(3,7,18,0.18)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.font = FONT_SIZE + 'px "JetBrains Mono", monospace';

    for (let i = 0; i < columns; i++) {
      const ch = CHARS_POOL[Math.floor(Math.random() * CHARS_POOL.length)];
      // Lead character bright cyan, trail in purple
      if (drops[i] * FONT_SIZE > 0) {
        ctx.fillStyle = '#00f5ff';
        ctx.shadowColor = '#00f5ff';
        ctx.shadowBlur = 6;
        ctx.fillText(ch, i * FONT_SIZE, drops[i] * FONT_SIZE);
        ctx.shadowBlur = 0;
      }
      drops[i]++;
      if (drops[i] * FONT_SIZE > canvas.height && Math.random() > 0.975) {
        drops[i] = Math.random() * -20;
      }
    }
  }

  function startEgg() {
    if (active) { stopEgg(); return; }
    active = true;
    initMatrix();
    canvas.classList.add('active');

    msgEl.innerHTML = '// ACESSO CONCEDIDO //<span class="easter-sub">Konami Code Activated ↑↑↓↓←→←→BA</span>';
    msgEl.classList.add('active');

    animId = setInterval(drawMatrix, 50);

    // Auto-close after 6 s
    setTimeout(stopEgg, 6000);
  }

  function stopEgg() {
    active = false;
    clearInterval(animId);
    canvas.classList.remove('active');
    msgEl.classList.remove('active');
    // Fade canvas ctx out
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    seq = [];
  }

  // Click the message to dismiss early
  msgEl.addEventListener('click', stopEgg);

  // Keyboard listener
  document.addEventListener('keydown', e => {
    seq.push(e.key);
    if (seq.length > KONAMI.length) seq.shift();
    if (seq.join(',') === KONAMI.join(',')) startEgg();
  });
})();
