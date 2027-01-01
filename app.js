// Nikil B Bangera — Portfolio data & interactivity
// All test counts verified directly on local runs (Windows / Python 3.14).

const AI_PROJECTS = [
  {
    name: "release-radar-agent",
    title: "Release Radar Agent",
    category: "AI Agents",
    badge: "125 tests passed",
    badgeType: "test",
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
    badgeType: "test",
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
    badgeType: "test",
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
    badgeType: "test",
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
    badgeType: "test",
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
    badgeType: "test",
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
    badgeType: "test",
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
    badge: "13 tests passed",
    badgeType: "test",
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
    badgeType: "test",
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
    badgeType: "stack",
    description:
      "Agentic Generative UI workspace where the chat drives a persistent live dashboard canvas—placing, updating, and rearranging Recharts KPIs and panels across turns via CopilotKit and AG-UI.",
    tags: ["TypeScript", "Next.js 15", "CopilotKit", "Recharts"],
    url: "https://github.com/Nikilbb/ai-dashboard-canvas",
    note: "Full-stack template",
  },
];

const WEB_APPS = [
  {
    name: "revleak",
    title: "RevLeak — SaaS Revenue Leak Auditor",
    category: "Founder Product",
    badge: "Flagship · Live",
    badgeType: "test",
    description:
      "Micro-SaaS billing auditor that scans Stripe/subscription CSVs privately in the browser with 6 deterministic checks (failed payments, expired trials, discount leakage, zombie seats, duplicates, at-risk renewals), live FX rates, PDF board reports & Firebase Auth. 4/4 unit tests passing.",
    tags: ["Micro-SaaS", "Live FX", "PDF Report", "Firebase Auth"],
    url: "https://github.com/Nikilbb/revleak",
    liveUrl: "https://nikilbb.github.io/revleak/",
    note: "Flagship product",
  },
  {
    name: "signalcrm-pipeline",
    title: "SignalCRM — B2B SaaS Pipeline",
    category: "CRM Web App",
    badge: "Live Demo",
    badgeType: "test",
    description:
      "Interactive B2B SaaS CRM with Kanban deal pipeline, buying-signal tags, ICP scores, multi-currency (€/$/£/₹) weighted forecast, per-deal activity timeline, CSV export, and dark/light mode.",
    tags: ["CRM", "Kanban", "Multi-Currency", "localStorage"],
    url: "https://github.com/Nikilbb/signalcrm-pipeline",
    liveUrl: "https://nikilbb.github.io/signalcrm-pipeline/",
    note: "Cross-module forecast",
  },
  {
    name: "ledgerops-erp",
    title: "LedgerOps — Wholesale ERP",
    category: "ERP Web App",
    badge: "Live Demo",
    badgeType: "test",
    description:
      "Interactive wholesale & e-commerce ERP with real cross-module workflows: receiving POs auto-updates SKU stock, fulfilling sales orders blocks overselling, deducts inventory & computes gross margin.",
    tags: ["ERP", "Inventory", "PO / SO Flow", "Multi-Currency"],
    url: "https://github.com/Nikilbb/ledgerops-erp",
    liveUrl: "https://nikilbb.github.io/ledgerops-erp/",
    note: "Real stock & margin math",
  },
  {
    name: "pulseboard-saas-analytics",
    title: "PulseBoard — SaaS Analytics",
    category: "SaaS Web App",
    badge: "Live Demo",
    badgeType: "test",
    description:
      "Interactive SaaS revenue & retention analytics dashboard with MRR area chart + hover tooltips, plan mix breakdown, 6-month cohort heatmap, sortable accounts table, CSV export, and dark/light mode.",
    tags: ["JavaScript", "Canvas Chart", "SaaS UI", "CSV Export"],
    url: "https://github.com/Nikilbb/pulseboard-saas-analytics",
    liveUrl: "https://nikilbb.github.io/pulseboard-saas-analytics/",
    note: "Client-side demo",
  },
  {
    name: "invoiceloft-studio",
    title: "InvoiceLoft — Invoice Builder",
    category: "SMB Web App",
    badge: "Live Demo",
    badgeType: "test",
    description:
      "Private, print-ready invoice & estimate generator with live split-pane A4 preview, multi-currency (€/$/£/₹) VAT/discount math, localStorage drafts, and one-click PDF/Print export.",
    tags: ["JavaScript", "Print CSS", "localStorage", "PDF"],
    url: "https://github.com/Nikilbb/invoiceloft-studio",
    liveUrl: "https://nikilbb.github.io/invoiceloft-studio/",
    note: "Client-side demo",
  },
  {
    name: "jsoncraft-devstudio",
    title: "JsonCraft — API & JSON Workbench",
    category: "Developer Tool",
    badge: "Live Demo",
    badgeType: "test",
    description:
      "100% browser-based developer utility: real-time JSON validation, collapsible tree viewer, TypeScript interface generator, RFC-safe CSV export, structural diff viewer, and copy/download actions.",
    tags: ["JavaScript", "TypeScript Gen", "JSON Diff", "CSV"],
    url: "https://github.com/Nikilbb/jsoncraft-devstudio",
    liveUrl: "https://nikilbb.github.io/jsoncraft-devstudio/",
    note: "Client-side demo",
  },
  {
    name: "thesportswiz",
    title: "The Sports Wiz (thesportswiz.net)",
    category: "Client Platform",
    badge: "CI/CD + Automation",
    badgeType: "test",
    description:
      "Full custom WordPress theme redesign and automated publishing monorepo for a football media site—zero-bloat layout, light/dark mode, JSON-LD SEO schema, SSH/rsync deploy, and twice-daily Google Trends → Gemini → WordPress REST pipeline.",
    tags: ["WordPress", "Python", "Gemini", "GitHub Actions"],
    url: "https://github.com/Nikilbb/thesportswiz",
    liveUrl: "https://thesportswiz.net",
    note: "Production redesign",
  },
  {
    name: "euro-ledger",
    title: "Euro Ledger (PWA)",
    category: "Finance Web App",
    badge: "TypeScript PWA",
    badgeType: "test",
    description:
      "Minimal Euro (€) personal expense tracker built for daily mobile use—featuring budgets, spending charts, multi-receipt OCR scanning, batch entry, CSV import/export, and offline-ready PWA installation.",
    tags: ["TypeScript", "PWA", "OCR", "Charts"],
    url: "https://github.com/Nikilbb/euro-ledger",
    note: "Installable web app",
  },
  {
    name: "tax-landing-page",
    title: "Tax & Finance Landing Page",
    category: "Client Web App",
    badge: "Live on Vercel",
    badgeType: "test",
    description:
      "Clean, responsive TypeScript web application built for a finance/tax assessment—designed for fast clarity, structured service presentation, and production deployment on Vercel.",
    tags: ["TypeScript", "Vercel", "Responsive UI"],
    url: "https://github.com/Nikilbb/tax-landing-page",
    liveUrl: "https://tax-landing-page-inky.vercel.app",
    note: "Live deployment",
  },
  {
    name: "SiteForGaneshDesignmaticsLtd",
    title: "Ganesh Designmatics Ltd Website",
    category: "Client Website",
    badge: "Client Delivery",
    badgeType: "stack",
    description:
      "Responsive company website built and delivered for Ganesh Designmatics Ltd during an internship engagement, showcasing services and corporate identity cleanly across desktop and mobile.",
    tags: ["HTML", "CSS", "Client Project"],
    url: "https://github.com/Nikilbb/SiteForGaneshDesignmaticsLtd",
    note: "Internship delivery",
  },
];

const MORE_REPOS = [
  {
    name: "enterprise-document-rag-engine",
    title: "Enterprise Document RAG Engine",
    category: "RAG & ML",
    badge: "GitHub Repo",
    badgeType: "stack",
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
    badgeType: "stack",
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
    badgeType: "stack",
    description: "Inference API serving trained churn-risk predictions for retention workflows.",
    tags: ["Python", "API", "ML"],
    url: "https://github.com/Nikilbb/customer-churn-predictor-api",
    note: "Existing repo",
  },
  {
    name: "market-etl-analytics-pipeline",
    title: "Market ETL Analytics Pipeline",
    category: "Data Eng",
    badge: "GitHub Repo",
    badgeType: "stack",
    description: "Automated ETL pipeline ingesting, transforming, and analyzing market data streams.",
    tags: ["Python", "ETL", "Analytics"],
    url: "https://github.com/Nikilbb/market-etl-analytics-pipeline",
    note: "Existing repo",
  },
];

const TOTAL_PASSED = 250;

function renderCards(container, items) {
  container.innerHTML = "";
  if (items.length === 0) {
    container.innerHTML = `<p style="color: var(--ink-muted); grid-column: 1 / -1;">No matching projects found. Try another keyword or filter.</p>`;
    return;
  }
  for (const p of items) {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <div class="card-top">
        <span class="cat-tag">${p.category}</span>
        <span class="test-badge ${p.badgeType === "stack" ? "stack" : ""}">${p.badge}</span>
      </div>
      <h3>${p.title}</h3>
      <p>${p.description}</p>
      <div class="tags">
        ${p.tags.map((t) => `<span class="tag">${t}</span>`).join("")}
      </div>
      <div class="card-foot">
        <span style="display:flex;gap:14px;align-items:center;">
          <a class="card-link" href="${p.url}" target="_blank" rel="noopener">View repository →</a>
          ${p.liveUrl ? `<a class="card-link" style="color:var(--accent);" href="${p.liveUrl}" target="_blank" rel="noopener">Live site ↗</a>` : ""}
        </span>
        <span class="card-note">${p.note}</span>
      </div>
    `;
    container.appendChild(card);
  }
}

function init() {
  const passedEl = document.getElementById("passedCount");
  if (passedEl) passedEl.textContent = `${TOTAL_PASSED}`;

  const webAppsGrid = document.getElementById("webAppsGrid");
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

  update();
  if (webAppsGrid) renderCards(webAppsGrid, WEB_APPS);
  renderCards(moreGrid, MORE_REPOS);

  // Theme toggle
  const toggle = document.getElementById("themeToggle");
  const root = document.documentElement;
  const saved = localStorage.getItem("theme");
  if (saved === "dark") {
    root.setAttribute("data-theme", "dark");
    toggle.textContent = "LIGHT";
  }
  toggle.addEventListener("click", () => {
    const isDark = root.getAttribute("data-theme") === "dark";
    if (isDark) {
      root.removeAttribute("data-theme");
      localStorage.setItem("theme", "light");
      toggle.textContent = "DARK";
    } else {
      root.setAttribute("data-theme", "dark");
      localStorage.setItem("theme", "dark");
      toggle.textContent = "LIGHT";
    }
  });
}

document.addEventListener("DOMContentLoaded", init);
