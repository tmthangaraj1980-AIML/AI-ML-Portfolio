// ---------------------------------------------------------------------------
// Thangaraj T — portfolio script (vanilla JS, GitHub Pages friendly)
// Edit CONFIG and the `projects` list below to update links and project cards.
// ---------------------------------------------------------------------------

const CONFIG = {
  email: 'tmthangaraj1980@gmail.com',
  github: 'https://github.com/tmthangaraj1980-AIML',
  linkedin: 'https://www.linkedin.com/in/thangaraj-t-340169158/',

  // SkillSarathi AI — fill these in when you have them. Leave '' to keep the
  // button hidden (an empty value never renders a fake link).
  skillSarathiDemo: '',        // e.g. the deployed app URL
  skillSarathiRepo: '',        // e.g. the GitHub repository URL
  skillSarathiLinkedInPost: '' // e.g. the LinkedIn post showcasing the project
};

const CATEGORY_NAMES = {
  genai: 'Generative AI, RAG & LLM',
  agents: 'AI Agents & Automation',
  ml: 'Machine Learning & Data Science',
  cv: 'Deep Learning & Computer Vision',
  hackathon: 'Hackathons & Innovation'
};

// Project fields
//   cats     : one or more keys from CATEGORY_NAMES (first one is the card label)
//   status   : text shown on the badge
//   state    : 'done' | 'wip' | 'info' | 'concept'  (badge colour only)
//   repo     : exact repository URL for THIS project ('' = show "View GitHub Profile")
//   demo     : live app URL ('' = no Live Demo button)
//   ppt/video: files inside presentations/ ('' = no button)
//   image    : cover image ('' = generated cover with the project initials)
const projects = [
  // ---------------- A. Generative AI, RAG & LLM Applications ----------------
  {
    title: 'StudyLens AI',
    cats: ['genai'],
    status: 'Completed', state: 'done',
    problem: 'Students lose time hunting through long study PDFs, and keyword search misses the context of a question.',
    solution: 'AI-powered document learning application that processes uploaded study materials and generates context-aware answers using LLMs and document retrieval.',
    tags: ['Python', 'FastAPI', 'RAG', 'FAISS', 'Groq', 'PDF processing'],
    image: 'assets/projects/project-08.jpg',
    ppt: 'presentations/StudyLens AI.pptx',
    video: 'presentations/studylens_demo_video.mp4',
    repo: 'https://github.com/tmthangaraj1980-AIML/Studylense_AI',
    demo: ''
  },
  {
    title: 'MediGuide AI',
    cats: ['genai'],
    status: 'Completed', state: 'done',
    problem: 'General chatbots answer health questions without showing where the information came from.',
    solution: 'Article-grounded health assistant over 100 MedlinePlus articles. A LangGraph workflow retrieves passages with SentenceTransformers and FAISS, checks their relevance, then either answers through Groq or abstains when the evidence is insufficient.',
    tags: ['Python', 'FastAPI', 'LangGraph', 'SentenceTransformers', 'FAISS', 'Groq', 'BeautifulSoup', 'JavaScript'],
    image: 'assets/projects/project-mediguide.jpg',
    ppt: '',
    video: 'presentations/MediGuideAI.mp4',
    repo: 'https://github.com/tmthangaraj1980-AIML/MediGuide-AI',
    demo: ''
  },
  {
    title: 'ThangarajAI Chatbot',
    cats: ['genai'],
    status: 'Completed', state: 'done',
    problem: 'AI/ML interview preparation material is scattered, and static FAQ lists fail on questions they do not cover.',
    solution: 'AI/ML learning and technical interview preparation assistant. Matches a question against a curated FAQ dataset first, then falls back to the Gemini API for anything not covered.',
    tags: ['Python', 'Streamlit', 'Pandas', 'Gemini API', 'Conversational AI'],
    image: 'assets/projects/project-09.jpg',
    ppt: 'presentations/ThangarajAI Chatbot.pptx',
    video: '',
    repo: '',
    demo: ''
  },

  // ---------------- B. AI Agents & Intelligent Automation ----------------
  {
    title: 'SkillSarathi AI',
    cats: ['agents', 'hackathon'],
    status: 'Built & submitted', state: 'done',
    problem: 'Learners changing or starting a career often cannot tell which skills they are missing or what to study next.',
    solution: 'AI-powered career guidance and adaptive learning roadmap application that identifies skill gaps and generates structured learning paths. Developed and submitted during the PromptWars × Rathinam Technical Campus Hackathon on 14 November 2026.',
    tags: ['AI career guidance', 'Skill-gap analysis', 'Adaptive learning roadmap'],
    image: '',
    ppt: '',
    video: '',
    repo: CONFIG.skillSarathiRepo,
    demo: CONFIG.skillSarathiDemo
  },
  {
    title: 'FinGuard AI',
    cats: ['agents'],
    status: 'In development', state: 'wip',
    problem: 'Financial crime analysts review large volumes of suspicious-activity alerts by hand, which is slow and inconsistent.',
    solution: 'Agent-based financial crime alert investigation prototype designed to analyze suspicious alerts, support investigation workflows and generate structured reports.',
    tags: ['Python', 'LangGraph', 'LLMs', 'FastAPI', 'Financial crime analytics'],
    image: '',
    ppt: '',
    video: '',
    repo: '',
    demo: ''
  },
  {
    title: 'PythonMentor AI',
    cats: ['agents'],
    status: 'In development', state: 'wip',
    problem: 'Python beginners need structured practice and feedback, not only reference material.',
    solution: 'AI-powered Python learning platform featuring structured lessons, quizzes, progress tracking and personalized AI mentoring.',
    tags: ['Python', 'FastAPI', 'Pydantic', 'REST APIs', 'HTML', 'CSS', 'JavaScript', 'LLM integration'],
    image: '',
    ppt: '',
    video: '',
    repo: '',
    demo: ''
  },
  {
    title: 'ClearCustoms AI',
    cats: ['agents'],
    status: 'Internship project (FemtoSoft)', state: 'info',
    problem: 'Shipment paperwork arrives in many layouts, and re-keying it into customs systems by hand is slow and error-prone.',
    solution: 'AI-powered customs document automation application that extracts, classifies and maps shipment information into structured JSON fields for customs clearance workflows.',
    tags: ['Python', 'FastAPI', 'Streamlit', 'OCR', 'LLMs', 'Document processing'],
    image: 'assets/projects/project-05.jpg',
    ppt: 'presentations/ClearCustoms AI.pptx',
    video: '',
    repo: '',
    demo: ''
  },

  // ---------------- C. Machine Learning & Data Science ----------------
  {
    title: 'Intelligent Helpdesk Ticket Classification',
    cats: ['ml'],
    status: 'Completed', state: 'done',
    problem: 'IT support agents read and tag every ticket by hand, so tickets get mis-routed and urgent ones wait in the queue.',
    solution: 'Flask web app that classifies IT support tickets with TF-IDF and Logistic Regression, then shows the team, priority and routing guidance. 16 categories; 94% accuracy on 200 held-out tickets.',
    tags: ['Python', 'Flask', 'TF-IDF', 'Logistic Regression', 'scikit-learn', 'Bootstrap 5'],
    image: 'assets/projects/project-03.jpg',
    ppt: 'presentations/10_Helpdesk_Ticket_Classifier.pptx',
    video: '',
    repo: 'https://github.com/tmthangaraj1980-AIML/AI_Helpdesk_Ticket_Classifier',
    demo: ''
  },
  {
    title: 'Resume Classification',
    cats: ['ml'],
    status: 'Completed', state: 'done',
    problem: 'Recruiters spend hours reading unstructured resumes, and screening criteria vary from one reviewer to the next.',
    solution: 'Natural-language processing project for resume categorization and talent-screening workflows: text extraction, cleaning, TF-IDF vectorization and a classifier that assigns a job-role category.',
    tags: ['Python', 'spaCy / NLTK', 'scikit-learn', 'TF-IDF', 'PyPDF2', 'Pandas'],
    image: 'assets/projects/project-06.jpg',
    ppt: 'presentations/Resume Classification.pptx',
    video: '',
    repo: '',
    demo: ''
  },
  {
    title: 'Urban Heat Island Prediction',
    cats: ['ml'],
    status: 'Completed', state: 'done',
    problem: 'Dense built-up areas trap heat, but city planners lack high-resolution maps of where temperatures peak.',
    solution: 'Geospatial prediction of land surface temperature from satellite and spatial features. Derives NDVI, NDBI and albedo from Landsat 8 bands and feeds them to a regression model.',
    tags: ['Python', 'Google Earth Engine', 'GeoPandas', 'Rasterio', 'scikit-learn', 'Streamlit'],
    image: 'assets/projects/project-10.jpg',
    ppt: 'presentations/Urban Heat Island.pptx',
    video: '',
    repo: '', // the Urban_Heat_Island repository URL returns 404; add it back once the repo is public
    demo: ''
  },

  // ---------------- D. Deep Learning & Computer Vision ----------------
  {
    title: 'AI-Based Smart Waste Segregation & Recycling Assistant',
    cats: ['cv'],
    status: 'Completed', state: 'done',
    problem: 'Households are often unsure which waste stream an item belongs to, and English-only guidance excludes many of them.',
    solution: 'EfficientNetB0 transfer-learning waste image classification with English/Tamil recycling and disposal guidance. Works offline with no online API calls. Built during an internal hackathon.',
    tags: ['Python', 'EfficientNetB0', 'Transfer Learning', 'TensorFlow / Keras', 'Streamlit'],
    image: 'assets/projects/project-01.jpg',
    ppt: 'presentations/02_Waste_Segregation_MobileNetV2.pptx',
    video: '',
    repo: 'https://github.com/tmthangaraj1980-AIML/AI-Based-Smart-Waste-Segregation-Recycling-Assistant',
    demo: ''
  },
  {
    title: 'Smart Waste Detection — YOLO26',
    cats: ['cv'],
    status: 'In development', state: 'wip',
    problem: 'Mixed waste contaminates recyclable batches, and manual sorting is slow and hazardous.',
    solution: 'Real-time multi-class waste material detection using YOLO26 Nano across six classes, served through a FastAPI endpoint. Held-out test mAP@50 of 69.1% (mAP@50:95 of 48.9%).',
    tags: ['Python', 'Ultralytics YOLO26 Nano', 'FastAPI', 'Object detection', 'HTML / JS'],
    image: 'assets/projects/project-07.jpg',
    ppt: 'presentations/Smart Waste Detection YOLO26.pptx',
    video: '',
    repo: 'https://github.com/tmthangaraj1980-AIML/YOLO26_project_Waste_Detetection',
    demo: ''
  },
  {
    title: 'AI-Based Student Face Recognition System',
    cats: ['cv'],
    status: 'Completed', state: 'done',
    problem: 'Taking roll call every period costs teaching time, and hand-written registers are easy to miscount.',
    solution: 'Face-based classroom attendance system with enrollment, face embeddings, period reports and a student portal. Matches 512-dimension face vectors and exports reports to PDF and Excel.',
    tags: ['Python', 'MTCNN', 'FaceNet', 'OpenCV', 'PyTorch', 'Flask', 'SQLite'],
    image: 'assets/projects/project-02.jpg',
    ppt: 'presentations/06_Student_Face_Recognition.pptx',
    video: '',
    repo: '',
    demo: ''
  },

  // ---------------- E. Hackathons & Innovation ----------------
  {
    title: 'ARAN AI / ScamIdentifier AI',
    cats: ['hackathon', 'genai'],
    status: 'Live demo', state: 'done',
    problem: 'People receive scam messages and links every day and cannot easily tell whether they are safe.',
    solution: 'Scam-protection app that checks messages, job offers and links in English, Tamil, Hindi and four more Indian languages, then explains the risk with highlighted evidence. A deterministic rule engine works offline; optional Gemini adds summaries and screenshot OCR. Built for the PromptWars × Sphoorthy Engineering College hackathon with AI-assisted coding.',
    tags: ['Python', 'Starlette', 'Rule engine', 'Gemini API', 'Multilingual', 'Docker'],
    image: 'assets/projects/project-aran.jpg',
    ppt: '',
    video: '',
    repo: 'https://github.com/tmthangaraj1980-AIML/ScamIdentifier-AI',
    demo: 'https://scamidentifier-ai.onrender.com'
  },
  {
    title: 'VisionDokimazo AI',
    cats: ['hackathon', 'cv'],
    status: 'Hackathon submission', state: 'done',
    problem: 'Multimodal models need large sets of checked visual-reasoning tasks to be evaluated fairly.',
    solution: 'Visual task factory that generates warehouse images with questions, verifies each reference answer from the pixels, adds an answer-changing counterfactual, and evaluates multimodal models with saved results. Built for the Innodata / Hack2Skill Visual Task Factory challenge with AI-assisted coding.',
    tags: ['Python', 'Pillow', 'Synthetic images', 'Multimodal evaluation', 'Docker'],
    image: '',
    ppt: '',
    video: '',
    repo: 'https://github.com/tmthangaraj1980-AIML/VisionDokimazo-AI',
    demo: ''
  },
  {
    title: 'Aqua Genesis — Flood Resilience Engine',
    cats: ['hackathon', 'agents'],
    status: 'Hackathon concept', state: 'concept',
    problem: 'Manual gate control during flash floods is too slow, and static flood maps fail in fast-changing storms.',
    solution: 'Autonomous flood-mitigation concept combining agentic workflows, hydrologic digital twins and simulation. Developed for the JCT SDG Hackathon 2026.',
    tags: ['Python', 'RLlib', 'QGIS / GDAL', 'IoT MQTT', 'Docker', 'Digital twin'],
    image: 'assets/projects/project-04.jpg',
    ppt: 'presentations/Aqua Genesis Flood Control.pptx',
    video: '',
    repo: 'https://github.com/tmthangaraj1980-AIML/Aqua_Genesis_project',
    demo: ''
  }
];

// ------------------------------ helpers ------------------------------
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const escapeHTML = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const isURL = u => /^https:\/\/\S+$/.test(u || '');
const initials = title => title.split(/[\s—-]+/).filter(Boolean).slice(0, 2).map(w => w[0]).join('').toUpperCase();

// ------------------------------ project cards ------------------------------
const grid = $('#project-grid');
const filterStatus = $('#filter-status');

function coverHTML(p) {
  if (p.image) {
    return `<div class="project-cover"><img src="${encodeURI(p.image)}" alt="" loading="lazy" width="960" height="480" /></div>`;
  }
  return `<div class="project-cover cover-generated" aria-hidden="true"><span class="cover-initials">${escapeHTML(initials(p.title))}</span></div>`;
}

function actionsHTML(p) {
  const links = [];
  if (isURL(p.demo)) links.push(`<a class="project-link link-demo" href="${escapeHTML(p.demo)}" target="_blank" rel="noopener noreferrer">Live Demo <span aria-hidden="true">↗</span></a>`);
  if (isURL(p.repo)) links.push(`<a class="project-link" href="${escapeHTML(p.repo)}" target="_blank" rel="noopener noreferrer">GitHub Repo <span aria-hidden="true">↗</span></a>`);
  else links.push(`<a class="project-link link-quiet" href="${escapeHTML(CONFIG.github)}" target="_blank" rel="noopener noreferrer">View GitHub Profile <span aria-hidden="true">↗</span></a>`);
  if (p.ppt) links.push(`<a class="project-link" href="${encodeURI(p.ppt)}" download>Presentation <span aria-hidden="true">↓</span></a>`);
  if (p.video) links.push(`<a class="project-link" href="${encodeURI(p.video)}" target="_blank" rel="noopener noreferrer">Demo Video <span aria-hidden="true">▶</span></a>`);
  return links.join('');
}

function cardHTML(p, i) {
  return `
    <article class="project-card" style="--delay:${Math.min(i, 8) * 40}ms">
      ${coverHTML(p)}
      <div class="project-body">
        <div class="project-meta">
          <span class="project-category">${escapeHTML(CATEGORY_NAMES[p.cats[0]])}</span>
          <span class="status status-${escapeHTML(p.state)}">${escapeHTML(p.status)}</span>
        </div>
        <h3>${escapeHTML(p.title)}</h3>
        <p class="project-problem"><span>Problem</span>${escapeHTML(p.problem)}</p>
        <p class="project-solution"><span>Solution</span>${escapeHTML(p.solution)}</p>
        <div class="project-tags" aria-label="Technology stack">${p.tags.map(t => `<span>${escapeHTML(t)}</span>`).join('')}</div>
        <div class="project-actions">${actionsHTML(p)}</div>
      </div>
    </article>`;
}

function renderProjects(filter = 'all') {
  if (!grid) return;
  const selected = projects.filter(p => filter === 'all' || p.cats.includes(filter));
  grid.innerHTML = selected.map(cardHTML).join('');
  if (filterStatus) {
    const label = filter === 'all' ? 'all categories' : CATEGORY_NAMES[filter];
    filterStatus.textContent = `Showing ${selected.length} project${selected.length === 1 ? '' : 's'} in ${label}.`;
  }
}

function initFilters() {
  const buttons = $$('.filter');
  $$('[data-count]').forEach(el => {
    const key = el.dataset.count;
    el.textContent = projects.filter(p => key === 'all' || p.cats.includes(key)).length;
  });
  buttons.forEach(btn => btn.addEventListener('click', () => {
    buttons.forEach(b => { b.classList.remove('active'); b.setAttribute('aria-pressed', 'false'); });
    btn.classList.add('active');
    btn.setAttribute('aria-pressed', 'true');
    renderProjects(btn.dataset.filter);
  }));
  renderProjects('all');
}

// ------------------------------ hackathon links ------------------------------
function initHackathonLinks() {
  const box = $('#skillsarathi-links');
  if (!box) return;
  const links = [];
  if (isURL(CONFIG.skillSarathiDemo)) links.push(`<a class="project-link link-demo" href="${escapeHTML(CONFIG.skillSarathiDemo)}" target="_blank" rel="noopener noreferrer">Live Demo <span aria-hidden="true">↗</span></a>`);
  if (isURL(CONFIG.skillSarathiRepo)) links.push(`<a class="project-link" href="${escapeHTML(CONFIG.skillSarathiRepo)}" target="_blank" rel="noopener noreferrer">GitHub Repo <span aria-hidden="true">↗</span></a>`);
  if (isURL(CONFIG.skillSarathiLinkedInPost)) links.push(`<a class="project-link" href="${escapeHTML(CONFIG.skillSarathiLinkedInPost)}" target="_blank" rel="noopener noreferrer">LinkedIn Showcase <span aria-hidden="true">↗</span></a>`);
  else links.push(`<a class="project-link link-quiet" href="${escapeHTML(CONFIG.linkedin)}" target="_blank" rel="noopener noreferrer">See it on my LinkedIn <span aria-hidden="true">↗</span></a>`);
  box.innerHTML = links.join('');
}

// ------------------------------ navigation ------------------------------
function initNav() {
  const menuButton = $('.menu-toggle');
  const navLinks = $('.nav-links');
  if (!menuButton || !navLinks) return;
  const close = () => {
    navLinks.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open menu');
  };
  menuButton.addEventListener('click', () => {
    const expanded = menuButton.getAttribute('aria-expanded') === 'true';
    if (expanded) return close();
    navLinks.classList.add('open');
    menuButton.setAttribute('aria-expanded', 'true');
    menuButton.setAttribute('aria-label', 'Close menu');
  });
  $$('a', navLinks).forEach(link => link.addEventListener('click', close));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });

  // Highlight the section currently in view.
  const sectionLinks = $$('a[href^="#"]', navLinks);
  const sections = sectionLinks.map(a => $(a.getAttribute('href'))).filter(Boolean);
  if ('IntersectionObserver' in window && sections.length) {
    const spy = new IntersectionObserver(entries => entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      sectionLinks.forEach(a => a.classList.toggle('current', a.getAttribute('href') === `#${entry.target.id}`));
    }), { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(s => spy.observe(s));
  }
}

// ------------------------------ contact links ------------------------------
function initContactLinks() {
  const email = $('#email-link');
  if (email) email.href = `mailto:${CONFIG.email}`;
  [['#github-link', CONFIG.github], ['#hero-github', CONFIG.github], ['#linkedin-link', CONFIG.linkedin], ['#hero-linkedin', CONFIG.linkedin]]
    .forEach(([sel, url]) => { const el = $(sel); if (el && isURL(url)) el.href = url; });
}

// ------------------------------ reveal on scroll ------------------------------
function initReveal() {
  const items = $$('.reveal');
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !('IntersectionObserver' in window)) {
    items.forEach(el => el.classList.add('is-visible'));
    return;
  }
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
  }), { threshold: 0.08 });
  items.forEach(el => observer.observe(el));
}

// ------------------------------ start ------------------------------
initFilters();
initHackathonLinks();
initNav();
initContactLinks();
initReveal();
const yearEl = $('#year');
if (yearEl) yearEl.textContent = new Date().getFullYear();
