// Nikil B Bangera — Cinematic Engineering Portfolio
// WebGL GLSL low-key hero · Scroll camera · Depth of field · Exploded view
// 12-column grid · Staggered reveal · Micro-interactions · Single cobalt accent

const AI_PROJECTS = [
  {
    name: "release-radar-agent",
    title: "Release Radar Agent",
    category: "AI Agents",
    badge: "125 tests passed",
    description:
      "Always-on dependency release monitor built with Google ADK and FastAPI. Parses requirements.txt and package.json, scans GitHub releases, ranks breaking/security/yanked changes, and filters patch noise into crisp briefs.",
    tags: ["Python", "Google ADK", "FastAPI", "GitHub API"],
    url: "https://github.com/Nikilbb/release-radar-agent",
    note: "Standalone + sample mode",
  },
  {
    name: "ai-agent-governance",
    title: "AI Agent Governance & Trust Layer",
    category: "AI Agents",
    badge: "17 tests passed",
    description:
      "Deterministic policy-based sandboxing layer for autonomous AI agents. Intercepts tool calls before execution with filesystem, network, and rate-limit guards, multi-agent delegation scopes, and compliance audit trails.",
    tags: ["Python", "Policy Engine", "Guardrails", "Audit Log"],
    url: "https://github.com/Nikilbb/ai-agent-governance",
    note: "34 subtests verified",
  },
  {
    name: "multi-mcp-agent-router",
    title: "Multi-MCP Agent Router",
    category: "MCP & Tooling",
    badge: "8 tests passed",
    description:
      "Dynamic tool-discovery and routing runtime across multiple stdio MCP servers. Handles pagination, duplicate tool rejection, clean connection teardown on failures, and mcp v2 compatibility fixes.",
    tags: ["Python", "MCP v2", "Anthropic SDK", "AsyncIO"],
    url: "https://github.com/Nikilbb/multi-mcp-agent-router",
    note: "7 subtests + v2 fixes",
  },
  {
    name: "dependency-upgrade-advisor",
    title: "Dependency Upgrade Advisor (MCP)",
    category: "MCP & Tooling",
    badge: "2 tests passed",
    description:
      "Upgrade risk analyzer that inspects PyPI/npm manifests and queries Context7 and DeepWiki MCP servers to produce structured verdicts (Safe / Needs changes / Risky) with migration steps and verification checks.",
    tags: ["Python", "MCP", "Strands SDK", "Streamlit"],
    url: "https://github.com/Nikilbb/dependency-upgrade-advisor",
    note: "Lazy-loaded SDK deps",
  },
  {
    name: "financial-claim-verifier",
    title: "Financial Claim Verifier RAG",
    category: "RAG & Citations",
    badge: "18 tests passed",
    description:
      "Grounded verification pipeline that checks quantitative financial claims against source PDFs and structured filings, aligning evidence spans, decoding citations, and returning auditable verdicts.",
    tags: ["Python", "RAG", "Verification", "ReportLab"],
    url: "https://github.com/Nikilbb/financial-claim-verifier",
    note: "17 subtests verified",
  },
  {
    name: "knowledge-graph-rag-citations",
    title: "Knowledge Graph RAG with Citations",
    category: "RAG & Citations",
    badge: "16 tests passed",
    description:
      "Hybrid Neo4j Knowledge Graph + vector RAG system preserving relationship provenance and inline citation references so every synthesized answer traces back to concrete source edges.",
    tags: ["Python", "Neo4j", "Ollama", "Docker"],
    url: "https://github.com/Nikilbb/knowledge-graph-rag-citations",
    note: "Provenance verified",
  },
  {
    name: "earnings-call-analyst",
    title: "Earnings Call Analyst Agent",
    category: "GTM & Strategy",
    badge: "31 tests passed",
    description:
      "Structured earnings-call research agent with YouTube ingestion, transcript fallback, grounded market news, typed schemas, and a live FastAPI + web demo UI for analyst workflows.",
    tags: ["Python", "Google ADK", "FastAPI", "Web UI"],
    url: "https://github.com/Nikilbb/earnings-call-analyst",
    note: "Standalone package",
  },
  {
    name: "product-launch-intelligence",
    title: "Product Launch Intelligence Team",
    category: "GTM & Strategy",
    badge: "13/14 passed",
    description:
      "Multi-agent GTM and competitive intelligence suite combining market research, positioning analysis, and launch readiness briefs across coordinated web-search and article-extraction agents.",
    tags: ["Python", "Agno", "Multi-Agent", "Firecrawl"],
    url: "https://github.com/Nikilbb/product-launch-intelligence",
    note: "Streamlit + OpenAI/Gemini",
  },
  {
    name: "negotiation-battle-simulator",
    title: "AI Negotiation Battle Simulator",
    category: "AI Agents",
    badge: "20 tests passed",
    description:
      "Full-stack multi-agent B2B negotiation simulator pitting persona-driven Buyer and Seller agents against each other with state-owned turn validation, orchestrator coaching, and a Next.js UI.",
    tags: ["Python", "Google ADK", "AG-UI", "Next.js"],
    url: "https://github.com/Nikilbb/negotiation-battle-simulator",
    note: "Backend + Frontend",
  },
  {
    name: "ai-dashboard-canvas",
    title: "AI Dashboard Canvas (Generative UI)",
    category: "Generative UI",
    badge: "Next.js 15 + ADK",
    description:
      "Agentic Generative UI workspace where the chat drives a persistent live dashboard canvas—placing, updating, and rearranging Recharts KPIs and panels across turns via CopilotKit and AG-UI.",
    tags: ["TypeScript", "Next.js 15", "CopilotKit", "Recharts"],
    url: "https://github.com/Nikilbb/ai-dashboard-canvas",
    note: "Full-stack template",
  },
];

const MORE_REPOS = [
  {
    name: "enterprise-document-rag-engine",
    title: "Enterprise Document RAG Engine",
    category: "RAG & ML",
    badge: "GitHub Repo",
    description: "End-to-end document ingestion, chunking, retrieval, and question-answering pipeline.",
    tags: ["Python", "RAG", "Embeddings"],
    url: "https://github.com/Nikilbb/enterprise-document-rag-engine",
    note: "Existing repo",
  },
  {
    name: "mlops-fraud-microservice-docker",
    title: "MLOps Fraud Microservice (Docker)",
    category: "MLOps",
    badge: "GitHub Repo",
    description: "Containerized fraud detection inference microservice packaged for reproducible deployment.",
    tags: ["Python", "Docker", "MLOps"],
    url: "https://github.com/Nikilbb/mlops-fraud-microservice-docker",
    note: "Existing repo",
  },
  {
    name: "customer-churn-predictor-api",
    title: "Customer Churn Predictor API",
    category: "Applied ML",
    badge: "GitHub Repo",
    description: "Inference API serving trained churn-risk predictions for retention workflows.",
    tags: ["Python", "API", "ML"],
    url: "https://github.com/Nikilbb/customer-churn-predictor-api",
    note: "Existing repo",
  },
  {
    name: "euro-ledger",
    title: "Euro Ledger (PWA)",
    category: "Full-Stack",
    badge: "GitHub Repo",
    description: "Minimal Euro (€) personal expense tracker with budgets, charts, multi-receipt OCR scanning, CSV import/export, and PWA install.",
    tags: ["PWA", "Charts", "OCR"],
    url: "https://github.com/Nikilbb/euro-ledger",
    note: "Existing repo",
  },
];

const LAYERS = [
  {
    badge: "05 · SURFACE",
    title: "Generative UI & Seller Cards",
    desc: "Where intelligence turns into action: persistent CopilotKit/Recharts dashboard canvases and routed n8n seller review cards with zero spreadsheet handoffs.",
    link: "https://github.com/Nikilbb/ai-dashboard-canvas",
    label: "github.com/Nikilbb/ai-dashboard-canvas →",
  },
  {
    badge: "04 · ORCHESTRATION",
    title: "Multi-Agent & GTM Strategy",
    desc: "Stateful multi-agent teams with strict turn validation, persona simulation, and competitive launch intelligence synthesis across specialized tools.",
    link: "https://github.com/Nikilbb/negotiation-battle-simulator",
    label: "github.com/Nikilbb/negotiation-battle-simulator →",
  },
  {
    badge: "03 · EVIDENCE",
    title: "Grounded RAG & Citations",
    desc: "Hybrid Neo4j Knowledge Graph RAG and quantitative financial claim verification that preserve provenance and block hallucinated outputs.",
    link: "https://github.com/Nikilbb/knowledge-graph-rag-citations",
    label: "github.com/Nikilbb/knowledge-graph-rag-citations →",
  },
  {
    badge: "02 · TOOLING",
    title: "MCP Router & Governance Gate",
    desc: "Deterministic policy sandboxing, rate-limit enforcement, and dynamic multi-server MCP tool discovery with clean lifecycle teardown.",
    link: "https://github.com/Nikilbb/ai-agent-governance",
    label: "github.com/Nikilbb/ai-agent-governance →",
  },
  {
    badge: "01 · SIGNALS",
    title: "Always-On Monitors & Feeds",
    desc: "Continuous watchers ingesting GitHub releases, earnings calls, and live account triggers — ranking only high-signal changes for downstream agents.",
    link: "https://github.com/Nikilbb/release-radar-agent",
    label: "github.com/Nikilbb/release-radar-agent →",
  },
];

const TOTAL_PASSED = 250;

/* ---------------- WebGL Volumetric Low-Key Hero Shader ---------------- */
function initWebGLHero() {
  const canvas = document.getElementById("heroWebGL");
  if (!canvas) return;
  const gl = canvas.getContext("webgl", { alpha: true, antialias: false });
  if (!gl) return; // graceful CSS fallback

  const vsSource = `
    attribute vec2 a_pos;
    void main() {
      gl_Position = vec4(a_pos, 0.0, 1.0);
    }
  `;

  // Low-key obsidian studio + cobalt volumetric key light + subtle drifting caustic waves
  const fsSource = `
    precision mediump float;
    uniform vec2 u_res;
    uniform float u_time;
    uniform vec2 u_mouse;
    uniform float u_scroll;

    float hash(vec2 p) {
      return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
    }

    float noise(vec2 p) {
      vec2 i = floor(p);
      vec2 f = fract(p);
      f = f * f * (3.0 - 2.0 * f);
      return mix(
        mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
        mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
        f.y
      );
    }

    float fbm(vec2 p) {
      float v = 0.0;
      float a = 0.5;
      for (int i = 0; i < 4; i++) {
        v += a * noise(p);
        p *= 2.02;
        a *= 0.5;
      }
      return v;
    }

    void main() {
      vec2 uv = gl_FragCoord.xy / u_res.xy;
      vec2 p = (gl_FragCoord.xy - 0.5 * u_res.xy) / min(u_res.x, u_res.y);

      // Camera-coupled volumetric key light origin
      vec2 lightPos = vec2(0.32 + u_mouse.x * 0.12 - u_scroll * 0.16, 0.18 - u_mouse.y * 0.08 + u_scroll * 0.14);
      float d = length(p - lightPos);

      float flow = fbm(p * 1.65 + vec2(u_time * 0.05, -u_time * 0.03) + u_mouse * 0.15);
      float beam = exp(-d * 1.85) * (0.68 + 0.32 * flow);

      // Secondary deep horizon rim
      float horizon = exp(-abs(uv.y - 0.14 + u_scroll * 0.08) * 6.5) * 0.22 * flow;

      vec3 base = vec3(0.019, 0.024, 0.034);
      vec3 cobalt = vec3(0.357, 0.616, 1.0); // #5b9dff single accent
      vec3 col = base + cobalt * (beam * 0.34 + horizon * 0.28);

      // Soft radial vignette
      float vig = smoothstep(1.35, 0.28, length(p * vec2(0.88, 1.05)));
      col *= mix(0.38, 1.0, vig);

      gl_FragColor = vec4(col, 1.0);
    }
  `;

  function compile(type, src) {
    const s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
  }

  const vs = compile(gl.VERTEX_SHADER, vsSource);
  const fs = compile(gl.FRAGMENT_SHADER, fsSource);
  if (!vs || !fs) return;

  const prog = gl.createProgram();
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;

  gl.useProgram(prog);
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 1,-1, -1,1, 1,1]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, "a_pos");
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

  const uRes = gl.getUniformLocation(prog, "u_res");
  const uTime = gl.getUniformLocation(prog, "u_time");
  const uMouse = gl.getUniformLocation(prog, "u_mouse");
  const uScroll = gl.getUniformLocation(prog, "u_scroll");

  let mx = 0, my = 0, cmx = 0, cmy = 0, sp = 0;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.floor(canvas.clientWidth * dpr);
    canvas.height = Math.floor(canvas.clientHeight * dpr);
    gl.viewport(0, 0, canvas.width, canvas.height);
  }
  resize();
  window.addEventListener("resize", resize, { passive: true });
  window.addEventListener("pointermove", (e) => {
    mx = (e.clientX / window.innerWidth - 0.5) * 2;
    my = (e.clientY / window.innerHeight - 0.5) * 2;
  }, { passive: true });
  window.addEventListener("scroll", () => {
    sp = Math.min(1, window.scrollY / Math.max(1, window.innerHeight));
  }, { passive: true });

  const start = performance.now();
  function draw(now) {
    cmx += (mx - cmx) * 0.05;
    cmy += (my - cmy) * 0.05;
    gl.uniform2f(uRes, canvas.width, canvas.height);
    gl.uniform1f(uTime, (now - start) * 0.001);
    gl.uniform2f(uMouse, cmx, cmy);
    gl.uniform1f(uScroll, sp);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);
}

/* ---------------- Cards + Micro-Interactions + Reveal ---------------- */
function attachCardSpotlight(card) {
  card.addEventListener("pointermove", (e) => {
    const r = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${((e.clientX - r.left) / r.width) * 100}%`);
    card.style.setProperty("--my", `${((e.clientY - r.top) / r.height) * 100}%`);
  }, { passive: true });
}

let revealObserver;
function observeReveals(root = document) {
  const els = root.querySelectorAll("[data-reveal]:not(.in-view)");
  if (!revealObserver) {
    revealObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            revealObserver.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
  }
  els.forEach((el) => revealObserver.observe(el));
}

function renderCards(container, items) {
  container.innerHTML = "";
  if (items.length === 0) {
    container.innerHTML = `<p class="col-12" style="color: var(--ink-muted);">No matching projects found. Try another keyword or filter.</p>`;
    return;
  }
  items.forEach((p, idx) => {
    const card = document.createElement("article");
    card.className = "card col-6";
    card.setAttribute("data-reveal", "");
    card.style.setProperty("--delay", `${(idx % 6) * 65}ms`);
    card.innerHTML = `
      <div class="card-top">
        <span class="cat-tag">${p.category}</span>
        <span class="test-badge">${p.badge}</span>
      </div>
      <h3>${p.title}</h3>
      <p>${p.description}</p>
      <div class="tags">
        ${p.tags.map((t) => `<span class="tag">${t}</span>`).join("")}
      </div>
      <div class="card-foot">
        <a class="card-link" href="${p.url}" target="_blank" rel="noopener">View repository →</a>
        <span class="card-note">${p.note}</span>
      </div>
    `;
    attachCardSpotlight(card);
    container.appendChild(card);
  });
  observeReveals(container);
}

/* ---------------- Scroll Camera + Progress + DoF ---------------- */
function initScrollCameraAndDoF() {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const heroTrack = document.getElementById("heroTrack");
  const cameraRig = document.getElementById("cameraRig");
  const sceneType = document.getElementById("sceneType");
  const sculpture = document.getElementById("heroSculpture");
  const camHud = document.getElementById("camHud");
  const progressBar = document.getElementById("scrollProgress");

  let mx = 0, my = 0, curMx = 0, curMy = 0;
  let scrollP = 0, curP = 0;

  window.addEventListener("pointermove", (e) => {
    mx = (e.clientX / window.innerWidth - 0.5) * 2;
    my = (e.clientY / window.innerHeight - 0.5) * 2;
  }, { passive: true });

  function updateTargets() {
    const rect = heroTrack.getBoundingClientRect();
    const maxScroll = Math.max(1, heroTrack.offsetHeight - window.innerHeight);
    scrollP = Math.min(1, Math.max(0, -rect.top / maxScroll));
    const pageMax = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    if (progressBar) {
      progressBar.style.transform = `scaleX(${Math.min(1, window.scrollY / pageMax).toFixed(4)})`;
    }
  }

  window.addEventListener("scroll", updateTargets, { passive: true });
  updateTargets();
  if (prefersReduced) return;

  function tick() {
    curMx += (mx - curMx) * 0.06;
    curMy += (my - curMy) * 0.06;
    curP += (scrollP - curP) * 0.09;

    const z = Math.round(curP * 190);
    const pitch = curP * 9.5 - curMy * 3.2;
    const yaw = curMx * 4.8 - curP * 3.8;
    const scale = 1 - curP * 0.055;

    cameraRig.style.transform = `translate3d(0, ${-curP * 36}px, ${z}px) rotateX(${pitch}deg) rotateY(${yaw}deg) scale(${scale})`;
    sceneType.style.transform = `translate3d(${-curMx * 24}px, ${curP * 52 - curMy * 14}px, -220px) scale(${1.15 + curP * 0.14})`;
    sceneType.style.filter = `blur(${(2.4 + curP * 3.6).toFixed(2)}px)`;
    sculpture.style.transform = `translate3d(${curMx * 14}px, ${-curP * 26}px, ${curP * 56}px)`;

    if (camHud) camHud.textContent = `CAM Z:${String(z).padStart(3, "0")}`;
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

/* ---------------- Interactive Exploded 5-Layer Stack ---------------- */
function initExplodedView() {
  const stack = document.getElementById("explodeStack");
  const layers = Array.from(stack.querySelectorAll(".stack-layer"));
  const buttons = Array.from(document.querySelectorAll(".layer-btn"));
  const range = document.getElementById("explodeRange");
  const toggle = document.getElementById("toggleExplode");
  const section = document.getElementById("architecture");

  const detailBadge = document.getElementById("detailBadge");
  const detailTitle = document.getElementById("detailTitle");
  const detailDesc = document.getElementById("detailDesc");
  const detailLink = document.getElementById("detailLink");

  let activeIdx = 0;
  let userOverride = false;

  function applySpread(pct) {
    // Pure vertical separation along the CAD axis — guaranteed zero overlap at 100%, tight machined stack at 0%
    const step = 13 + (pct / 100) * 78; // 13px assembled -> 91px fully exploded (slab height = 68px)
    const center = (layers.length - 1) / 2;
    const hint = document.getElementById("explodeHint");
    layers.forEach((el, i) => {
      const y = (i - center) * step;
      const dist = Math.abs(i - activeIdx);
      const isSelected = i === activeIdx;
      el.style.zIndex = String(isSelected ? 20 : layers.length - i);
      el.style.setProperty("--ty", `${y.toFixed(1)}px`);
      el.style.setProperty("--tx", `${isSelected ? 20 : 0}px`);
      el.style.setProperty("--sc", `${isSelected ? 1.03 : 1 - dist * 0.015}`);
      el.style.opacity = isSelected ? "1" : `${pct < 25 ? 0.92 : Math.max(0.55, 0.88 - dist * 0.1).toFixed(2)}`;
    });
    if (hint) {
      hint.textContent = pct < 10 ? "ASSEMBLED STACK" : `EXPLODED CAD AXIS · ${pct}%`;
    }
    toggle.textContent = pct > 20 ? "Assemble" : "Explode";
  }

  function selectLayer(idx) {
    activeIdx = idx;
    layers.forEach((el, i) => el.classList.toggle("active", i === idx));
    buttons.forEach((el, i) => el.classList.toggle("active", i === idx));
    const info = LAYERS[idx];
    detailBadge.textContent = info.badge;
    detailTitle.textContent = info.title;
    detailDesc.textContent = info.desc;
    detailLink.href = info.link;
    detailLink.textContent = info.label;
    applySpread(Number(range.value));
  }

  layers.forEach((el, i) => el.addEventListener("click", () => selectLayer(i)));
  buttons.forEach((el, i) => el.addEventListener("click", () => selectLayer(i)));

  range.addEventListener("input", () => {
    userOverride = true;
    applySpread(Number(range.value));
  });

  toggle.addEventListener("click", () => {
    userOverride = true;
    const next = Number(range.value) > 20 ? 0 : 88;
    range.value = String(next);
    applySpread(next);
  });

  window.addEventListener("scroll", () => {
    if (userOverride) return;
    const rect = section.getBoundingClientRect();
    const vh = window.innerHeight;
    const raw = (vh - rect.top) / (vh + rect.height * 0.45);
    const pct = Math.round(Math.min(1, Math.max(0, raw)) * 96);
    range.value = String(pct);
    applySpread(pct);
  }, { passive: true });

  selectLayer(0);
}

function emitSparks(x, y, count = 8) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  for (let i = 0; i < count; i++) {
    const p = document.createElement("span");
    p.className = "hover-spark";
    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5;
    const dist = 20 + Math.random() * 34;
    const dx = Math.cos(angle) * dist;
    const dy = Math.sin(angle) * dist;
    p.style.left = `${x}px`;
    p.style.top = `${y}px`;
    document.body.appendChild(p);
    p.animate(
      [
        { transform: "translate(-50%, -50%) scale(1)", opacity: 1 },
        { transform: `translate(calc(-50% + ${dx.toFixed(1)}px), calc(-50% + ${dy.toFixed(1)}px)) scale(0.15)`, opacity: 0 },
      ],
      { duration: 420 + Math.random() * 200, easing: "cubic-bezier(0.16, 1, 0.3, 1)" }
    ).onfinish = () => p.remove();
  }
}

function initHoverSparks() {
  document.addEventListener("pointerenter", (e) => {
    if (!(e.target instanceof Element)) return;
    if (!e.target.matches(".stack-layer, .btn-primary, .glass-plane, .layer-btn")) return;
    const target = e.target;
    const r = target.getBoundingClientRect();
    emitSparks(e.clientX || r.left + r.width / 2, e.clientY || r.top + r.height / 2, target.classList.contains("stack-layer") ? 9 : 6);
  }, true);

  document.addEventListener("pointermove", (e) => {
    const slab = e.target.closest?.(".stack-layer");
    if (!slab) return;
    const r = slab.getBoundingClientRect();
    slab.style.setProperty("--sx", `${((e.clientX - r.left) / r.width) * 100}%`);
    slab.style.setProperty("--sy", `${((e.clientY - r.top) / r.height) * 100}%`);
  }, { passive: true });
}

function init() {
  const passedEl = document.getElementById("passedCount");
  if (passedEl) passedEl.textContent = `${TOTAL_PASSED}`;

  const projectGrid = document.getElementById("projectGrid");
  const moreGrid = document.getElementById("moreGrid");
  const filterPills = document.getElementById("filterPills");
  const searchInput = document.getElementById("searchInput");

  let activeFilter = "all";
  let query = "";

  function update() {
    const q = query.trim().toLowerCase();
    const filtered = AI_PROJECTS.filter((p) => {
      const catMatch = activeFilter === "all" || p.category === activeFilter;
      const text = `${p.title} ${p.name} ${p.category} ${p.description} ${p.tags.join(" ")}`.toLowerCase();
      return catMatch && (!q || text.includes(q));
    });
    renderCards(projectGrid, filtered);
  }

  filterPills.addEventListener("click", (e) => {
    const btn = e.target.closest(".pill");
    if (!btn) return;
    activeFilter = btn.dataset.filter;
    for (const el of filterPills.querySelectorAll(".pill")) {
      el.classList.toggle("active", el === btn);
    }
    update();
  });

  searchInput.addEventListener("input", (e) => {
    query = e.target.value;
    update();
  });

  initWebGLHero();
  update();
  renderCards(moreGrid, MORE_REPOS);
  observeReveals();
  initScrollCameraAndDoF();
  initExplodedView();
  initHoverSparks();
}

document.addEventListener("DOMContentLoaded", init);
