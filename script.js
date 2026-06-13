document.getElementById('yr').textContent = new Date().getFullYear();

const experiences = [
  {
    title: "Data Scientist", company: "Elevance Health", location: "Chicago, USA",
    period: "Jan 2023 – Present", current: true,
    projects: [
      { name: "PME (Pro-Active Member Engagement)", desc: "Propensity to Close model — 86% precision, 94.6% accuracy. Validated 15% completion lift via A/B testing. Built Cohort Builder Agentic AI (Autogen, text2sql, Qdrant, NetworkX)." },
      { name: "IntelliAuth", desc: "AWS Textract + GPT-4 pipeline — 60% review time and 30% token cost reduction." },
      { name: "Clinical AI", desc: "Predictive models generating $3.2M in annual cost savings via proactive risk stratification." },
      { name: "DART", desc: "PMPM cost forecasting with 4% accuracy improvement." },
      { name: "ANNA", desc: "Multi-stage NLP pipeline for medical entity recognition and clinical note summarization with PHI protection." }
    ]
  },
  {
    title: "Data Scientist", company: "Labelmaster", location: "Chicago, USA",
    period: "Jan 2022 – May 2022", current: false,
    projects: [
      { name: "Customer Retention", desc: "Ensemble churn model with 93.9% recall, retaining ~$200K annual revenue." },
      { name: "Customer Segmentation", desc: "RFM + k-means on 50K+ users." }
    ]
  },
  {
    title: "Analyst", company: "Infosys Ltd (ExxonMobil)", location: "India",
    period: "2017 – 2019", current: false,
    projects: [
      { name: "Predictive Maintenance", desc: "Reduced equipment downtime by 20%, saving $150K annually." },
      { name: "Data Automation", desc: "Python/SQL workflows cutting manual processing time by 25%." }
    ]
  }
];

document.getElementById('timeline').innerHTML = experiences.map(e => `
  <div class="exp">
    <div class="exp-head">
      ${e.current ? '<span class="tag cur">Current</span>' : ''}
      <span class="tag dt">${e.period}</span>
    </div>
    <h3>${e.title}</h3>
    <div class="where">${e.company} · ${e.location}</div>
    <ul>${e.projects.map(p => `<li><b>${p.name}:</b> ${p.desc}</li>`).join('')}</ul>
  </div>
`).join('');

const skills = [
  { title: "Programming & DS", items: ["Python","SQL","Pandas","NumPy","Scikit-learn","TensorFlow","PyTorch"] },
  { title: "Generative AI & LLMs", items: ["LangChain","LangGraph","GPT-4/o","Autogen","RAG","Hugging Face","BERT","Prompt Engineering","Qdrant"] },
  { title: "Cloud & Big Data", items: ["Snowflake","AWS (S3, Lambda, EC2, Textract)","Azure","Spark","Kafka","PostgreSQL","PySpark"] },
  { title: "MLOps & Engineering", items: ["MLFlow","Feast","Docker","CI/CD","uv","Git","Model Quantization"] },
  { title: "ML & Statistics", items: ["Predictive Modeling","Forecasting","Time Series","Bayesian Inference","SHAP","A/B Testing","Causal Inference"] },
  { title: "NLP", items: ["Advanced NLP","Medical NER","Clinical Note Summarization","OCR Integration"] }
];
document.getElementById('skills-grid').innerHTML = skills.map(s => `
  <div class="skill-card">
    <h3>${s.title}</h3>
    <div class="chips">${s.items.map(i => `<span class="chip-sm">${i}</span>`).join('')}</div>
  </div>
`).join('');

const projects = [
  { title: "PME (Pro-Active Member Engagement)", category: "professional",
    desc: "PTC model (86% precision, 94.6% accuracy). +15% completion via A/B testing. Built Cohort Builder Agentic AI with Autogen/text2sql and Qdrant + NetworkX vector graph.",
    metrics: ["86% Precision","94.6% Accuracy","+15% Completion"], tech: ["Autogen","text2sql","Qdrant","NetworkX"] },
  { title: "IntelliAuth", category: "professional",
    desc: "AWS Textract + GPT-4 pipeline for intelligent document authentication.",
    metrics: ["60% Review Time ↓","30% Cost ↓"], tech: ["AWS Textract","GPT-4","RAG","Python"] },
  { title: "Clinical AI", category: "professional",
    desc: "Predictive models for risk stratification across COPD, ER utilization, and Oncology.",
    metrics: ["$3.2M Annual Savings"], tech: ["Scikit-learn","SHAP","Snowflake"] },
  { title: "DART", category: "professional",
    desc: "Data-Driven Automated Renewal Target — PMPM cost forecasting.",
    metrics: ["+4% Accuracy"], tech: ["MLflow","Python"] },
  { title: "ANNA", category: "professional",
    desc: "Automated Nurse Notes — multi-stage NLP with PHI protection.",
    metrics: ["Medical NER","PHI Protection"], tech: ["T5","GPT-4","Hugging Face"] },
  { title: "CodeReviewer-AI", category: "personal",
    desc: "End-to-end LLM fine-tuning: QLoRA, supervised fine-tuning, DPO, GRPO, and LLM evaluation.",
    metrics: ["QLoRA","DPO","GRPO"], tech: ["LLM Fine-tuning","Python"],
    github: "https://github.com/sjanwalkar/CodeReviewer-AI" },
  { title: "DocuWise", category: "personal",
    desc: "RAG over PDFs, multi-agent workflow (ReAct), MCP tools, FastAPI, Docker / Cloud Run.",
    metrics: ["RAG","Multi-agent","MCP"], tech: ["FastAPI","Docker","Cloud Run"],
    github: "https://github.com/sjanwalkar/DocuWise" },
  { title: "House Price Prediction", category: "personal",
    desc: "Full-stack real-estate valuation with XGBoost deployed on cloud.",
    metrics: ["94.7% R²"], tech: ["XGBoost","Flask","AWS EC2","Azure"],
    github: "https://github.com/sjanwalkar/House-price-prediction" },
  { title: "AI Chatbot", category: "personal",
    desc: "Chatbot with TensorFlow + NLTK and a CI/CD pipeline.",
    metrics: ["99.7% Train Acc."], tech: ["TensorFlow","NLTK","AWS","CI/CD"],
    github: "https://github.com/sjanwalkar/ChatBot" },
  { title: "Flight Booking Web App", category: "personal",
    desc: "Full-stack booking app with PostgreSQL and payment integration.",
    metrics: ["Full-Stack","Payments"], tech: ["PostgreSQL","JSP"],
    github: "https://github.com/sjanwalkar/Flight_booking_web_Application" },
  { title: "Credit Card Fraud Detection", category: "personal",
    desc: "Anomaly detection on PCA-transformed transaction data to flag fraud.",
    metrics: ["Anomaly Detection","PCA"], tech: ["Scikit-learn","Python"],
    github: "https://github.com/sjanwalkar/Credit_card_fraud_detection_using_ML" },
  { title: "A/B Testing", category: "personal",
    desc: "Web conversion analysis with Frequentist and Bayesian hypothesis testing.",
    metrics: ["Frequentist","Bayesian"], tech: ["Python","Statistics"],
    github: "https://github.com/sjanwalkar/AB-Testing" }
];

const filters = ["All","Professional","Personal"];
const filtersEl = document.getElementById('filters');
const grid = document.getElementById('projects-grid');
let active = "All";

function renderFilters(){
  filtersEl.innerHTML = filters.map(f =>
    `<button class="filter ${f===active?'active':''}" data-f="${f}">${f}</button>`
  ).join('');
  filtersEl.querySelectorAll('button').forEach(b =>
    b.addEventListener('click', () => { active = b.dataset.f; renderFilters(); renderProjects(); })
  );
}
function renderProjects(){
  const list = active === "All" ? projects : projects.filter(p => p.category === active.toLowerCase());
  grid.innerHTML = list.map(p => `
    <div class="proj">
      <div class="proj-head">
        <span class="cat ${p.category==='professional'?'pro':'per'}">${p.category[0].toUpperCase()+p.category.slice(1)}</span>
        ${p.github ? `<a class="gh" href="${p.github}" target="_blank" rel="noopener">GitHub ↗</a>` : ''}
      </div>
      <h3>${p.title}</h3>
      <p>${p.desc}</p>
      <div class="metrics">${p.metrics.map(m=>`<span class="metric">${m}</span>`).join('')}</div>
      <div class="tech">${p.tech.map(t=>`<span>${t}</span>`).join('')}</div>
    </div>
  `).join('');
}
renderFilters(); renderProjects();
