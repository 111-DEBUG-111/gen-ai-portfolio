// ── "THE AI KNOWLEDGE VAULT" PORTFOLIO SYSTEM ENGINE ──

// ── 1. MONOSPACE BOOT LOADER ANIMATION ──
const bootLogs = [
  { text: "INITIALIZING KNOWLEDGE_VAULT PROTOCOL [V2.8.0]...", class: "info" },
  { text: "[SYS] Allocating local thread memory spaces...", class: "info" },
  { text: "[NEURAL NET] Tuning synaptic connection weights...", class: "info" },
  { text: "[NEURAL NET] Resolving layers: Input (YOU) -> Hidden (Pillars) -> Output (Artifacts)...", class: "info" },
  { text: "[SYS] Connecting vector database index namespace: 'nst-rishihood'...", class: "info" },
  { text: "[SUCCESS] Synced Qdrant cloud cluster. Namespace index status: ACTIVE.", class: "success" },
  { text: "[SYS] Initializing local semantic knowledge vectors...", class: "info" },
  { text: "[SUCCESS] Parsed 11 contextual knowledge graph nodes.", class: "success" },
  { text: "[SYS] Mapping educator experiences to AI product architect files...", class: "info" },
  { text: "[NEURAL NET] Core narrative loop loaded: Educator -> Systems Thinker -> AI Builder.", class: "success" },
  { text: "[SYS] Decrypting profile: DIVYANSH RATHORE...", class: "info" },
  { text: "[SUCCESS] Profile matched. Access permissions: GRANTED.", class: "success" },
  { text: "LAUNCHING DASHBOARD EXPLORER CORE...", class: "info" }
];

const bootOverlay = document.getElementById("bootOverlay");
const bootLogsContainer = document.getElementById("bootLogs");
const bootSkipBtn = document.getElementById("bootSkipBtn");
const monitorHeaderDot = document.querySelector(".monitor-dot.green");

let bootTimer = null;

function runBootSequence() {
  if (!bootLogsContainer) return;
  
  let lineIndex = 0;
  
  function printLogLine() {
    if (lineIndex < bootLogs.length) {
      const log = bootLogs[lineIndex];
      const logLine = document.createElement("div");
      logLine.className = `boot-line ${log.class}`;
      logLine.innerText = `» ${log.text}`;
      bootLogsContainer.appendChild(logLine);
      bootLogsContainer.scrollTop = bootLogsContainer.scrollHeight;
      lineIndex++;
      
      // Delay speed
      const delay = log.class === "success" ? 180 : 100;
      bootTimer = setTimeout(printLogLine, delay);
    } else {
      setTimeout(exitBootSequence, 600);
    }
  }
  
  printLogLine();
}

function exitBootSequence() {
  if (bootTimer) clearTimeout(bootTimer);
  if (bootOverlay) {
    bootOverlay.style.opacity = "0";
    bootOverlay.style.visibility = "hidden";
  }
  // Make green indicator pulse
  if (monitorHeaderDot) {
    monitorHeaderDot.classList.add("pulse");
  }
}

if (bootSkipBtn) bootSkipBtn.addEventListener("click", exitBootSequence);

// Run boot sequence on load
window.addEventListener("load", () => {
  runBootSequence();
});


// ── 2. INTERACTIVE FORCE-DIRECTED NEURAL GRAPH (CANVAS) ──
const canvas = document.getElementById("graphCanvas");
const ctx = canvas ? canvas.getContext("2d") : null;

// Graph Nodes & Links Setup
let nodes = [];
let links = [];
let hoveredNode = null;
let selectedNode = null;
let draggedNode = null;
let isPhysicsFrozen = false;

// Physics parameters
let repulsionStrength = 3500;
let springStiffness = 0.05;
let springLength = 200;
let gravityStrength = 0.008;
let damping = 0.88;

// Dragging track state
let mouseX = 0;
let mouseY = 0;
let isDragging = false;
let clickThreshold = 5; // Pixels distance to distinguish click vs drag
let dragStartX = 0;
let dragStartY = 0;

class GraphNode {
  constructor(id, label, category, radius, detailsId) {
    this.id = id;
    this.label = label;
    this.category = category; // 'you', 'ai', 'design', 'edu'
    this.radius = radius;
    this.detailsId = detailsId; // Maps to content templates
    
    // Position
    this.x = 0;
    this.y = 0;
    this.vx = 0;
    this.vy = 0;
    this.isLocked = false;
  }
}

class GraphLink {
  constructor(source, target) {
    this.source = source;
    this.target = target;
    // Synaptic impulses flow progress array
    this.pulses = [Math.random(), Math.random() * 0.5 + 0.5];
  }
}

function initGraph() {
  if (!canvas) return;
  
  // Set dimensions
  resizeCanvas();
  
  // Define Nodes
  const youNode = new GraphNode("you", "DIVYANSH", "you", 32, "profile-view");
  
  // Pillars (Tier 1)
  const aiPillar = new GraphNode("ai", "AI & ML", "ai", 22, "pillar-ai");
  const productPillar = new GraphNode("product", "Product Builder", "design", 22, "pillar-product");
  const eduPillar = new GraphNode("edu", "Educator Voice", "edu", 22, "pillar-edu");
  const policyPillar = new GraphNode("policy", "Systems Thinker", "edu", 22, "pillar-policy");
  
  // Artifacts & Experiences (Tier 2)
  const campusgpt = new GraphNode("campusgpt", "CampusGPT", "ai", 16, "project-campusgpt");
  const clauseguard = new GraphNode("clauseguard", "ClauseGuard", "ai", 16, "project-clauseguard");
  const skills = new GraphNode("skills", "Skill Matrix", "ai", 16, "skills-matrix");
  
  const thirdlens = new GraphNode("thirdlens", "The Third Lens", "design", 16, "project-thirdlens");
  const strengths = new GraphNode("strengths", "Core Strengths", "design", 16, "profile-strengths");
  
  const youtube = new GraphNode("youtube", "YouTube Channel", "edu", 16, "timeline-youtube");
  const newton = new GraphNode("newton", "B.Tech NST", "edu", 16, "timeline-newton");
  
  const policyclub = new GraphNode("policyclub", "Policy Club", "edu", 16, "timeline-policyclub");
  const rashtram = new GraphNode("rashtram", "Rashtram", "edu", 16, "timeline-rashtram");
  const future = new GraphNode("future", "Future Nodes", "you", 16, "project-future");

  nodes = [
    youNode, aiPillar, productPillar, eduPillar, policyPillar,
    campusgpt, clauseguard, skills,
    thirdlens, strengths,
    youtube, newton,
    policyclub, rashtram, future
  ];

  // Distribute nodes randomly in canvas space
  nodes.forEach(node => {
    node.x = canvas.width / 2 + (Math.random() - 0.5) * 200;
    node.y = canvas.height / 2 + (Math.random() - 0.5) * 200;
  });
  
  // Pin core nodes near center initially
  youNode.x = canvas.width / 2;
  youNode.y = canvas.height / 2;

  // Define Links (Neural Synapses)
  links = [
    // Center to Pillars
    new GraphLink(youNode, aiPillar),
    new GraphLink(youNode, productPillar),
    new GraphLink(youNode, eduPillar),
    new GraphLink(youNode, policyPillar),
    new GraphLink(youNode, future),
    
    // AI connections
    new GraphLink(aiPillar, campusgpt),
    new GraphLink(aiPillar, clauseguard),
    new GraphLink(aiPillar, skills),
    
    // Product connections
    new GraphLink(productPillar, thirdlens),
    new GraphLink(productPillar, strengths),
    
    // Education connections
    new GraphLink(eduPillar, youtube),
    new GraphLink(eduPillar, newton),
    
    // Policy connections
    new GraphLink(policyPillar, policyclub),
    new GraphLink(policyPillar, rashtram)
  ];
  
  selectedNode = youNode;
}

function resizeCanvas() {
  if (!canvas) return;
  const parent = canvas.parentElement;
  canvas.width = parent.clientWidth;
  canvas.height = parent.clientHeight;
  
  // Dynamically scale physics parameters on mobile screens to prevent clutter/overflow
  if (canvas.width < 768) {
    springLength = 100;
    repulsionStrength = 1300;
    gravityStrength = 0.015;
  } else {
    springLength = 200;
    repulsionStrength = 3500;
    gravityStrength = 0.008;
  }
}

window.addEventListener("resize", () => {
  resizeCanvas();
});

// Physics Math Loops
function updatePhysics() {
  if (isPhysicsFrozen) return;
  
  const cx = canvas.width / 2;
  const cy = canvas.height / 2;

  // 1. Repulsion between all node pairs (Coulomb's Law)
  for (let i = 0; i < nodes.length; i++) {
    const nodeA = nodes[i];
    for (let j = i + 1; j < nodes.length; j++) {
      const nodeB = nodes[j];
      const dx = nodeB.x - nodeA.x;
      const dy = nodeB.y - nodeA.y;
      const distSq = dx * dx + dy * dy || 1;
      const dist = Math.sqrt(distSq);
      
      // Node overlapping guard
      const minDist = nodeA.radius + nodeB.radius + 30;
      let force = repulsionStrength / distSq;
      if (dist < minDist) {
        force += (minDist - dist) * 0.15; // spring push
      }
      
      const fx = (dx / dist) * force;
      const fy = (dy / dist) * force;
      
      if (!nodeA.isLocked) {
        nodeA.vx -= fx;
        nodeA.vy -= fy;
      }
      if (!nodeB.isLocked) {
        nodeB.vx += fx;
        nodeB.vy += fy;
      }
    }
  }

  // 2. Attraction force along connections (Hooke's Law)
  links.forEach(link => {
    const nodeA = link.source;
    const nodeB = link.target;
    const dx = nodeB.x - nodeA.x;
    const dy = nodeB.y - nodeA.y;
    const dist = Math.sqrt(dx * dx + dy * dy) || 1;
    
    const delta = dist - springLength;
    const force = delta * springStiffness;
    
    const fx = (dx / dist) * force;
    const fy = (dy / dist) * force;
    
    if (!nodeA.isLocked) {
      nodeA.vx += fx;
      nodeA.vy += fy;
    }
    if (!nodeB.isLocked) {
      nodeB.vx -= fx;
      nodeB.vy -= fy;
    }
  });

  // 3. Center Gravity & Damping Boundary constraints
  nodes.forEach(node => {
    if (node.isLocked) return;
    
    // Gravity pulling to center
    const dx = cx - node.x;
    const dy = cy - node.y;
    node.vx += dx * gravityStrength;
    node.vy += dy * gravityStrength;
    
    // Apply speed damping
    node.x += node.vx;
    node.y += node.vy;
    node.vx *= damping;
    node.vy *= damping;
    
    // Screen boundary collisions
    if (node.x < node.radius) {
      node.x = node.radius;
      node.vx *= -0.5;
    } else if (node.x > canvas.width - node.radius) {
      node.x = canvas.width - node.radius;
      node.vx *= -0.5;
    }
    
    if (node.y < node.radius) {
      node.y = node.radius;
      node.vy *= -0.5;
    } else if (node.y > canvas.height - node.radius) {
      node.y = canvas.height - node.radius;
      node.vy *= -0.5;
    }
  });
}

// Color mapper helper
function getCategoryColor(cat, opacity = 1) {
  switch (cat) {
    case "you":
      return `rgba(243, 244, 246, ${opacity})`; // White
    case "ai":
      return `rgba(0, 229, 255, ${opacity})`;  // Cyan
    case "design":
      return `rgba(168, 85, 247, ${opacity})`; // Violet
    case "edu":
      return `rgba(245, 158, 11, ${opacity})`;  // Gold
    default:
      return `rgba(156, 163, 175, ${opacity})`;
  }
}

// Drawing graph loop
function drawGraph() {
  if (!ctx || !canvas) return;
  
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  
  // 1. Draw Synaptic connection fibers
  links.forEach(link => {
    const isRelatedHover = (hoveredNode === link.source || hoveredNode === link.target);
    const isRelatedSelected = (selectedNode === link.source || selectedNode === link.target);
    
    ctx.beginPath();
    ctx.moveTo(link.source.x, link.source.y);
    ctx.lineTo(link.target.x, link.target.y);
    
    if (isRelatedHover) {
      ctx.strokeStyle = getCategoryColor(link.target.category, 0.45);
      ctx.lineWidth = 2.5;
    } else if (isRelatedSelected) {
      ctx.strokeStyle = getCategoryColor(link.target.category, 0.3);
      ctx.lineWidth = 1.8;
    } else {
      ctx.strokeStyle = "rgba(255, 255, 255, 0.055)";
      ctx.lineWidth = 1.0;
    }
    ctx.stroke();

    // 2. Draw Synaptic Impulses (Particles flow along line)
    link.pulses.forEach((progress, idx) => {
      // Speed
      link.pulses[idx] += 0.0035 + (idx * 0.001);
      if (link.pulses[idx] > 1) {
        link.pulses[idx] = 0;
      }
      
      const px = link.source.x + (link.target.x - link.source.x) * link.pulses[idx];
      const py = link.source.y + (link.target.y - link.source.y) * link.pulses[idx];
      
      ctx.beginPath();
      ctx.arc(px, py, 2.0, 0, Math.PI * 2);
      ctx.fillStyle = getCategoryColor(link.target.category, isRelatedHover ? 0.95 : 0.6);
      ctx.shadowBlur = 4;
      ctx.shadowColor = getCategoryColor(link.target.category, 1);
      ctx.fill();
      ctx.shadowBlur = 0; // Reset shadow
    });
  });

  // 3. Draw Neuron Nodes
  nodes.forEach(node => {
    const isHovered = (hoveredNode === node);
    const isSelected = (selectedNode === node);
    const baseColor = getCategoryColor(node.category, 1);
    
    ctx.save();
    
    // Draw glowing shadow halo if selected/hovered
    if (isHovered || isSelected) {
      ctx.shadowColor = baseColor;
      ctx.shadowBlur = isHovered ? 20 : 12;
    }
    
    // Node Outer Soma ring
    ctx.beginPath();
    ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
    ctx.strokeStyle = isSelected ? baseColor : getCategoryColor(node.category, 0.35);
    ctx.lineWidth = isSelected ? 3.0 : 1.5;
    ctx.stroke();
    ctx.shadowBlur = 0; // Reset
    
    // Node Inner cytoplasm fill
    ctx.beginPath();
    ctx.arc(node.x, node.y, node.radius - 3, 0, Math.PI * 2);
    ctx.fillStyle = isHovered 
      ? getCategoryColor(node.category, 0.2) 
      : "rgba(7, 9, 14, 0.85)";
    ctx.fill();
    
    // Node Nucleus core dot
    ctx.beginPath();
    ctx.arc(node.x, node.y, node.radius > 20 ? 5.5 : 4.0, 0, Math.PI * 2);
    ctx.fillStyle = baseColor;
    ctx.fill();
    
    ctx.restore();

    // Node Typography labels
    ctx.font = node.radius > 20 ? "bold 12px 'JetBrains Mono', monospace" : "11px 'JetBrains Mono', monospace";
    ctx.fillStyle = isSelected ? "#fff" : "rgba(243, 244, 246, 0.75)";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    
    // Render label offset under all nodes
    ctx.fillText(node.label, node.x, node.y + node.radius + 15);
  });
}

// Interaction Engine Loops
function tick() {
  updatePhysics();
  drawGraph();
  requestAnimationFrame(tick);
}

// Mouse events bindings
if (canvas) {
  canvas.addEventListener("mousemove", (e) => {
    const rect = canvas.getBoundingClientRect();
    mouseX = e.clientX - rect.left;
    mouseY = e.clientY - rect.top;
    
    if (isDragging && draggedNode) {
      draggedNode.x = mouseX;
      draggedNode.y = mouseY;
      return;
    }
    
    // Check hover
    let foundHover = null;
    for (let i = 0; i < nodes.length; i++) {
      const node = nodes[i];
      const dx = mouseX - node.x;
      const dy = mouseY - node.y;
      if (dx * dx + dy * dy < (node.radius + 10) * (node.radius + 10)) {
        foundHover = node;
        break;
      }
    }
    
    if (hoveredNode !== foundHover) {
      hoveredNode = foundHover;
      canvas.style.cursor = hoveredNode ? "pointer" : "grab";
    }
  });
  
  canvas.addEventListener("mousedown", (e) => {
    const rect = canvas.getBoundingClientRect();
    mouseX = e.clientX - rect.left;
    mouseY = e.clientY - rect.top;
    
    if (hoveredNode) {
      isDragging = true;
      draggedNode = hoveredNode;
      draggedNode.isLocked = true;
      draggedNode.vx = 0;
      draggedNode.vy = 0;
      
      dragStartX = mouseX;
      dragStartY = mouseY;
    }
  });
  
  window.addEventListener("mouseup", (e) => {
    if (isDragging && draggedNode) {
      draggedNode.isLocked = false;
      
      // Calculate travel displacement
      const dx = mouseX - dragStartX;
      const dy = mouseY - dragStartY;
      const dist = Math.sqrt(dx * dx + dy * dy);
      
      // If minimal displacement, treat as click trigger
      if (dist < clickThreshold) {
        selectNode(draggedNode);
      }
      
      draggedNode = null;
      isDragging = false;
    }
  });

  // Touch events support for mobile devices
  canvas.addEventListener("touchstart", (e) => {
    if (e.touches.length === 0) return;
    const touch = e.touches[0];
    const rect = canvas.getBoundingClientRect();
    mouseX = touch.clientX - rect.left;
    mouseY = touch.clientY - rect.top;
    
    // Find if a node is touched
    let foundNode = null;
    for (let i = 0; i < nodes.length; i++) {
      const node = nodes[i];
      const dx = mouseX - node.x;
      const dy = mouseY - node.y;
      if (dx * dx + dy * dy < (node.radius + 15) * (node.radius + 15)) { // Extra padding for touch accuracy
        foundNode = node;
        break;
      }
    }
    
    if (foundNode) {
      isDragging = true;
      draggedNode = foundNode;
      draggedNode.isLocked = true;
      draggedNode.vx = 0;
      draggedNode.vy = 0;
      
      dragStartX = mouseX;
      dragStartY = mouseY;
      
      // Prevent default behavior (e.g., page scrolling) only when dragging a node
      e.preventDefault();
    }
  }, { passive: false });
  
  canvas.addEventListener("touchmove", (e) => {
    if (!isDragging || !draggedNode || e.touches.length === 0) return;
    const touch = e.touches[0];
    const rect = canvas.getBoundingClientRect();
    mouseX = touch.clientX - rect.left;
    mouseY = touch.clientY - rect.top;
    
    draggedNode.x = mouseX;
    draggedNode.y = mouseY;
    
    e.preventDefault(); // Prevent scrolling while dragging
  }, { passive: false });
  
  canvas.addEventListener("touchend", (e) => {
    if (isDragging && draggedNode) {
      draggedNode.isLocked = false;
      
      // Calculate travel displacement
      const dx = mouseX - dragStartX;
      const dy = mouseY - dragStartY;
      const dist = Math.sqrt(dx * dx + dy * dy);
      
      // If minimal displacement, treat as tap selection
      if (dist < clickThreshold) {
        selectNode(draggedNode);
      }
      
      draggedNode = null;
      isDragging = false;
    }
  }, { passive: true });
}

// Graph Controls Bindings
const btnResetGraph = document.getElementById("btnResetGraph");
const btnFreezeGraph = document.getElementById("btnFreezeGraph");

if (btnResetGraph) {
  btnResetGraph.addEventListener("click", () => {
    nodes.forEach(node => {
      node.x = canvas.width / 2 + (Math.random() - 0.5) * 150;
      node.y = canvas.height / 2 + (Math.random() - 0.5) * 150;
      node.vx = 0;
      node.vy = 0;
    });
  });
}

if (btnFreezeGraph) {
  btnFreezeGraph.addEventListener("click", () => {
    isPhysicsFrozen = !isPhysicsFrozen;
    btnFreezeGraph.style.color = isPhysicsFrozen ? "var(--color-cyan)" : "var(--text-soft)";
    btnFreezeGraph.style.borderColor = isPhysicsFrozen ? "var(--color-cyan)" : "var(--border-color)";
  });
}


// ── 3. DYNAMIC CONTENT INSPECTOR ROUTER ──
const inspectorContent = document.getElementById("inspectorContent");
const inspectorTabProfile = document.getElementById("inspectorTabProfile");
const inspectorTabChat = document.getElementById("inspectorTabChat");
const tabContentMain = document.getElementById("tabContentMain");
const tabContentChat = document.getElementById("tabContentChat");

// Inspector Templates database
const templates = {
  "profile-view": `
    <div class="inspector-content">
      <div class="avatar-container">
        <div class="avatar-wrapper">
          <img src="professional_image.jpeg" alt="Divyansh Rathore" class="avatar-image">
          <span class="avatar-status-dot"></span>
        </div>
      </div>
      
      <div class="profile-header">
        <h2 class="profile-name">Divyansh Rathore</h2>
        <span class="profile-tagline">AI Product Builder &amp; Systems Thinker</span>
        <p class="profile-sub">B.Tech Computer Science &amp; Data Science Student · NST</p>
        
        <div class="profile-contacts">
          <a href="mailto:rathore455divyansh@gmail.com" class="contact-badge">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
            Email
          </a>
          <a href="tel:+917974031583" class="contact-badge">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
            +91 7974031583
          </a>
          <a href="https://github.com/111-DEBUG-111" class="contact-badge" target="_blank">
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
            GitHub
          </a>
          <a href="https://www.linkedin.com/in/divyansh-rathore-ba8b0a271/" class="contact-badge" target="_blank">
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
            LinkedIn
          </a>
          <a href="https://www.youtube.com/@debug.thoughts" class="contact-badge" target="_blank">
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.163c-.272-1.016-1.07-1.815-2.085-2.086C19.577 3.582 12 3.582 12 3.582s-7.577 0-9.413.495c-1.015.271-1.813 1.07-2.085 2.086C0 8.002 0 12 0 12s0 3.998.502 5.837c.272 1.016 1.07 1.815 2.085 2.086 1.836.495 9.413.495 9.413.495s7.577 0 9.413-.495c1.015-.272 1.813-1.07 2.085-2.086C24 15.998 24 12 24 12s0-3.998-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
            YouTube
          </a>
        </div>
      </div>
      
      <div class="profile-narrative">
        <h3 class="narrative-title">My Philosophy</h3>
        <p class="narrative-text">
          I started my journey by teaching people. Hosting a YouTube channel with over 2,400 subscribers and direct tutoring taught me how people learn, process, and retain complex parameters.
        </p>
        <p class="narrative-text">
          When helping students, I repeatedly noticed core information friction: students relied on chaotic senior notes, Whatsapp groups, and dense document guidelines. Instead of answering them manually, I built AI systems to automate search.
        </p>
        <div class="quote-highlight">
          "I notice recurring friction, understand user needs, and design structural AI systems that people actually use."
        </div>
      </div>

      <div class="inspector-metrics">
        <div class="inspector-metric-card">
          <div class="inspector-metric-num text-grad-cyan-violet">9.65</div>
          <div class="inspector-metric-label">Semester 1 GPA</div>
        </div>
        <div class="inspector-metric-card">
          <div class="inspector-metric-num text-grad-violet-gold">2.4K+</div>
          <div class="inspector-metric-label">YouTube Subscribers</div>
        </div>
        <div class="inspector-metric-card">
          <div class="inspector-metric-num text-grad-violet-gold">96.4%</div>
          <div class="inspector-metric-label">CBSE 12th Score</div>
        </div>
        <div class="inspector-metric-card">
          <div class="inspector-metric-num text-grad-cyan-violet">CampusGPT</div>
          <div class="inspector-metric-label">Flagship RAG Tool</div>
        </div>
      </div>
    </div>
  `,
  "pillar-ai": `
    <div class="inspector-content">
      <button class="btn-back-profile" onclick="resetNodeInspector()">&larr; Back to Profile</button>
      <div class="case-study-header">
        <span class="case-study-tag">TIER 1 NODE</span>
        <h2 class="case-study-title">AI &amp; Machine Learning</h2>
        <p class="case-study-tagline">Engineering RAG pipelines and custom context routers.</p>
      </div>
      <p class="narrative-text">
        I specialize in constructing functional Retrieval-Augmented Generation (RAG) pipelines and stateful multi-agent loops. I do not just interface model endpoints; I build data layers, custom chunking, routing schemas, and search nodes.
      </p>
      <div class="pillars-grid">
        <div class="pillar-card">
          <div class="pillar-header">
            <span class="pillar-icon">🤖</span>
            <h4 class="pillar-title">RAG Pipelines</h4>
          </div>
          <p class="pillar-desc">Designing custom semantic document splitters, embedding generation, Qdrant search indices, and BGE rerank models to link vector databases to LLMs.</p>
        </div>
        <div class="pillar-card">
          <div class="pillar-header">
            <span class="pillar-icon">⛓️</span>
            <h4 class="pillar-title">Multi-Agent Systems</h4>
          </div>
          <p class="pillar-desc">Utilizing LangGraph to engineer conversational routing loops, checking context relevance before triggering LLM generation to prevent hallucination.</p>
        </div>
      </div>
    </div>
  `,
  "pillar-product": `
    <div class="inspector-content">
      <button class="btn-back-profile" onclick="resetNodeInspector()">&larr; Back to Profile</button>
      <div class="case-study-header">
        <span class="case-study-tag">TIER 1 NODE</span>
        <h2 class="case-study-title">Product &amp; Systems Builder</h2>
        <p class="case-study-tagline">Building AI systems that people actually use.</p>
      </div>
      <p class="narrative-text">
        AI is only useful if it solves a friction point for a user. In all my projects, I start by conducting user research and mapping out system pipelines before writing code. I build complete products that handle user authentication, fast search query response, and persistent database sessions.
      </p>
      <div class="pillars-grid">
        <div class="pillar-card violet">
          <div class="pillar-header">
            <span class="pillar-icon">🎯</span>
            <h4 class="pillar-title">User Research First</h4>
          </div>
          <p class="pillar-desc">Before shipping CampusGPT, I interviewed over 30 university students to understand their primary information blocks, ensuring the UX addressed real user pain.</p>
        </div>
        <div class="pillar-card violet">
          <div class="pillar-header">
            <span class="pillar-icon">🏗️</span>
            <h4 class="pillar-title">Production Scaling</h4>
          </div>
          <p class="pillar-desc">Designing backend services using FastAPI, connection pooling via serverless SQL (PostgreSQL), session tokens, and caching layers to guarantee fast load speeds.</p>
        </div>
      </div>
    </div>
  `,
  "pillar-edu": `
    <div class="inspector-content">
      <button class="btn-back-profile" onclick="resetNodeInspector()">&larr; Back to Profile</button>
      <div class="case-study-header">
        <span class="case-study-tag">TIER 1 NODE</span>
        <h2 class="case-study-title">The Educator Bridge</h2>
        <p class="case-study-tagline">Translating complex technical parameters into human-centered products.</p>
      </div>
      <p class="narrative-text">
        Most engineers struggle to explain difficult ideas. Teaching over 2,400 organic subscribers on YouTube and mentoring peers has trained me to simplify complex concepts. I bridge the gap between advanced models and human users, writing clear prompts, clean documentation, and intuitive interfaces.
      </p>
      <div class="pillars-grid">
        <div class="pillar-card gold">
          <div class="pillar-header">
            <span class="pillar-icon">🗣️</span>
            <h4 class="pillar-title">Concept Simplification</h4>
          </div>
          <p class="pillar-desc">Honed through years of creating visual tutorials on CBSE Math, Physics, and Chemistry, simplifying equations for thousands of student viewers.</p>
        </div>
        <div class="pillar-card gold">
          <div class="pillar-header">
            <span class="pillar-icon">💡</span>
            <h4 class="pillar-title">Learning Experience Design</h4>
          </div>
          <p class="pillar-desc">Believing that systems should teach and guide users dynamically. I build UI components like interactive terminals and chatbot metadata debuggers to make software transparent.</p>
        </div>
      </div>
    </div>
  `,
  "pillar-policy": `
    <div class="inspector-content">
      <button class="btn-back-profile" onclick="resetNodeInspector()">&larr; Back to Profile</button>
      <div class="case-study-header">
        <span class="case-study-tag">TIER 1 NODE</span>
        <h2 class="case-study-title">Systems Thinking</h2>
        <p class="case-study-tagline">Solving problems by understanding interconnected frameworks.</p>
      </div>
      <p class="narrative-text">
        My interests in philosophy, geopolitics, and public policy deeply complement my engineering practice. I do not build standalone scripts; I design integrated systems. I understand how datasets, models, servers, and users interact in larger socio-technical frameworks.
      </p>
      <div class="pillars-grid">
        <div class="pillar-card gold">
          <div class="pillar-header">
            <span class="pillar-icon">🌐</span>
            <h4 class="pillar-title">Policy &amp; Governance</h4>
          </div>
          <p class="pillar-desc">Organizing debates on civic systems as President of the Public Policy Club and volunteering with premier policy programs (Rashtram School).</p>
        </div>
      </div>
    </div>
  `,
  "project-campusgpt": `
    <div class="inspector-content">
      <button class="btn-back-profile" onclick="resetNodeInspector()">&larr; Back to Profile</button>
      <div class="case-study-header">
        <div class="case-study-meta">
          <span class="case-study-tag">FLAGSHIP PROJECT</span>
          <div class="case-study-links">
            <a href="https://github.com/111-DEBUG-111/campusGPT" target="_blank" class="case-link-btn" title="GitHub">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
              GitHub
            </a>
            <a href="https://campus-gpt-blue.vercel.app/" target="_blank" class="case-link-btn" title="Live">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
              Live
            </a>
          </div>
        </div>
        <h2 class="case-study-title text-grad-cyan-violet">CampusGPT</h2>
        <p class="case-study-tagline">AI-Powered University Knowledge System</p>
      </div>

      <div class="case-study-section">
        <h4 class="section-subtitle">1. The Problem</h4>
        <p class="narrative-text">
          NST students and peers spent hours hunting down academic procedures, syllabus guidelines, and campus updates. Essential documents were scattered across folders, WhatsApp groups, and email threads, leading to repetitive student questions and delayed administrative answers.
        </p>
      </div>

      <div class="case-study-section">
        <h4 class="section-subtitle cyan">2. The Solution</h4>
        <p class="narrative-text">
          I designed and deployed an AI knowledge system that consolidates fragmented university data into one conversational interface, answering queries instantly with RAG retrieval.
        </p>
      </div>

      <div class="case-study-section">
        <h4 class="section-subtitle">3. Systems Architecture</h4>
        <ul class="cs-bullet-list">
          <li><strong>Document Chunking:</strong> Designed a pipeline to split documents into semantic chunks.</li>
          <li><strong>Vector Retrieval:</strong> Embedded text segments and indexed them in Qdrant Vector database.</li>
          <li><strong>Reranking Logic:</strong> Integrated BGE-Reranker-Large to order chunks by relevance, cutting token payloads by 40%.</li>
          <li><strong>FastAPI Server:</strong> Created an asynchronous backend checking session-token headers for verification.</li>
        </ul>
      </div>

      <!-- Debugger terminal widget inside case study -->
      <div class="terminal-window">
        <div class="terminal-header">
          <div class="terminal-title">RAG_Execution_Debugger.py</div>
          <button class="terminal-action-btn" id="runSimBtn">Trigger Pipeline Trace</button>
        </div>
        <div class="terminal-body" id="terminalBody">
          <div class="terminal-line info" style="font-style: italic;">Click "Trigger Pipeline Trace" to execute query.</div>
        </div>
      </div>
      
      <div class="case-tech-tags">
        <span class="tech-pill">Python</span>
        <span class="tech-pill">FastAPI</span>
        <span class="tech-pill">Qdrant</span>
        <span class="tech-pill">LangGraph</span>
        <span class="tech-pill">Systems Design</span>
      </div>
    </div>
  `,
  "project-clauseguard": `
    <div class="inspector-content">
      <button class="btn-back-profile" onclick="resetNodeInspector()">&larr; Back to Profile</button>
      <div class="case-study-header">
        <div class="case-study-meta">
          <span class="case-study-tag violet">GROUP CAPSTONE PROJECT</span>
          <div class="case-study-links">
            <a href="https://github.com/111-DEBUG-111/clauseguard" target="_blank" class="case-link-btn" title="GitHub">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
              GitHub
            </a>
          </div>
        </div>
        <h2 class="case-study-title text-grad-violet-gold">ClauseGuard</h2>
        <p class="case-study-tagline">AI-Powered Legal Contract Risk Analyzer</p>
      </div>

      <div class="case-study-section">
        <h4 class="section-subtitle violet">1. The Problem</h4>
        <p class="narrative-text">
          Reviewing commercial legal contracts manually is slow, costly, and error-prone. Small business owners and developers frequently sign agreements with hidden, high-risk clauses (severe indemnity, unfair termination) due to complex legal jargon.
        </p>
      </div>

      <div class="case-study-section">
        <h4 class="section-subtitle">2. The Solution</h4>
        <p class="narrative-text">
          We built ClauseGuard to automatically ingest contract documents, identify hazardous clauses, grade risks (Critical to Low), and provide human-friendly explanations.
        </p>
      </div>

      <div class="case-study-section">
        <h4 class="section-subtitle violet">3. Project Phases &amp; Architecture</h4>
        <ul class="cs-bullet-list violet">
          <li><strong>Phase 1 (Machine Learning Core):</strong> Trained a custom TF-IDF classifier combined with Logistic Regression models, hitting 96% accuracy on clause classification benchmarks.</li>
          <li><strong>Phase 2 (Agentic LLM Pipelines):</strong> Designed a multi-agent system in LangGraph that retrieves matching context chunks via FAISS vector databases, evaluates clauses using Groq Llama-3 nodes, and generates negotiation advice.</li>
          <li><strong>Streamlit Dashboard:</strong> Deployed a frontend where users upload documents and inspect color-coded severity badges.</li>
        </ul>
      </div>
      
      <div class="case-tech-tags">
        <span class="tech-pill violet">LangGraph</span>
        <span class="tech-pill violet">FAISS</span>
        <span class="tech-pill violet">Streamlit</span>
        <span class="tech-pill violet">Scikit-Learn</span>
        <span class="tech-pill violet">Python</span>
      </div>
    </div>
  `,
  "project-thirdlens": `
    <div class="inspector-content">
      <button class="btn-back-profile" onclick="resetNodeInspector()">&larr; Back to Profile</button>
      <div class="case-study-header">
        <div class="case-study-meta">
          <span class="case-study-tag">CIVIC TECH CAPSTONE</span>
          <div class="case-study-links">
            <a href="https://github.com/111-DEBUG-111/The-Third-Lens---Capstone" target="_blank" class="case-link-btn" title="GitHub">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
              GitHub
            </a>
          </div>
        </div>
        <h2 class="case-study-title text-grad-cyan-violet">The Third Lens</h2>
        <p class="case-study-tagline">AI-Driven News Perspective Aggregator</p>
      </div>

      <div class="case-study-section">
        <h4 class="section-subtitle">1. The Problem</h4>
        <p class="narrative-text">
          Ideological echo chambers and biased news algorithms polarize political conversations. Gen Z readers struggle to get a balanced view of complex policies because articles are heavily tailored to confirm specific narrative viewpoints.
        </p>
      </div>

      <div class="case-study-section">
        <h4 class="section-subtitle cyan">2. The Solution</h4>
        <p class="narrative-text">
          I designed a news platform that aggregates political stories, runs model classifiers to identify bias, and uses Gemini AI to compile multiple distinct socio-political perspectives (Left, Right, Neutral) side-by-side.
        </p>
      </div>

      <div class="case-study-section">
        <h4 class="section-subtitle">3. Full-Stack Architecture</h4>
        <ul class="cs-bullet-list">
          <li><strong>Frontend:</strong> Interactive client developed in React 19, Tailwind CSS, and Vite.</li>
          <li><strong>Backend:</strong> REST APIs written in Node.js and Express 5.1 serving structured feeds.</li>
          <li><strong>Database:</strong> Deployed relational database models using Prisma ORM with MySQL databases.</li>
          <li><strong>AI Layer:</strong> Integrated Gemini API models to summarize perspective differences and detect leading statements in news text.</li>
        </ul>
      </div>
      
      <div class="case-tech-tags">
        <span class="tech-pill">React 19</span>
        <span class="tech-pill">Node.js</span>
        <span class="tech-pill">Express</span>
        <span class="tech-pill">Prisma ORM</span>
        <span class="tech-pill">MySQL</span>
        <span class="tech-pill">Gemini API</span>
      </div>
    </div>
  `,
  "skills-matrix": `
    <div class="inspector-content">
      <button class="btn-back-profile" onclick="resetNodeInspector()">&larr; Back to Profile</button>
      <div class="case-study-header">
        <span class="case-study-tag">TIER 2 NODE</span>
        <h2 class="case-study-title">Technical Skill Matrix</h2>
        <p class="case-study-tagline">Click on any pill to inspect production use-cases.</p>
      </div>
      
      <div class="skills-grid">
        <div class="skill-category-card">
          <h4 class="skill-cat-title text-grad-cyan-violet">
            <svg viewBox="0 0 24 24" fill="none" stroke="var(--color-cyan)" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M21 12H3M12 3v18"/></svg>
            AI &amp; Machine Learning
          </h4>
          <div class="skills-pills">
            <span class="skill-pill" onclick="displaySkillDrawer('RAG', this)">RAG</span>
            <span class="skill-pill" onclick="displaySkillDrawer('Embeddings', this)">Embeddings</span>
            <span class="skill-pill" onclick="displaySkillDrawer('Vector Search', this)">Vector Search</span>
            <span class="skill-pill" onclick="displaySkillDrawer('NLP', this)">NLP</span>
            <span class="skill-pill" onclick="displaySkillDrawer('LangGraph', this)">LangGraph</span>
            <span class="skill-pill" onclick="displaySkillDrawer('LangChain', this)">LangChain</span>
            <span class="skill-pill" onclick="displaySkillDrawer('Prompt Engineering', this)">Prompt Eng.</span>
          </div>
        </div>

        <div class="skill-category-card violet-hover">
          <h4 class="skill-cat-title text-grad-violet-gold">
            <svg viewBox="0 0 24 24" fill="none" stroke="var(--color-violet)" stroke-width="2"><rect x="2" y="2" width="20" height="8" rx="2" ry="2"/><rect x="2" y="14" width="20" height="8" rx="2" ry="2"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/></svg>
            Backend &amp; Development
          </h4>
          <div class="skills-pills">
            <span class="skill-pill violet" onclick="displaySkillDrawer('Python', this)">Python</span>
            <span class="skill-pill violet" onclick="displaySkillDrawer('FastAPI', this)">FastAPI</span>
            <span class="skill-pill violet" onclick="displaySkillDrawer('REST APIs', this)">REST APIs</span>
            <span class="skill-pill violet" onclick="displaySkillDrawer('System Design', this)">System Design</span>
          </div>
        </div>

        <div class="skill-category-card violet-hover">
          <h4 class="skill-cat-title text-grad-violet-gold">
            <svg viewBox="0 0 24 24" fill="none" stroke="var(--color-violet)" stroke-width="2"><path d="M12 2C6.48 2 2 4.69 2 8v8c0 3.31 4.48 6 10 6s10-2.69 10-6V8c0-3.31-4.48-6-10-6z"/><path d="M2 14c0 3.31 4.48 6 10 6s10-2.69 10-6"/><path d="M2 8c0 3.31 4.48 6 10 6s10-2.69 10-6"/></svg>
            Databases
          </h4>
          <div class="skills-pills">
            <span class="skill-pill violet" onclick="displaySkillDrawer('MySQL', this)">MySQL</span>
            <span class="skill-pill violet" onclick="displaySkillDrawer('PostgreSQL', this)">PostgreSQL</span>
            <span class="skill-pill violet" onclick="displaySkillDrawer('MongoDB', this)">MongoDB</span>
            <span class="skill-pill violet" onclick="displaySkillDrawer('Qdrant', this)">Qdrant</span>
            <span class="skill-pill violet" onclick="displaySkillDrawer('ChromaDB', this)">ChromaDB</span>
          </div>
        </div>
      </div>

      <div class="skills-inspector-drawer">
        <div id="drawerPlaceholder" class="drawer-placeholder">
          Click on any technology pill to inspect production context.
        </div>
        <div id="drawerDetails" class="drawer-details" style="display: none;">
          <div id="drawerTitle" class="drawer-title">Skill Title</div>
          <p id="drawerDesc" class="drawer-desc">Description of skill...</p>
          <div id="drawerUsecase" class="drawer-usecase">
            <div class="usecase-label">Production Use-Case</div>
            <p id="drawerUsecaseText" class="usecase-text">Use-case details...</p>
          </div>
        </div>
      </div>
    </div>
  `,
  "profile-strengths": `
    <div class="inspector-content">
      <button class="btn-back-profile" onclick="resetNodeInspector()">&larr; Back to Profile</button>
      <div class="case-study-header">
        <span class="case-study-tag">TIER 2 NODE</span>
        <h2 class="case-study-title text-grad-cyan-violet">Core Engineering Pillars</h2>
        <p class="case-study-tagline">My guiding principles as a systems developer.</p>
      </div>
      <div class="pillars-grid">
        <div class="pillar-card">
          <div class="pillar-header">
            <span class="pillar-icon">🛠️</span>
            <h4 class="pillar-title">Problem Solver</h4>
          </div>
          <p class="pillar-desc">Focused on identifying friction, mapping user requirements, and shipping clean software that handles real friction. I build working code rather than static APIs.</p>
        </div>
        <div class="pillar-card violet">
          <div class="pillar-header">
            <span class="pillar-icon">🧠</span>
            <h4 class="pillar-title">AI Product Builder</h4>
          </div>
          <p class="pillar-desc">Presenting myself as someone who orchestrates complete product pipelines: user interviews, backend servers, vector database performance optimization, and active feedback monitoring.</p>
        </div>
        <div class="pillar-card gold">
          <div class="pillar-header">
            <span class="pillar-icon">🌐</span>
            <h4 class="pillar-title">Systems Thinker</h4>
          </div>
          <p class="pillar-desc">Designing interconnected solutions where model inputs, transactional databases, and UI components form cohesive, scaling architectures.</p>
        </div>
      </div>
    </div>
  `,
  "timeline-youtube": `
    <div class="inspector-content">
      <button class="btn-back-profile" onclick="resetNodeInspector()">&larr; Back to Profile</button>
      <div class="case-study-header">
        <span class="case-study-tag">TIER 2 NODE</span>
        <h2 class="case-study-title text-grad-violet-gold">YouTube &amp; Content Creation</h2>
        <p class="case-study-tagline">Simplifying technical parameters for public audiences.</p>
      </div>
      <div class="timeline">
        <div class="timeline-item">
          <div class="timeline-badge"></div>
          <div class="timeline-header">
            <div>
              <h3 class="timeline-title">Founder &amp; Physics/Math Educator</h3>
              <div class="timeline-org">Self-Founded Learning YouTube Channel</div>
            </div>
            <span class="timeline-date">2020 – Present</span>
          </div>
          <ul class="timeline-bullets">
            <li>Created and published structural video courses simplifying CBSE syllabus (Physics, Chemistry, Math, History) for secondary students.</li>
            <li>Gained <strong>2,400+ subscribers</strong> organically, generating 40K–50K views on core tutorial playlists.</li>
            <li>Mentored hundreds of students directly, converting public outreach into immediate academic support.</li>
          </ul>
          <div class="timeline-quote">
            <p>"Education should be for life, not for a mere living."</p>
          </div>
        </div>
      </div>
    </div>
  `,
  "timeline-newton": `
    <div class="inspector-content">
      <button class="btn-back-profile" onclick="resetNodeInspector()">&larr; Back to Profile</button>
      <div class="case-study-header">
        <span class="case-study-tag">TIER 2 NODE</span>
        <h2 class="case-study-title text-grad-cyan-violet">Newton School of Technology</h2>
        <p class="case-study-tagline">Academic Milestones in Computer Science &amp; Data Science.</p>
      </div>
      <div class="timeline">
        <div class="timeline-item edu">
          <div class="timeline-badge"></div>
          <div class="timeline-header">
            <div>
              <h3 class="timeline-title">B.Tech in Computer Science &amp; Data Science</h3>
              <div class="timeline-org">Newton School of Technology, Rishihood University</div>
            </div>
            <span class="timeline-date">2024 – 2028</span>
          </div>
          <p class="timeline-desc">
            Maintaining a high academic track with Sem 1 CGPA of <strong>9.65 / 10</strong>.
          </p>
          <div class="timeline-gpas">
            <div class="timeline-gpa-card">Sem 1: <span>9.65 GPA</span></div>
            <div class="timeline-gpa-card">Sem 2: <span>9.00 GPA</span></div>
            <div class="timeline-gpa-card">Sem 3: <span>9.10 GPA</span></div>
          </div>
          <ul class="timeline-bullets">
            <li>Coursework: Data Structures &amp; Algorithms, Database Systems, Software Engineering, System Design, Probability &amp; Stats, Linear Algebra, Intro to Gen AI.</li>
          </ul>
        </div>
      </div>
    </div>
  `,
  "timeline-policyclub": `
    <div class="inspector-content">
      <button class="btn-back-profile" onclick="resetNodeInspector()">&larr; Back to Profile</button>
      <div class="case-study-header">
        <span class="case-study-tag">TIER 2 NODE</span>
        <h2 class="case-study-title text-grad-violet-gold">Public Policy Club</h2>
        <p class="case-study-tagline">Civic Leadership and Youth Dialogues.</p>
      </div>
      <div class="timeline">
        <div class="timeline-item">
          <div class="timeline-badge"></div>
          <div class="timeline-header">
            <div>
              <h3 class="timeline-title">President, Public Policy Club</h3>
              <div class="timeline-org">Rishihood University</div>
            </div>
            <span class="timeline-date">2025 – 2026</span>
          </div>
          <p class="timeline-desc">
            Leading club initiatives on civic awareness, governance frameworks, and youth discussion panels. Organized dialogue events simplifying structural policy systems for student peers.
          </p>
          <div class="timeline-quote">
            <p>"Transforming youth into thinkers, and thinkers into visionary changemakers."</p>
          </div>
        </div>
      </div>
    </div>
  `,
  "timeline-rashtram": `
    <div class="inspector-content">
      <button class="btn-back-profile" onclick="resetNodeInspector()">&larr; Back to Profile</button>
      <div class="case-study-header">
        <span class="case-study-tag">TIER 2 NODE</span>
        <h2 class="case-study-title text-grad-cyan-violet">Rashtram BootCamp</h2>
        <p class="case-study-tagline">Core Operational Logistics &amp; Event Management.</p>
      </div>
      <div class="timeline">
        <div class="timeline-item">
          <div class="timeline-badge"></div>
          <div class="timeline-header">
            <div>
              <h3 class="timeline-title">Core Operations Volunteer</h3>
              <div class="timeline-org">Rashtram School of Public Leadership</div>
            </div>
            <span class="timeline-date">2024</span>
          </div>
          <p class="timeline-desc">
            Managed session coordination, logistic grids, and on-ground hospitality setups for over 100 delegates from diverse backgrounds attending one of India's premier public leadership programs.
          </p>
        </div>
      </div>
    </div>
  `,
  "project-future": `
    <div class="inspector-content">
      <button class="btn-back-profile" onclick="resetNodeInspector()">&larr; Back to Profile</button>
      <div class="case-study-header">
        <span class="case-study-tag">VISIONARY ARCHIVE</span>
        <h2 class="case-study-title text-grad-violet-gold">Future Nodes</h2>
        <p class="case-study-tagline">Systemic problems I plan to resolve next.</p>
      </div>
      <p class="narrative-text">
        As an engineer, I maintain a long-term roadmap focusing on real-world problems rather than simple code snippets. These are the future nodes I am actively designing:
      </p>
      <div class="pillars-grid">
        <div class="pillar-card">
          <div class="pillar-header">
            <span class="pillar-icon">🔒</span>
            <h4 class="pillar-title">Self-Corrective RAG Pipelines</h4>
          </div>
          <p class="pillar-desc">Researching agent loops that critique and verify context quality before loading prompts into LLMs, preventing hallucinations in legal/academic apps.</p>
        </div>
        <div class="pillar-card violet">
          <div class="pillar-header">
            <span class="pillar-icon">📚</span>
            <h4 class="pillar-title">Adaptive EdTech Tutors</h4>
          </div>
          <p class="pillar-desc">Combining learning analytics from my YouTube teaching background with agentic models to generate dynamically adaptive lesson pipelines for secondary learners.</p>
        </div>
      </div>
    </div>
  `
};

// Selection logic
function selectNode(node) {
  selectedNode = node;
  
  // Highlight node visually
  nodes.forEach(n => n.vx = (Math.random() - 0.5) * 5); // Give a little physics kick
  
  // Shift tab view to profile tab
  switchTab("profile");
  
  // Update Right Panel Inspector Content
  const templateHtml = templates[node.detailsId];
  if (templateHtml && inspectorContent) {
    inspectorContent.innerHTML = templateHtml;
  }
  
  // Re-attach debugger simulator click handler if CampusGPT is loaded
  const runSimBtn = document.getElementById("runSimBtn");
  if (runSimBtn) {
    runSimBtn.addEventListener("click", runTerminalSimulation);
  }
}

function resetNodeInspector() {
  selectedNode = nodes.find(n => n.id === "you") || null;
  const templateHtml = templates["profile-view"];
  if (templateHtml && inspectorContent) {
    inspectorContent.innerHTML = templateHtml;
  }
}

// Global hook for back buttons
window.resetNodeInspector = resetNodeInspector;

// Tab switcher handler
function switchTab(tabId) {
  if (tabId === "profile") {
    inspectorTabProfile.classList.add("active");
    inspectorTabChat.classList.remove("active");
    tabContentMain.classList.add("active");
    tabContentChat.classList.remove("active");
  } else {
    inspectorTabProfile.classList.remove("active");
    inspectorTabChat.classList.add("active");
    tabContentMain.classList.remove("active");
    tabContentChat.classList.add("active");
    
    // Auto-scroll chat body
    if (chatBody) {
      chatBody.scrollTop = chatBody.scrollHeight;
    }
  }
}

if (inspectorTabProfile) inspectorTabProfile.addEventListener("click", () => switchTab("profile"));
if (inspectorTabChat) inspectorTabChat.addEventListener("click", () => switchTab("chat"));


// ── 4. CHATBOT RAG CLONE ENGINE ──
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
      setTimeout(typeWriter, 10);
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

  const latency = Math.floor(Math.random() * 120) + 120; // 120-240ms
  
  setTimeout(() => {
    // Clear indicator
    assistantDiv.innerHTML = "";
    
    let answerText = "";
    let metadataLog = "";

    if (bestMatch && maxMatches > 0) {
      const similarity = (0.82 + (maxMatches / 12) * 0.12).toFixed(2);
      answerText = bestMatch.answer;
      metadataLog = `[RAG System Logs]<br>» Retrieved index file: ${bestMatch.sources.join(", ")}<br>» Semantic Score: ${similarity} | Latency: ${latency}ms`;
    } else {
      answerText = "I notice you are asking something outside my localized vector chunks! I am built specifically to solve real information problems, specializing in LangGraph agent workflows, FastAPI, Qdrant search, and systems thinking. Try querying me about 'CampusGPT details', 'legal risk analyzer ClauseGuard', or 'my teaching history'!";
      metadataLog = `[RAG System Logs]<br>» Result: FALLBACK_RESPONSE (vector similarity below threshold)<br>» Latency: ${latency}ms`;
    }

    streamMessage(answerText, metadataLog, assistantDiv);
  }, 900);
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

// Attach listeners for suggestions chips (globally delegated)
document.addEventListener("click", (e) => {
  if (e.target && e.target.classList.contains("chat-suggestion-btn")) {
    handleUserQuery(e.target.innerText);
  }
});


// ── 5. CAMPUSGPT TERMINAL SIMULATOR ──
const terminalLogs = [
  { text: "$ python main.py --query 'How does CampusGPT resolve student issues?'", class: "cmd", delay: 350 },
  { text: "[INFO] 🚀 Initializing CampusGPT RAG Retrieval Pipeline...", class: "info", delay: 500 },
  { text: "[INFO] 🧠 Re-writing input query for hybrid semantic search vectoring...", class: "info", delay: 600 },
  { text: "[INFO] 📡 Embedding query using text-embedding-3-small (Dimensions: 1536)", class: "info", delay: 500 },
  { text: "[INFO] 🔍 Query vector sent to local Qdrant Vector DB (Namespace: 'nst-docs')", class: "info", delay: 700 },
  { text: "[SUCCESS] Found 4 relevant text chunks inside vector index.", class: "success", delay: 400 },
  { text: "[INFO] ⚖️ Reranking retrieved chunks using BGE-Reranker-Large...", class: "info", delay: 650 },
  { text: "[SUCCESS] Context constructed: Retained top 2 chunks (Combined tokens: 724)", class: "success", delay: 500 },
  { text: "[INFO] ✍️ Sending context + prompt template to LLM (Gemini 3.5 Flash)...", class: "info", delay: 800 },
  { text: "[LLM GENERATED RESPONSE]:", class: "success", delay: 300 },
  { text: "CampusGPT acts as a central repository for NST students. Instead of searching across nested Google Drives, messaging groups, or requesting senior help, it leverages vector embeddings in Qdrant to retrieve official document fragments and FAQ items, generating instant, verified answers regarding campus schedules, guidelines, and curriculum questions.", class: "output", delay: 1500 }
];

let isRunningTerminal = false;

function runTerminalSimulation() {
  const terminalBody = document.getElementById("terminalBody");
  const runSimBtn = document.getElementById("runSimBtn");
  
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
            lineDiv.innerHTML = log.text.substring(0, charIndex + 2) + '<span class="terminal-cursor"></span>';
            charIndex += 2;
            terminalBody.scrollTop = terminalBody.scrollHeight;
            setTimeout(streamOutput, 6);
          } else {
            lineDiv.innerHTML = log.text;
            index++;
            setTimeout(printNextLine, 400);
          }
        }
        terminalBody.appendChild(lineDiv);
        streamOutput();
      } else {
        lineDiv.innerText = log.text;
        terminalBody.appendChild(lineDiv);
        terminalBody.scrollTop = terminalBody.scrollHeight;
        index++;
        setTimeout(printNextLine, log.delay);
      }
    } else {
      isRunningTerminal = false;
      if (runSimBtn) {
        runSimBtn.innerText = "Re-trigger Pipeline Trace";
        runSimBtn.style.opacity = "1";
      }
    }
  }

  printNextLine();
}


// ── 6. SKILL INPSECTOR MATRIX DRAWER ──
const skillDetails = {
  "RAG": {
    title: "Retrieval-Augmented Generation",
    desc: "Designed custom semantic partitioning algorithms, metadata search filters, and real-time text query integrations to link context databases to language models.",
    usecase: "Flagship project CampusGPT utilizes document RAG to answer university curriculum queries."
  },
  "Embeddings": {
    title: "Vector Embeddings",
    desc: "Representing raw unstructured text files as dense multi-dimensional vector spaces using OpenAI and Hugging Face embedding models.",
    usecase: "Mapped academic guidelines into 1536-dimensional spaces to support semantic similarity checks."
  },
  "Vector Search": {
    title: "Vector Database Retrieval",
    desc: "Structured index namespaces, configured collection parameters, and implemented hybrid search schemas (dense + keyword).",
    usecase: "Utilized Qdrant Cloud cluster and local ChromaDB models for document indexing."
  },
  "NLP": {
    title: "Natural Language Processing",
    desc: "Designed custom text normalizers, tokenizers, sentence parsing tools, and prompt weight controllers.",
    usecase: "Wrote scraping and parsing utilities to prepare academic catalogs for vector extraction."
  },
  "LangGraph": {
    title: "LangGraph (Agentic Loops)",
    desc: "Engineered stateful multi-agent workflows, cycles, feedback check loops, and conditional statement routing.",
    usecase: "Built ClauseGuard's risk analyzer agentic loop to critique generated clause reviews."
  },
  "LangChain": {
    title: "LangChain Orchestration",
    desc: "Chaining prompt templates, vector retrievers, output JSON parsers, and chat histories.",
    usecase: "Engineered quick backend retrieval chains serving user query connections."
  },
  "Prompt Engineering": {
    title: "Structured Prompt Design",
    desc: "Created strict instructions, zero/few-shot system prompts, and output guardrails to force JSON structures and prevent context leaks.",
    usecase: "Constructed guidelines formatting system messages in university assistants."
  },
  "Python": {
    title: "Python Systems",
    desc: "Primary language for data parsing, neural networks, ML models, and asynchronous backend servers.",
    usecase: "Developed RAG workflows, LangGraph agents, and FastAPI microservices."
  },
  "FastAPI": {
    title: "FastAPI REST Server",
    desc: "Created highly performant asynchronous REST APIs with strict schemas (Pydantic), endpoint authorization, and automated docs.",
    usecase: "Built CampusGPT's backend APIs checking session token authorization headers."
  },
  "REST APIs": {
    title: "API Design & Verification",
    desc: "Designed stateless JSON query endpoints, custom cors preflight headers, and clean HTTP exception handlers.",
    usecase: "Connected client frontends to localized vector search microservices."
  },
  "System Design": {
    title: "Systems Architecture",
    desc: "Familiar with microservices, serverless SQL pools, connection pooling, and payload compression to guarantee scalabilities.",
    usecase: "Configured serverless PostgreSQL (Neon) and Upstash Redis clusters."
  },
  "MySQL": {
    title: "Relational Database Schemas",
    desc: "Designed schemas, transactional indexes, foreign keys, and optimized join query executions.",
    usecase: "Configured user profile directories and session tables for Capstone apps."
  },
  "PostgreSQL": {
    title: "PostgreSQL Database",
    desc: "Configured Postgres databases, migration scripts, and structured database engines (SQLAlchemy).",
    usecase: "Configured database backends for user login and token verifications."
  },
  "MongoDB": {
    title: "NoSQL Collections",
    desc: "Configured flexible document databases to store dynamic chat messages and user feedback flags.",
    usecase: "Structured logs collection to store user feedback flags."
  },
  "Qdrant": {
    title: "Qdrant Vector DB",
    desc: "Production vector database of choice. Implemented payload filters, customized distance metrics (Cosine), and collections scaling.",
    usecase: "Configured Qdrant Cloud cluster index supporting sub-50ms vector query lookups."
  },
  "ChromaDB": {
    title: "ChromaDB Storage",
    desc: "Lightweight local vector storage used for rapid prototyping, local document parsing, and testing.",
    usecase: "Constructed local offline index prototype before migration to Qdrant."
  }
};

function displaySkillDrawer(skillKey, element) {
  const data = skillDetails[skillKey];
  const drawerPlaceholder = document.getElementById("drawerPlaceholder");
  const drawerDetails = document.getElementById("drawerDetails");
  const drawerTitle = document.getElementById("drawerTitle");
  const drawerDesc = document.getElementById("drawerDesc");
  const drawerUsecaseText = document.getElementById("drawerUsecaseText");
  const drawerUsecaseWrapper = document.getElementById("drawerUsecase");
  
  if (!data || !drawerDetails || !drawerPlaceholder) return;
  
  // Highlight active pill
  document.querySelectorAll(".skill-pill").forEach(p => p.classList.remove("active"));
  element.classList.add("active");
  
  // Show details
  drawerPlaceholder.style.display = "none";
  drawerDetails.style.display = "block";
  
  drawerTitle.innerText = data.title;
  drawerDesc.innerText = data.desc;
  drawerUsecaseText.innerText = data.usecase;
  
  // Color styling
  if (element.classList.contains("violet")) {
    drawerTitle.className = "drawer-title violet";
    drawerUsecaseWrapper.className = "drawer-usecase violet";
  } else {
    drawerTitle.className = "drawer-title";
    drawerUsecaseWrapper.className = "drawer-usecase";
  }
}

// Global hooks for onclick handlers inside string templates
window.displaySkillDrawer = displaySkillDrawer;


// ── 7. START ENGINE ──
initGraph();
tick();

// Set initial inspector view
resetNodeInspector();
