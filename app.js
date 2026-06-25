// ── DYNAMIC JAVASCRIPT FOR DIVYANSH RATHORE'S PORTFOLIO ──

// ── 1. PORTFOLIO KNOWLEDGE BASE (Client-Side Simulated RAG) ──
const PORTFOLIO_KB = [
  {
    keywords: ["hello", "hi", "hey", "who are you", "who is", "divyansh", "rathore", "intro", "biography", "background"],
    answer: "I am Divyansh Rathore, an aspiring AI Engineer & AI Product Builder. I am currently a 2nd-year B.Tech student in Computer Science & Data Science at Newton School of Technology (Rishihood University). I love blending hard computer science and ML skills with the communication instincts of an educator to build human-centered AI products.",
    sources: ["about_me.txt", "cv_header.json"],
    tags: "Bio"
  },
  {
    keywords: ["campusgpt", "campus-gpt", "campus gpt", "assistant", "university", "flagship", "project", "major project"],
    answer: "CampusGPT is my flagship AI project! It is a deployed university assistant that resolves a major pain point: students trying to find info scattered across groups, docs, and seniors. I built a complete RAG pipeline with query rewriting, semantic search (Qdrant), document reranking (BGE Reranker), and metadata filtering to provide instant, context-aware answers to student queries. GitHub: https://github.com/111-DEBUG-111/campusGPT | Live Demo: https://campus-gpt-blue.vercel.app/",
    sources: ["projects/campus_gpt.md", "rag_pipeline.py"],
    tags: "Projects"
  },
  {
    keywords: ["skills", "technical skills", "languages", "coding", "technologies", "tech stack", "languages", "python", "javascript", "sql"],
    answer: "My technical stack is focused on building AI products. Core Languages: Python, JavaScript, and SQL. AI & ML: RAG (Retrieval-Augmented Generation), Embeddings, Vector Databases, NLP, LangGraph, LangChain, and Prompt Engineering. Backend: FastAPI, REST APIs, System Design. Databases: Qdrant, ChromaDB, PostgreSQL, MongoDB, MySQL.",
    sources: ["skills_matrix.json"],
    tags: "Skills"
  },
  {
    keywords: ["youtube", "content creation", "creator", "teaching", "videos", "channel", "physics", "chemistry", "math", "educator"],
    answer: "I founded an educational YouTube channel (reached 2,400+ subscribers organically, with top videos gaining 40K–50K views) where I publish tutorials on Physics, Chemistry, Math, and History for CBSE students. My motto is: 'Education should be for life, not for a mere living.' Teaching forces me to simplify complex topics, which is crucial when designing AI user experiences.",
    sources: ["youtube_analytics.csv", "pedagogy_manifesto.txt"],
    tags: "Education & Teaching"
  },
  {
    keywords: ["education", "gpa", "cgpa", "grades", "newton", "nst", "rishihood", "sri sathya sai", "school", "college", "university", "coursework"],
    answer: "I am studying CS & Data Science at Newton School of Technology (Rishihood University, 2024-2028). I secured a CGPA of 9.65/10 in Sem 1. Coursework includes: DSA, Probability & Stats, Linear Algebra, Database Systems, Software Engineering, System Design, and Intro to Gen AI. Previously, I studied at Sri Sathya Sai Higher Secondary School in Puttaparthi, AP, scoring 96.4% in 12th CBSE.",
    sources: ["academic_transcript.pdf", "syllabus_2025.md"],
    tags: "Education"
  },
  {
    keywords: ["leadership", "public policy", "club", "president", "rashtram", "bootcamp", "youth", "civic"],
    answer: "I serve as the President of the Public Policy Club at Rishihood University (2025-2026), leading youth-focused initiatives on civic awareness and governance. I was also a core volunteer at the Public Policy BootCamp (Rashtram School of Public Leadership), managing operations and sessions for over 100 delegates. I believe in 'transforming youth into thinkers, and thinkers into visionary changemakers.'",
    sources: ["leadership_log.md", "policy_club_charter.txt"],
    tags: "Leadership"
  },
  {
    keywords: ["strengths", "curiosity", "builder", "mindset", "communication", "soft skills"],
    answer: "My three core strengths are: 1. Curiosity (constantly exploring cloud innovations, multi-agent frameworks, and advanced RAG), 2. Builder Mindset (moving ideas quickly into working code), and 3. Communication (being able to break down complex technical topics for any audience, from policy students to YouTube learners).",
    sources: ["personal_evaluation.json"],
    tags: "Bio"
  },
  {
    keywords: ["clauseguard", "clause guard", "contract", "risk analyzer", "legal", "group project", "langgraph", "streamlit", "python"],
    answer: "ClauseGuard is an AI-powered legal contract risk analyzer that automatically identifies and explains dangerous clauses in commercial contracts. Developed as a group project, it evolved through two phases: Phase 1 uses classical ML (TF-IDF + Logistic Regression, ~96% accuracy) for fast offline classification; Phase 2 uses an agentic LLM pipeline (LangGraph + Groq + FAISS) to provide semantic reasoning, risk ratings (Critical/High/Medium/Low), per-clause severity badges, plain-English explanations, and negotiation advice. GitHub: https://github.com/111-DEBUG-111/clauseguard",
    sources: ["projects/clause_guard.md"],
    tags: "Projects"
  },
  {
    keywords: ["third lens", "thirdlens", "civic", "policy", "react", "vite", "node", "express", "prisma", "other projects"],
    answer: "The Third Lens is a full-stack civic-tech platform designed to combat misinformation and ideological bias in news consumption. Built with React 19, Vite, Tailwind CSS, Node.js, Express 5.1, and Prisma ORM (MySQL), it aggregates news articles, classifies source bias (left/right/neutral), and uses Gemini AI to present multiple political perspectives on the same story—allowing users to understand complex issues from all angles. GitHub: https://github.com/111-DEBUG-111/The-Third-Lens---Capstone",
    sources: ["projects/third_lens.md"],
    tags: "Projects"
  },
  {
    keywords: ["contact", "email", "phone", "linkedin", "github", "address", "location"],
    answer: "Let's connect! Email: rathore455divyansh@gmail.com | Phone: +91 7974031583 | LinkedIn: linkedin.com/in/divyansh-rathore-ba8b0a271 | GitHub: github.com/111-DEBUG-111. I am based in Delhi NCR, India.",
    sources: ["contact_card.json"],
    tags: "Contact"
  }
];

// ── 2. CHATBOT ENGINE LOGIC ──
const chatBody = document.getElementById("chatBody");
const chatInput = document.getElementById("chatInput");
const chatSendBtn = document.getElementById("chatSendBtn");

// Helper: Stream response like a real LLM + log RAG logs
function streamMessage(text, metadataText, elementToAppend) {
  const metaDiv = document.createElement("div");
  metaDiv.className = "chat-metadata";
  metaDiv.style.opacity = "0.7";
  
  let i = 0;
  // Typewriter streaming effect
  function typeWriter() {
    if (i < text.length) {
      elementToAppend.innerHTML += text.charAt(i);
      i++;
      chatBody.scrollTop = chatBody.scrollHeight;
      setTimeout(typeWriter, 12);
    } else {
      // Append metadata log when content finishes
      metaDiv.innerHTML = metadataText;
      elementToAppend.appendChild(metaDiv);
      chatBody.scrollTop = chatBody.scrollHeight;
    }
  }
  typeWriter();
}

// Generate the response with simulated RAG latency logs
function handleUserQuery(queryText) {
  if (!queryText.trim()) return;

  // Append user message
  const userDiv = document.createElement("div");
  userDiv.className = "chat-message user";
  userDiv.innerText = queryText;
  chatBody.appendChild(userDiv);
  chatBody.scrollTop = chatBody.scrollHeight;

  // Clear input
  chatInput.value = "";

  // Append thinking indicator
  const assistantDiv = document.createElement("div");
  assistantDiv.className = "chat-message assistant";
  
  const loadingIndicator = document.createElement("div");
  loadingIndicator.className = "typing-indicator";
  loadingIndicator.innerHTML = '<span class="typing-dot"></span><span class="typing-dot"></span><span class="typing-dot"></span>';
  
  assistantDiv.appendChild(loadingIndicator);
  chatBody.appendChild(assistantDiv);
  chatBody.scrollTop = chatBody.scrollHeight;

  // Processing phases simulating a full RAG retrieval
  const queryLower = queryText.toLowerCase();
  let bestMatch = null;
  let maxMatches = 0;

  PORTFOLIO_KB.forEach(entry => {
    let matches = 0;
    entry.keywords.forEach(keyword => {
      if (keyword.includes(' ')) {
        if (queryLower.includes(keyword)) {
          matches += 2;
        }
      } else {
        const regex = new RegExp('\\b' + keyword + '\\b', 'i');
        if (regex.test(queryLower)) {
          matches++;
        }
      }
    });
    if (matches > maxMatches) {
      maxMatches = matches;
      bestMatch = entry;
    }
  });

  const latency = Math.floor(Math.random() * 200) + 150; // 150-350ms
  
  setTimeout(() => {
    // Clear indicator
    assistantDiv.innerHTML = "";
    
    let answerText = "";
    let metadataLog = "";

    if (bestMatch && maxMatches > 0) {
      const similarity = (0.85 + (maxMatches / 10) * 0.1).toFixed(2);
      answerText = bestMatch.answer;
      metadataLog = `[RAG Retrieval Engine]<br>» Query matched topic: ${bestMatch.tags}<br>» Sources: [${bestMatch.sources.join(", ")}]<br>» Semantic Score: ${similarity} | Latency: ${latency}ms`;
    } else {
      answerText = "Interesting question! My local vector search database didn't find a direct high-confidence match for that query. However, I specialize in building RAG pipelines, LLM fine-tuning, FastAPI, and data engineering. Try asking about 'CampusGPT', 'my technical skills', or 'my YouTube channel'!";
      metadataLog = `[RAG Retrieval Engine]<br>» Result: FALLBACK_RESPONSE (threshold < 0.70)<br>» Latency: ${latency}ms`;
    }

    streamMessage(answerText, metadataLog, assistantDiv);
  }, 1000);
}

// Attach listeners for chat input
if (chatSendBtn && chatInput) {
  chatSendBtn.addEventListener("click", () => {
    handleUserQuery(chatInput.value);
  });
  
  chatInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      handleUserQuery(chatInput.value);
    }
  });
}

// Attach listeners for suggestions chips
document.querySelectorAll(".chat-suggestion-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    handleUserQuery(btn.innerText);
  });
});


// ── 3. CAMPUSGPT TERMINAL SIMULATOR ──
const terminalBody = document.getElementById("terminalBody");
const runSimBtn = document.getElementById("runSimBtn");

const terminalLogs = [
  { text: "$ python main.py --query 'How does CampusGPT resolve student issues?'", class: "cmd", delay: 400 },
  { text: "[INFO] 🚀 Initializing CampusGPT RAG Retrieval Pipeline...", class: "info", delay: 600 },
  { text: "[INFO] 🧠 Re-writing input query for hybrid semantic search vectoring...", class: "info", delay: 800 },
  { text: "[INFO] 📡 Embedding query using text-embedding-3-small (Dimensions: 1536)", class: "info", delay: 700 },
  { text: "[INFO] 🔍 Query vector sent to local Qdrant Vector DB (Namespace: 'nst-docs')", class: "info", delay: 900 },
  { text: "[SUCCESS] Found 4 relevant text chunks inside vector index.", class: "success", delay: 500 },
  { text: "[INFO] ⚖️ Reranking retrieved chunks using BGE-Reranker-Large...", class: "info", delay: 800 },
  { text: "[SUCCESS] Context constructed: Retained top 2 chunks (Combined tokens: 724)", class: "success", delay: 600 },
  { text: "[INFO] ✍️ Sending context + prompt template to LLM (Gemini 3.5 Flash)...", class: "info", delay: 900 },
  { text: "[LLM GENERATED RESPONSE]:", class: "success", delay: 300 },
  { text: "CampusGPT acts as a central repository for NST students. Instead of searching across nested Google Drives, messaging groups, or requesting senior help, it leverages vector embeddings in Qdrant to retrieve official document fragments and FAQ items, generating instant, verified answers regarding campus schedules, guidelines, and curriculum questions.", class: "output", delay: 2000 }
];

let isRunningTerminal = false;

function runTerminalSimulation() {
  if (isRunningTerminal || !terminalBody) return;
  isRunningTerminal = true;
  terminalBody.innerHTML = "";
  
  if (runSimBtn) {
    runSimBtn.innerText = "Running Pipeline...";
    runSimBtn.style.opacity = "0.5";
  }

  let index = 0;

  function printNextLine() {
    if (index < terminalLogs.length) {
      const log = terminalLogs[index];
      const lineDiv = document.createElement("div");
      lineDiv.className = `terminal-line ${log.class}`;
      
      if (log.class === "output") {
        // Stream the final response
        let charIndex = 0;
        function streamOutput() {
          if (charIndex < log.text.length) {
            lineDiv.innerHTML = log.text.substring(0, charIndex + 1) + '<span class="terminal-cursor"></span>';
            charIndex += 2; // Stream slightly faster (2 chars at a time)
            terminalBody.scrollTop = terminalBody.scrollHeight;
            setTimeout(streamOutput, 8);
          } else {
            // Remove cursor at end
            lineDiv.innerHTML = log.text;
            index++;
            setTimeout(printNextLine, 500);
          }
        }
        terminalBody.appendChild(lineDiv);
        streamOutput();
      } else {
        // Instant log line print
        lineDiv.innerText = log.text;
        terminalBody.appendChild(lineDiv);
        terminalBody.scrollTop = terminalBody.scrollHeight;
        index++;
        setTimeout(printNextLine, log.delay);
      }
    } else {
      isRunningTerminal = false;
      if (runSimBtn) {
        runSimBtn.innerText = "Rerun Simulation";
        runSimBtn.style.opacity = "1";
      }
    }
  }

  printNextLine();
}

if (runSimBtn) {
  runSimBtn.addEventListener("click", runTerminalSimulation);
}


// ── 4. INTERACTIVE SKILL MATRIX MATRIX DETAILS DRAWER ──
const skillDetails = {
  // AI & ML
  "RAG": {
    title: "Retrieval-Augmented Generation",
    desc: "Implemented semantic vector storage, query expansion pipelines, and real-time document search integrations to link custom text databases to LLMs without fine-tuning.",
    usecase: "Flagship project CampusGPT utilizes dynamic document RAG to answer university curriculum queries."
  },
  "Embeddings": {
    title: "Vector Embeddings",
    desc: "Utilized OpenAI and Hugging Face embedding models to map unstructured text documents into high-dimensional semantic vector spaces.",
    usecase: "Mapped university guidebooks into 1536-dimensional dense vectors to support cosine similarity lookups."
  },
  "Vector Search": {
    title: "Vector DB Retrieval",
    desc: "Structured metadata search indexing and index filtering configurations using modern vector DB systems.",
    usecase: "Configured collections, payloads, and filtered spatial indexes in Qdrant and ChromaDB."
  },
  "NLP": {
    title: "Natural Language Processing",
    desc: "Experience with text pre-processing, tokenize engines, named entity recognition, and prompt token optimizations.",
    usecase: "Structured custom parsing tools to split academic text files into clean semantic chunks."
  },
  "LangGraph": {
    title: "LangGraph (Multi-Agent Systems)",
    desc: "Engineered stateful multi-agent workflows, cycles, and logic-gate routing loops for complex conversational interfaces.",
    usecase: "Modeled active correction checks in search agents to evaluate retrieved context relevance."
  },
  "LangChain": {
    title: "LangChain Orchestration",
    desc: "Proficient in chain-of-thought routing, loading agents, memory buffers, and parser integrations.",
    usecase: "Constructed pipeline chains linking vector retrievers, output parsers, and custom chat templates."
  },
  "Prompt Engineering": {
    title: "System Prompts & Few-Shot Learning",
    desc: "Designed strict instructions, few-shot response templates, and guardrails to force structured outputs (e.g. JSON) and prevent jailbreaks.",
    usecase: "Wrote strict system instructions for university bots to avoid answering off-topic queries."
  },
  
  // Backend & Dev
  "Python": {
    title: "Python Development",
    desc: "Primary language for data science, scripting, system utilities, and machine learning architectures.",
    usecase: "Developed FastAPI backend servers, data parsers, and automation scripts."
  },
  "FastAPI": {
    title: "FastAPI REST Framework",
    desc: "Created highly performant asynchronous APIs, structured endpoint schemas, and automated documentation interfaces.",
    usecase: "Built the backend api serving CampusGPT, implementing session token authorization headers."
  },
  "REST APIs": {
    title: "API Design & Systems Integration",
    desc: "Designed standard JSON endpoints, error handlers, and cors-preflight response setups.",
    usecase: "Wrote integrations connecting client frontends to vector database query services."
  },
  "System Design": {
    title: "System Architecture & Scalability",
    desc: "Familiar with microservices, rate-limiting layers, and connection pooling protocols to optimize database calls.",
    usecase: "Analyzed database connection pooling limits when deploying FastAPI to hosting clusters."
  },
  
  // Databases
  "MySQL": {
    title: "Relational Database Management",
    desc: "Designed schemas, foreign keys, complex index joins, and optimized sql transaction queries.",
    usecase: "Created transactional tables for student login sessions and conversation records."
  },
  "PostgreSQL": {
    title: "PostgreSQL Database",
    desc: "Configured PostgreSQL instances, migration scripts, and structured database engine adapters (SQLAlchemy).",
    usecase: "Deployed server data storage on Neon Serverless Postgres pools."
  },
  "MongoDB": {
    title: "NoSQL Data Structures",
    desc: "Built flexible JSON-document databases to store dynamic conversation histories and chat sessions.",
    usecase: "Structured logs collections to track feedback flags and user feedback messages."
  },
  "Qdrant": {
    title: "Qdrant Vector Database",
    desc: "Primary production-level vector search engine. Configured payloads, collections, and custom distance metrics.",
    usecase: "Configured Qdrant Cloud clusters to achieve sub-50ms vector query lookups."
  },
  "ChromaDB": {
    title: "Chroma Vector Storage",
    desc: "Lightweight local vector database utilized during prototype phases and offline script testings.",
    usecase: "Developed quick offline prototypes to search text documents before migrating to Qdrant."
  },
  
  // Strengths / Educators
  "Educational Storytelling": {
    title: "Simplifying Tech Concepts",
    desc: "Leveraged storytelling and analogies to make difficult concepts digestible, honed through self-founded teaching content creation.",
    usecase: "Grew YouTube channel to 2,400+ subscribers organically explaining physics and math formulas."
  },
  "Communication": {
    title: "Technical & Civic Communication",
    desc: "Strong public speaking and moderation capabilities. Capable of explaining complex policy or technical topics to diverse crowds.",
    usecase: "Organized public debates and governance dialogues as President of the Public Policy Club."
  },
  "Builder Mindset": {
    title: "Rapid Prototyping",
    desc: "Turning design specs and prompt constraints into live working products in short iterations.",
    usecase: "Confronted scattered school information and shipped the first prototype of CampusGPT in weeks."
  }
};

const skillPills = document.querySelectorAll(".skill-item");
const infoPlaceholder = document.getElementById("infoPlaceholder");
const infoDetails = document.getElementById("infoDetails");
const infoTitle = document.getElementById("infoTitle");
const infoDesc = document.getElementById("infoDesc");
const infoUsecase = document.getElementById("infoUsecaseText");
const infoUsecaseWrapper = document.getElementById("infoUsecase");

function displaySkillInfo(skillName, element) {
  const data = skillDetails[skillName];
  if (!data || !infoDetails || !infoPlaceholder) return;
  
  // Toggle active styling on pills
  skillPills.forEach(pill => pill.classList.remove("active"));
  element.classList.add("active");
  
  // Update info panel
  infoPlaceholder.style.display = "none";
  infoDetails.style.display = "flex";
  
  infoTitle.innerText = data.title;
  infoDesc.innerText = data.desc;
  infoUsecase.innerText = data.usecase;
  
  // Style check for coloring accents
  if (element.classList.contains("violet")) {
    infoUsecaseWrapper.className = "info-usecase violet";
    infoUsecaseWrapper.querySelector(".info-usecase-title").className = "info-usecase-title violet";
  } else {
    infoUsecaseWrapper.className = "info-usecase";
    infoUsecaseWrapper.querySelector(".info-usecase-title").className = "info-usecase-title";
  }
}

skillPills.forEach(pill => {
  pill.addEventListener("click", () => {
    const name = pill.getAttribute("data-skill");
    displaySkillInfo(name, pill);
  });
  
  pill.addEventListener("mouseenter", () => {
    const name = pill.getAttribute("data-skill");
    displaySkillInfo(name, pill);
  });
});

// Auto-trigger first terminal log simulation on load
window.addEventListener("DOMContentLoaded", () => {
  setTimeout(runTerminalSimulation, 1500);
});
