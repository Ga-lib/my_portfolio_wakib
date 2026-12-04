// ============================================================
//  PORTFOLIO DATA — edit this file to add/update anything
//  Add projects, skills, certs, experience here.
// ============================================================

export type Category = "All" | "ML / AI" | "Web" | "Data";

export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  category: Exclude<Category, "All">;
  tags: string[];
  githubUrl?: string;
  liveUrl?: string;          // deploy / demo link — add when you have one
  imageUrl?: string;         // put image in /public/projects/filename.jpg
  featured: boolean;
  year: number;
  metrics?: string;
}

export interface SkillGroup {
  category: string;
  skills: string[];
}

export interface Experience {
  role: string;
  company: string;
  type: string;
  period: string;
  bullets: string[];
}

export interface Certification {
  name: string;
  issuer: string;
  year: string;
  url?: string;
}

// ─────────────────────────────────────────────────────────────
//  PROJECTS
// ─────────────────────────────────────────────────────────────
export const projects: Project[] = [
  {
    id: "bd-labour-law-rag",
    title: "Labour Law RAG with Hybrid Search",
    description: "Cited answers from the 144-page Bangladesh Labour Act: hybrid BM25 + dense retrieval, reranking, and citations checked in code.",
    longDescription:
      "Structure-aware parser and chunker for the Act (355 sections, 21 chapters, 5 schedules), hybrid retrieval with BM25 written from scratch plus bge-small embeddings in Qdrant, fused with Reciprocal Rank Fusion and reranked by a cross-encoder. Answers from Groq cite the exact section and page; invented citations are removed in code, and out-of-scope questions get an exact refusal. Evaluated on 46 labelled questions in CI: 0.96 answer correctness, 1.00 faithfulness, and chunking by legal structure raised retrieval MRR from 0.75 to 0.90.",
    category: "ML / AI",
    tags: ["RAG", "Hybrid Search", "Qdrant", "Python", "FastAPI", "LLM Evaluation"],
    githubUrl: "https://github.com/Ga-lib/bd-labour-law-rag",
    liveUrl: "https://bd-labour-law-rag.onrender.com",
    imageUrl: "",
    featured: true,
    year: 2026,
    metrics: "0.96 Correctness · 1.00 Faithfulness",
  },
  {
    id: "labour-compliance-auditor",
    title: "Multi-Agent HR Compliance Auditor",
    description: "Long-horizon agent that audits HR policies against the Labour Act with a planner, parallel sub-agents, guardrails and tracing.",
    longDescription:
      "Hand-written agent loop: a planner splits the policy into clauses and parallel sub-agents research each one, using the RAG system above as their search tool, under a shared token budget and rate limiter. Guardrails redact personal data and flag prompt injection; a sub-agent may only cite sections it actually retrieved. SQLite checkpoints let a crashed run resume, and every audit produces an OpenTelemetry trace. On 27 labelled clauses: 27/27 correct verdicts, 14/14 violations found with no false alarms, and zero personal data sent to the LLM.",
    category: "ML / AI",
    tags: ["LLM Agents", "Guardrails", "OpenTelemetry", "Python", "Pydantic", "SQLite"],
    githubUrl: "https://github.com/Ga-lib/labour-compliance-auditor",
    imageUrl: "",
    featured: true,
    year: 2026,
    metrics: "27/27 Verdicts · 0 False Alarms",
  },
  {
    id: "open-llm-serving",
    title: "Self-Hosted LLM Serving & Benchmarks",
    description: "Serving an open-weight LLM with vLLM and load-testing it for time to first token, inter-token latency, throughput and goodput.",
    longDescription:
      "Load-testing harness for any OpenAI-compatible server that timestamps every streamed token and reports p50/p99 latency, throughput and goodput, while sampling vLLM's Prometheus metrics. Benchmarked vLLM in CI: from 1 to 8 users throughput rose 2.9× but only 13% of requests met the latency target, revealing a capacity of about 4 users. Prefix caching on an agent-style prompt made time to first token 2.7× faster and cut p99 inter-token latency from 2.1 s to 0.16 s. On Kaggle's 2x T4 GPUs with Qwen3-4B, 4-bit AWQ made single-user decoding 2.2x faster and tensor parallelism across both GPUs gave 1.9x the peak throughput. Ships a Docker Compose stack with Prometheus and a Grafana dashboard generated from code.",
    category: "ML / AI",
    tags: ["vLLM", "LLM Serving", "Prometheus", "Grafana", "Docker", "Benchmarking"],
    githubUrl: "https://github.com/Ga-lib/open-llm-serving",
    imageUrl: "",
    featured: true,
    year: 2026,
    metrics: "Prefix cache: 2.7× faster TTFT",
  },
  {
    id: "hate-speech",
    title: "Bengali Hate Speech Detection",
    description: "Undergraduate thesis — XLM-RoBERTa fine-tuned on 30,000 Bengali samples for binary hate speech classification.",
    longDescription:
      "Fine-tuned XLM-RoBERTa (HuggingFace Trainer API) on a 30,000-sample Bengali corpus. Applied dynamic class-weight loss to handle label imbalance. Achieved 89.33% accuracy, 89.41% F1-score across a 3,000-sample test set. Model and tokeniser serialised for API deployment.",
    category: "ML / AI",
    tags: ["Python", "PyTorch", "XLM-RoBERTa", "HuggingFace", "NLP"],
    githubUrl: "https://github.com/Ga-lib/Hate-Speech-Detection/tree/main",
    imageUrl: "",
    featured: true,
    year: 2025,
    metrics: "89.33% Accuracy · 89.41% F1",
  },
  {
    id: "intrusion-detection",
    title: "Network Intrusion Detection System",
    description: "Multi-class ML classifier detecting 7 attack types across 1.52M labelled traffic samples at 99.28% accuracy.",
    longDescription:
      "Multi-output ML classifier on 1.52M network traffic samples detecting 7 attack categories. Random Forest: 99.28% accuracy. Decision Tree optimised via 5-fold CV grid search to 97.42%. Serialised to .pkl for microservice integration.",
    category: "ML / AI",
    tags: ["Python", "Random Forest", "XGBoost", "Cybersecurity", "MLOps"],
    githubUrl: "https://github.com/Ga-lib/web-attack-detection-ml/tree/main",
    imageUrl: "",
    featured: true,
    year: 2024,
    metrics: "99.28% Accuracy · 1.52M Samples",
  },
  {
    id: "respiratory-vit",
    title: "Respiratory Disease Detection via Audio",
    description: "Vision Transformer fine-tuned on Log-Mel Spectrograms for 5-class pulmonary disease classification.",
    longDescription:
      "Converted respiratory audio to Log-Mel Spectrograms and fine-tuned ViT-Base (google/vit-base-patch16-224) for 5-class pulmonary disease classification. 89.71% peak validation accuracy on 1,180+ clinical samples. Multi-class ROC/AUC evaluation implemented.",
    category: "ML / AI",
    tags: ["Python", "PyTorch", "HuggingFace", "ViT", "Healthcare AI", "Audio ML"],
    githubUrl: "https://github.com/Ga-lib/Asthma-Detection-System/tree/main",
    imageUrl: "",
    featured: true,
    year: 2024,
    metrics: "89.71% Val Accuracy",
  },
  {
    id: "earthquake-transformer",
    title: "Seismic Magnitude Forecasting",
    description: "Custom Transformer built from scratch in PyTorch for earthquake Richter magnitude prediction from seismic sequences.",
    longDescription:
      "Custom PyTorch Transformer — multi-head attention, positional encoding, geo-spatial embeddings — predicting earthquake Richter magnitude from 30-event seismic sequences. Trained on 27K steps. Validation MAE 0.3143 / RMSE 0.4122. Real-time inference CLI included.",
    category: "ML / AI",
    tags: ["Python", "PyTorch", "Transformer", "Time-Series", "Geoscience"],
    githubUrl: "https://github.com/Ga-lib/Earthquake-Forecasting-Transformer/tree/main",
    imageUrl: "",
    featured: false,
    year: 2024,
    metrics: "MAE 0.3143 · RMSE 0.4122",
  },
  {
    id: "accent-classification",
    title: "Bengali Accent Classification",
    description: "Deep learning audio classifier for 39 Bangladeshi district accents, deployed as a real-time Flutter Web app.",
    longDescription:
      "Self-curated 9,000-sample dataset across 39 Bangladeshi district accents. Achieved 85% accuracy. Deployed as a Flutter Web app with a C++ audio preprocessing pipeline for real-time browser inference.",
    category: "ML / AI",
    tags: ["Python", "Deep Learning", "Librosa", "Dart", "Flutter Web", "C++"],
    githubUrl: "https://github.com/Ga-lib/CSE499-Senior-Design-Project-",
    imageUrl: "",
    featured: false,
    year: 2024,
    metrics: "85% Accuracy · 39 Accent Classes",
  },
  {
    id: "food-classifier",
    title: "Bangladeshi Food Classification",
    description: "ConvNeXt-Tiny fine-tuned end-to-end for multi-class traditional dish recognition at 97.95% accuracy.",
    longDescription:
      "ConvNeXt-Tiny fully unfrozen for end-to-end fine-tuning with tf.data pipelines and inline augmentation. AdamW optimiser with MLOps callbacks: early stopping, ReduceLROnPlateau, model checkpointing. 97.95% test accuracy, 0.0913 test loss.",
    category: "ML / AI",
    tags: ["Python", "TensorFlow", "ConvNeXt", "Computer Vision", "Transfer Learning"],
    githubUrl: "https://github.com/Ga-lib/Deshi-Food-Classification-CNN",
    imageUrl: "",
    featured: false,
    year: 2024,
    metrics: "97.95% Test Accuracy",
  },
  {
    id: "stock-forecaster",
    title: "Tesla Stock Price Forecaster",
    description: "ARIMA vs LSTM benchmark on 2,410 trading days: the classical ARIMA baseline beat the LSTM (RMSE 7.14 vs 10.28).",
    longDescription:
      "Full time-series pipeline: ADF stationarity testing, first-order differencing, ACF/PACF profiling, MinMax scaling. Rolling one-step forecasts: ARIMA RMSE 7.14 / MAPE 2.16% vs LSTM RMSE 10.28 / MAPE 3.65%, so the statistical baseline won on this near-random-walk series. Model serialised with joblib and structured metric logging.",
    category: "Data",
    tags: ["Python", "LSTM", "ARIMA", "Time-Series", "Pandas", "Statsmodels"],
    githubUrl: "https://github.com/Ga-lib/tesla-stock-price-forecasting",
    imageUrl: "",
    featured: false,
    year: 2023,
    metrics: "ARIMA RMSE 7.14 · MAPE 2.16%",
  },
  {
    id: "seismic-tcn",
    title: "BD Seismic TCN Forecaster",
    description: "Temporal Convolutional Network for earthquake magnitude prediction with dilated causal convolutions.",
    longDescription:
      "TCN with dilated causal Conv1D layers and residual blocks using TensorFlow/Keras. Bypasses vanishing gradient issues in deep temporal models. Achieved RMSE 0.9412, MAE 0.8502. Full actual-vs-predicted visualisation output.",
    category: "Data",
    tags: ["Python", "TensorFlow", "TCN", "Time-Series", "Seismology"],
    githubUrl: "https://github.com/Ga-lib/earthquake-magnitude-tcn-prediction",
    imageUrl: "",
    featured: false,
    year: 2024,
    metrics: "RMSE 0.9412 · MAE 0.8502",
  },
  {
    id: "e-pharmacy",
    title: "E-Pharmacy Web Application",
    description: "Full-stack healthcare platform — pharmacy e-commerce + doctor scheduling with OAuth 2.0 and payment gateway.",
    longDescription:
      "Dual-service healthcare platform: pharmacy e-commerce with dynamic cart, inventory, timestamped records + doctor scheduling by specialty, gender, and live availability. Factory, Strategy & Singleton OOP patterns. Google OAuth 2.0, RBAC middleware, SSLCommerz payment. Full ER, Class, Use Case, Sequence diagrams.",
    category: "Web",
    tags: ["Python", "Flask", "MySQL", "Google OAuth 2.0", "SSLCommerz", "JavaScript"],
    githubUrl: "https://github.com/Ga-lib/E-Pharmacy-Web-Application-/tree/main",
    imageUrl: "",
    featured: true,
    year: 2023,
    metrics: "Full-Stack · OOP Design Patterns",
  },
  {
    id: "storage-bot",
    title: "Multi-Cloud Storage System",
    description: "Greedy-algorithm storage aggregator with Telegram Bot and CLI for unified Google Drive + Dropbox management.",
    longDescription:
      "Greedy-algorithm smart storage aggregator combining multiple Google Drive and Dropbox accounts. Auto-chunks large files across providers. Dual-interface: async Telegram Bot (python-telegram-bot) + CLI dashboard. OAuth 2.0 with token rotation and local DB session persistence.",
    category: "Web",
    tags: ["Python", "Google Drive API", "Dropbox API", "OAuth 2.0", "Telegram Bot", "Async"],
    githubUrl: "https://github.com/Ga-lib/Storage-System-Telegram-Bot",
    imageUrl: "",
    featured: false,
    year: 2023,
    metrics: "Multi-Cloud · Async Python",
  },
];

// ─────────────────────────────────────────────────────────────
//  SKILLS
// ─────────────────────────────────────────────────────────────
export const skillGroups: SkillGroup[] = [
  {
    category: "ML / AI",
    skills: ["PyTorch", "TensorFlow", "HuggingFace Transformers", "XGBoost", "Scikit-learn", "Deep Learning", "NLP", "Computer Vision", "Time-Series", "CNN", "LSTM", "Transformer", "ViT", "TCN"],
  },
  {
    category: "LLM Systems",
    skills: ["RAG", "Hybrid Search (BM25 + Dense)", "Reranking", "Qdrant", "LLM Agents", "Tool Calling", "Guardrails", "LLM Evaluation", "vLLM", "OpenTelemetry", "Prometheus", "Grafana", "Docker"],
  },
  {
    category: "Languages",
    skills: ["Python", "JavaScript", "TypeScript", "SQL", "Dart", "Java"],
  },
  {
    category: "Web & Mobile",
    skills: ["FastAPI", "Django", "Flask", "React.js", "Next.js", "Flutter", "Node.js", "Tailwind CSS", "REST API"],
  },
  {
    category: "Data & BI",
    skills: ["Pandas", "NumPy", "Tableau", "Power BI", "Excel", "RapidMiner", "Gephi", "Orange", "Jupyter"],
  },
  {
    category: "Cloud & Tools",
    skills: ["AWS", "Google Cloud", "Git", "GitHub", "OAuth 2.0", "Google Drive API", "Dropbox API"],
  },
  {
    category: "Practices",
    skills: ["Agile / Scrum", "OOP Design Patterns", "Software Testing", "Technical Documentation", "MLOps", "REST API Design"],
  },
];

// ─────────────────────────────────────────────────────────────
//  EXPERIENCE
// ─────────────────────────────────────────────────────────────
export const experiences: Experience[] = [
  {
    role: "Freelance ML Engineer & Software Developer",
    company: "Independent Contracts",
    type: "BD & International Clients · Fiverr / Upwork",
    period: "2023 – Present",
    bullets: [
      "Built ML models, data analysis pipelines, and predictive analytics reports (Tableau, Power BI, RapidMiner) for clients across Bangladesh and internationally.",
      "Developed full-stack web applications and Flutter mobile apps; handled requirements, implementation, and client handoff independently.",
      "Completed AWS and Google Cloud deployment assessments; produced technical documentation for cloud-based client projects.",
    ],
  },
];

// ─────────────────────────────────────────────────────────────
//  CERTIFICATIONS
// ─────────────────────────────────────────────────────────────
export const certifications: Certification[] = [
  {
    name: "Building Modern Python Applications on AWS",
    issuer: "Coursera / AWS",
    year: "2021",
    url: "https://www.coursera.org/account/accomplishments/verify/T29TE8HTXH9G",
  },
  {
    name: "Python for Data Science",
    issuer: "IBM / Coursera",
    year: "2020",
    url: "https://www.credly.com/badges/d818c6f1-23ed-4df7-81aa-76ef6d5e554d?source=linked_in_profile",
  },
  {
    name: "Introduction to Machine Learning",
    issuer: "Coursera",
    year: "2021",
    url: "https://www.coursera.org/account/accomplishments/verify/U2N8AUNJNPP5",
  },
  {
    name: "Introduction to Cybersecurity",
    issuer: "Cisco Networking Academy",
    year: "2021",
    url: "https://www.credly.com/badges/4c82ae44-6aee-4487-9e49-0786b0ed4ed6?source=linked_in_profile",
  },
];

// ─────────────────────────────────────────────────────────────
//  PERSONAL INFO
// ─────────────────────────────────────────────────────────────
export const personal = {
  name: "Wakib Jahan Galib",
  role: "Machine Learning Engineer",
  tagline: "Applied AI · Full-Stack Development · Data Science",
  bio: "Computer Science graduate from North South University (2026) specialising in NLP, deep learning, and full-stack engineering. Built 10+ end-to-end ML systems achieving up to 99.28% model accuracy, and delivered 10+ paid projects for clients across Bangladesh and internationally. Undergraduate thesis: fine-tuning XLM-RoBERTa for Bengali NLP (89.33% F1).",
  email: "xahangalib19@gmail.com",
  phone: "+880 1648 375548",
  location: "Dhaka, Bangladesh",
  github: "https://github.com/Ga-lib",
  linkedin: "https://www.linkedin.com/in/wakib-jahan-galib-2263721b0",
  photo: "/wakib.jpg",
  resumeUrl: "/WakibJahanGalib_CV.pdf",
  availability: "Open to full-time & freelance roles",
};
