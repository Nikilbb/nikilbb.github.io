const AI_PROJECTS = [
  {
    title: "Release Radar Agent",
    category: "AI Agents",
    badge: "125 tests",
    desc: "Always-on dependency monitor (Google ADK + FastAPI) ranking breaking, security, and yanked releases.",
    tags: ["Python", "Google ADK", "FastAPI"],
    url: "https://github.com/Nikilbb/release-radar-agent",
  },
  {
    title: "AI Agent Governance & Trust Layer",
    category: "AI Agents",
    badge: "17 tests",
    desc: "Policy-based sandboxing intercepting agent tool calls with filesystem, network, rate-limit, and audit guards.",
    tags: ["Python", "Policy Engine", "Audit Log"],
    url: "https://github.com/Nikilbb/ai-agent-governance",
  },
  {
    title: "Multi-MCP Agent Router",
    category: "MCP",
    badge: "8 tests",
    desc: "Dynamic tool discovery and routing across stdio MCP servers with mcp v2 compatibility fixes.",
    tags: ["Python", "MCP v2", "Anthropic SDK"],
    url: "https://github.com/Nikilbb/multi-mcp-agent-router",
  },
  {
    title: "Dependency Upgrade Advisor",
    category: "MCP",
    badge: "2 tests",
    desc: "Queries Context7 and DeepWiki MCP servers to assess PyPI/npm upgrade risks and migration steps.",
    tags: ["Python", "MCP", "Strands SDK"],
    url: "https://github.com/Nikilbb/dependency-upgrade-advisor",
  },
  {
    title: "Financial Claim Verifier",
    category: "RAG",
    badge: "18 tests",
    desc: "Checks quantitative financial claims against source PDFs with evidence alignment and verifiable verdicts.",
    tags: ["Python", "RAG", "ReportLab"],
    url: "https://github.com/Nikilbb/financial-claim-verifier",
  },
  {
    title: "Knowledge Graph RAG with Citations",
    category: "RAG",
    badge: "16 tests",
    desc: "Hybrid Neo4j knowledge graph + vector RAG preserving relationship provenance and inline citations.",
    tags: ["Python", "Neo4j", "Ollama"],
    url: "https://github.com/Nikilbb/knowledge-graph-rag-citations",
  },
  {
    title: "Earnings Call Analyst",
    category: "GTM",
    badge: "31 tests",
    desc: "Transcript & YouTube ingestion agent with grounded market news, typed schemas, and a live FastAPI UI.",
    tags: ["Python", "Google ADK", "FastAPI"],
    url: "https://github.com/Nikilbb/earnings-call-analyst",
  },
  {
    title: "Product Launch Intelligence",
    category: "GTM",
    badge: "13/14 tests",
    desc: "Multi-agent competitive research and GTM launch brief generator using Agno, search, and Firecrawl.",
    tags: ["Python", "Agno", "Firecrawl"],
    url: "https://github.com/Nikilbb/product-launch-intelligence",
  },
  {
    title: "AI Negotiation Battle Simulator",
    category: "AI Agents",
    badge: "20 tests",
    desc: "Persona-driven Buyer vs. Seller multi-agent simulator with state-owned turns and Next.js frontend.",
    tags: ["Python", "Google ADK", "Next.js"],
    url: "https://github.com/Nikilbb/negotiation-battle-simulator",
  },
  {
    title: "AI Dashboard Canvas",
    category: "UI",
    badge: "Next.js 15",
    desc: "Generative UI workspace where chat drives live Recharts panels and KPIs via CopilotKit and AG-UI.",
    tags: ["TypeScript", "Next.js 15", "CopilotKit"],
    url: "https://github.com/Nikilbb/ai-dashboard-canvas",
  },
];

const MORE_REPOS = [
  {
    title: "Enterprise Document RAG Engine",
    desc: "End-to-end document ingestion, chunking, retrieval, and QA pipeline.",
    url: "https://github.com/Nikilbb/enterprise-document-rag-engine",
  },
  {
    title: "MLOps Fraud Microservice",
    desc: "Containerized fraud detection inference API packaged with Docker.",
    url: "https://github.com/Nikilbb/mlops-fraud-microservice-docker",
  },
  {
    title: "Customer Churn Predictor API",
    desc: "REST API serving trained churn-risk predictions.",
    url: "https://github.com/Nikilbb/customer-churn-predictor-api",
  },
  {
    title: "Euro Ledger",
    desc: "Euro (€) personal expense tracker with budgets, charts, OCR scanning, and PWA install.",
    url: "https://github.com/Nikilbb/euro-ledger",
  },
];

function renderProjects(items) {
  const list = document.getElementById("projectList");
  list.innerHTML = items
    .map(
      (p) => `
      <a class="row" href="${p.url}" target="_blank" rel="noopener">
        <div>
          <div class="row-title">
            <strong>${p.title}</strong>
            <span class="row-cat">${p.category}</span>
          </div>
          <p class="row-desc">${p.desc}</p>
          <div class="row-tags">${p.tags.map((t) => `<span>${t}</span>`).join("")}</div>
        </div>
        <div class="row-right">
          <span class="badge">${p.badge}</span>
          <span class="row-link">Repo ↗</span>
        </div>
      </a>`
    )
    .join("");
}

function renderMore() {
  const list = document.getElementById("moreList");
  list.innerHTML = MORE_REPOS.map(
    (p) => `
    <a class="row" href="${p.url}" target="_blank" rel="noopener">
      <div>
        <div class="row-title"><strong>${p.title}</strong></div>
        <p class="row-desc">${p.desc}</p>
      </div>
      <div class="row-right">
        <span class="row-link">Repo ↗</span>
      </div>
    </a>`
  ).join("");
}

function init() {
  renderProjects(AI_PROJECTS);
  renderMore();

  const filters = document.getElementById("filters");
  filters.addEventListener("click", (e) => {
    const btn = e.target.closest(".pill");
    if (!btn) return;
    filters.querySelectorAll(".pill").forEach((el) => el.classList.toggle("active", el === btn));
    const cat = btn.dataset.filter;
    renderProjects(cat === "all" ? AI_PROJECTS : AI_PROJECTS.filter((p) => p.category === cat));
  });
}

document.addEventListener("DOMContentLoaded", init);
