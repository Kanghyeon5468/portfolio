const projects = {
  "property-matching-ai": {
    title: "Property Matching AI",
    category: "Cloud AI App / PropTech",
    thumb: "property-matching-ai",
    summary:
      "A Cloudflare-based rental matching MVP that turns tenant search intent into ranked property matches with account-scoped persistence.",
    links: [
      {
        label: "Live Preview",
        href: "https://d500bd1b.property-matching-ai-pages.pages.dev/",
      },
    ],
    stack: [
      "Cloudflare Pages",
      "Cloudflare Workers",
      "D1",
      "JavaScript",
      "Property Market Intel",
      "OS Names API",
      "Authentication",
      "Rules-based Matching",
    ],
    overview: [
      "Property Matching AI is a rental matching MVP with tenant and landlord flows, a static frontend, a Cloudflare Worker API, and D1-backed persistence.",
      "Tenants describe their location, budget, move-in timing, bedroom count, lifestyle, and preferences. The app searches Property Market Intel listings and filters out unavailable, withdrawn, let-agreed, sold, and removed properties.",
      "The matching engine scores candidate homes against tenant needs, then explains strengths, concerns, verdicts, and a suggested intro message.",
      "The app includes email/password authentication, account-scoped tenant and landlord profiles, property intel storage, match history, and a same-origin Pages worker proxy for API calls.",
    ],
    highlights: [
      "Built tenant search and landlord/manual property profile flows.",
      "Integrated Property Market Intel listing lookup and tenant-driven search.",
      "Added location resolution with UK postcode/outcode handling, manual fallbacks, and OS Names API support.",
      "Normalizes enriched listing data including rent, deposit, EPC, council tax, furnishing, features, coordinates, and agent details.",
      "Uses Cloudflare Pages, Workers, and D1 for a deployable full-stack MVP.",
    ],
    content: [
      {
        type: "text",
        text: "The tenant portal captures search intent across budget, area, timing, bedrooms, lifestyle constraints, furnishing, tenancy length, and free-form preferences.",
      },
      {
        type: "text",
        text: "The Worker API resolves locations, queries Property Market Intel, maps provider responses into a normalized listing model, and filters unavailable properties before ranking.",
      },
      {
        type: "text",
        text: "Scoring is currently deterministic and rules-based, covering budget fit, bedroom fit, location overlap, distance, preference keyword matches, pets, smoking, furnishing, move-in timing, deposit burden, EPC rating, and metadata completeness.",
      },
      {
        type: "text",
        text: "Cloudflare D1 stores users, tenant profiles, landlord/property profiles, property intel records, and match history. The architecture leaves an AI enhancement hook ready for an LLM provider later.",
      },
    ],
  },
  lifo: {
    title: "Lifo",
    category: "Learning Technology / Mobile & Web",
    thumb: "lifo",
    summary:
      "A cross-platform revision app that turns lecture material into structured courses, short practice sessions, and a personalised review loop.",
    links: [
      { label: "GitHub", href: "https://github.com/TumCucTom/lifo" },
    ],
    stack: [
      "React Native",
      "TypeScript",
      "Firebase Authentication",
      "Cloud Firestore",
      "Cloud Storage",
      "Firebase Cloud Functions",
      "AI-assisted course generation",
      "FSRS spaced repetition",
      "iOS · Android · Web",
    ],
    overview: [
      "Lifo is a study and revision app for university students. Students can start with lecture files or a typed module/topic and turn that material into small, structured courses with lessons and quizzes.",
      "The product is designed around retrieval practice: students answer questions in short lessons, revisit due material with spaced repetition, and use progress insights to identify topics that need more attention.",
      "Lifo is built with React Native for iOS and Android and also has a browser build for studying on a laptop. Firebase provides authentication, data storage, file storage, and server-side course generation.",
      "The app is in active development. Course sharing, account privacy controls, generation consent and quotas, and production launch setup are part of the current product work.",
    ],
    highlights: [
      "Generate courses from typed topics or uploaded lecture files, with per-account usage quotas and an explicit AI consent flow.",
      "Use short lessons, quizzes, spaced-repetition reviews, first-try accuracy, due-question counts, weak-topic suggestions, and recall-by-file insights.",
      "Support study habits with daily goals, quests, progress rewards, friends, and weekly leaderboards, including opt-in leagues around shared courses.",
      "Let students share course content with coursemates while keeping files, personal progress, streaks, exam dates, and account details out of the shared course.",
      "Keep AI provider credentials and generation logic on Firebase Cloud Functions; provide privacy settings, data export, and account deletion.",
      "Ship a production web app alongside the iOS and Android apps, with a browser walkthrough build for end-to-end testing.",
    ],
    content: [
      {
        type: "heading",
        text: "From lecture material to a study plan",
      },
      {
        type: "text",
        text: "Students can create a course from a typed topic or upload notes and lecture files. The generation flow is guarded by a one-time consent step, server-enforced monthly quotas, and daily cost budgets. Courses made from source files retain page references so questions can point students back to where material came from.",
      },
      {
        type: "heading",
        text: "Practice that adapts over time",
      },
      {
        type: "text",
        text: "Lessons are built for active recall rather than passive reading. Wrong answers return later in the session, while spaced-repetition scheduling brings questions back when they are due. The Progress area turns that activity into learned/due/not-seen counts, first-try accuracy, weak-topic review, per-file recall, and a four-week study calendar.",
      },
      {
        type: "heading",
        text: "Study together, with clear boundaries",
      },
      {
        type: "text",
        text: "A student can create a share code for a course and invite classmates to join their own copy. Shared course content does not include the original files, study progress, streak, exam date, or personal account details. Each share code can also host a weekly course league, while leaderboard privacy controls let students hide their activity.",
      },
      {
        type: "heading",
        text: "A privacy-conscious cross-platform foundation",
      },
      {
        type: "text",
        text: "The mobile app and web app use Firebase for accounts and study data, with Cloud Functions handling AI generation and sensitive server-side operations. Anonymous analytics are opt-in and limited to a typed event catalogue; students can manage privacy settings, export their data, or request account deletion.",
      },
      {
        type: "heading",
        text: "Current focus",
      },
      {
        type: "text",
        text: "The product is moving through its launch-readiness work: production Firebase configuration and deployment, final store product IDs, legal review, and device-level checks for native flows. The browser build supports end-to-end walkthroughs, while native-only behaviour still needs real-device validation.",
      },
    ],
  },
  "ml-trading": {
    title: "ML Trading · QuantCore",
    category: "Quant Research / Machine Learning",
    thumb: "ml-trading",
    summary:
      "A quantitative research platform for forecasting intraday equity returns and volatility, evaluating models on unseen market data, and testing strategies in simulation.",
    links: [],
    stack: ["Python", "pandas", "LightGBM", "Ridge regression", "Alpaca IEX", "FRED", "FastAPI", "Next.js"],
    overview: [
      "QuantCore connects market-data ingestion, feature engineering, model evaluation, and portfolio research in Python notebooks and a web dashboard.",
      "Intraday experiments use Alpaca IEX data for AAPL, MSFT, NVDA, and TSLA, with SPY as a reference. The daily equity research also incorporates macro series from FRED and Kenneth French factor data.",
      "The platform supports historical backtests, a synthetic-data demo, and simulated orders through Alpaca Paper.",
    ],
    content: [
      {
        type: "heading",
        text: "Forecasting returns and volatility",
      },
      {
        type: "text",
        text: "I evaluated 15- and 60-minute return forecasts, SPY-relative returns, and realised variance using chronological out-of-sample folds. The experiments compared models such as Ridge regression and LightGBM with baseline forecasts and tested whether market regimes or selective predictions improved results.",
      },
      {
        type: "heading",
        text: "What held up out of sample",
      },
      {
        type: "text",
        text: "In the December 2026 regime study, 9 of 120 pre-specified comparisons met the improvement criteria, all for regime-conditioned Ridge forecasts of realised variance. The corresponding return, SPY-relative return, and direction forecasts fell below the study’s improvement criteria.",
      },
      {
        type: "heading",
        text: "From forecasts to simulated execution",
      },
      {
        type: "text",
        text: "The backtests separate the signal date from the assumed fill at the next regular-session open and track how trading costs affect the result. A separate Alpaca Paper workflow records simulated orders and fills for comparison with the backtest assumptions.",
      },
      {
        type: "heading",
        text: "Research dashboard",
      },
      {
        type: "text",
        text: "The dashboard brings market data, backtests, portfolio risk, and research tools together. The preview below shows the synthetic demo workspace.",
      },
      {
        type: "image",
        src: "./assets/projects/quantcore-dashboard.jpg",
        alt: "QuantCore demo dashboard with market charts and synthetic sample data",
      },
    ],
  },
  "portfolio-optimisation": {
    title: "Real-time Portfolio Optimisation",
    category: "Quantum Finance / DeFi",
    thumb: "portfolio-optimisation",
    summary:
      "EncodeAI Wormhole bounty winning project for quantum-enhanced DeFi portfolio optimisation with explainable AI.",
    links: [
      {
        label: "GitHub",
        href: "https://github.com/Kanghyeon5468/Quantum-AI-DeFi-Portfolio-Optimisation",
      },
    ],
    stack: ["Quantum Finance", "Wormhole", "Solana", "XAI", "Kernel Methods"],
    overview: [
      "CertAInty Quantum is a suite of tools for quantum-enhanced portfolio optimisation and AI-assisted execution.",
      "The project combines Wormhole data, quantum topological data analysis, quantum Monte Carlo concepts, and an explainable assistant.",
      "It was built for the EncodeAI hackathon and won the Wormhole bounty.",
    ],
    highlights: [
      "Built a DeFi portfolio workflow around live data and quantum-inspired analysis.",
      "Used AI explanations to make complex quantum finance tools easier to understand.",
      "Explored Solana-based portfolio rebalancing for lower transaction costs.",
    ],
  },
  "game-of-life": {
    title: "Game of Life",
    category: "Distributed Systems",
    thumb: "game-of-life",
    summary:
      "Top-ranked Computer Systems A project comparing parallel and distributed Conway's Game of Life implementations in Go.",
    links: [
      {
        label: "GitHub",
        href: "https://github.com/Kanghyeon5468/Distributed-Vs-Parallel-GoL",
      },
    ],
    stack: ["Go", "Goroutines", "Halo Exchange", "Distributed Systems"],
    overview: [
      "This project implemented, optimised, and compared parallel and distributed versions of Conway's Game of Life.",
      "The work focused on concurrency, halo exchange, communication overhead, and architecture-level performance tradeoffs.",
      "It was top in cohort for Computer Systems A.",
    ],
    highlights: [
      "Implemented parallel simulation using Go concurrency primitives.",
      "Built a distributed version and analysed communication costs.",
      "Documented optimisation findings in a detailed report.",
    ],
  },
  "industrial-hazard-detector": {
    title: "Industrial Hazard Detector",
    category: "Computer Vision / IoT",
    thumb: "hazard-detector",
    summary:
      "u3Core industrial safety platform for detecting fire, smoke, and oil leaks from camera feeds across cloud and edge deployments.",
    links: [{ label: "GitHub", href: "https://github.com/Kanghyeon5468/u3core" }],
    stack: ["Computer Vision", "Roboflow", "OpenCV", "Twilio", "AWS", "IoT Edge"],
    overview: [
      "u3Core is an ML/AI microservice layer integrated with an existing IoT platform for industrial anomaly detection.",
      "The system targets fire, smoke, and oil leak detection from CCTV feeds, with camera-independent deployment options.",
      "It includes alerting concepts for SMS, email, and WhatsApp, plus reporting and future third-party integrations.",
    ],
    highlights: [
      "Designed cloud and AI-edge deployment architectures.",
      "Used Roboflow/OpenCV-style computer vision workflows for hazard detection.",
      "Connected detection events to operational alert and incident-tracking requirements.",
    ],
  },
  "adaptive-vr": {
    title: "Adaptive VR",
    category: "VR / Robotics Interaction",
    thumb: "adaptive-vr",
    summary:
      "A VR and robotics interaction project around immersive control workflows, adaptive experiences, and evaluation tooling.",
    links: [{ label: "GitHub", href: "https://github.com/Kanghyeon5468/robokit" }],
    stack: ["VR", "Robotics", "JavaScript", "Node.js", "Evaluation"],
    overview: [
      "This project combines robotics interaction and immersive interface experimentation.",
      "The repository includes JavaScript app logic, model assets, deployment files, and an evaluation receiver server.",
      "It is presented as one portfolio project because the Adaptive VR and robotic work are part of the same effort.",
    ],
    highlights: [
      "Built around robot interaction workflows and evaluation support.",
      "Includes model and deployment assets for prototyping.",
      "Connects immersive UI ideas with robotics control contexts.",
    ],
  },
  "robot-arm": {
    title: "Robot Arm",
    category: "Robotics Control",
    thumb: "robot-arm",
    summary:
      "A calibration-friendly robot arm control stack with Arduino firmware, Python serial tooling, and YOLO object detection.",
    links: [
      { label: "GitHub", href: "https://github.com/Kanghyeon5468/robot-arm-agent" },
    ],
    stack: ["Python", "Arduino", "Serial Control", "Calibration", "Robotics", "YOLO"],
    overview: [
      "The robot primitives folder is a first step toward a safer, calibration-friendly control stack for a physical robot arm.",
      "It includes Arduino firmware for serial control with joint limits and Python tools for sending commands and running named primitives.",
      "A webcam and YOLO detector provide annotated video and one-shot object detections, alongside calibration tools for setting joint limits and useful poses.",
    ],
    highlights: [
      "Includes firmware, serial client code, primitive definitions, and CLI tooling.",
      "Focuses on safe joint ranges and hardware calibration.",
      "Documents expected tuning for directions, min/max values, gripper states, and coordinated poses.",
    ],
  },
  "ai-travel-planner": {
    title: "AI Travel Planner",
    category: "Cloud AI App",
    thumb: "ai-travel",
    summary:
      "A Cloudflare Worker chat app that researches destinations, estimates context, stores preferences, and generates day-by-day itineraries.",
    links: [
      {
        label: "GitHub",
        href: "https://github.com/Kanghyeon5468/cf_ai_travel_planner",
      },
      {
        label: "Live Demo",
        href: "https://trip-planner.rkdgus5468.workers.dev",
      },
    ],
    stack: ["TypeScript", "Cloudflare Workers", "Durable Objects", "Workers AI", "React"],
    overview: [
      "This is a small AI chat app for planning trips from natural-language prompts.",
      "The assistant can research destination context, sketch weather and budget information, remember preferences, and write full day-by-day itineraries.",
      "Conversation state and itinerary memory live in a Durable Object, while the model runs on Workers AI.",
    ],
    highlights: [
      "Built with Vite, React, Tailwind, Cloudflare Workers, and Durable Objects.",
      "Supports active itinerary creation, modification, saved trips, and preference memory.",
      "Includes optional admin logging for inspecting recent chat sessions.",
    ],
  },
  blackswan: {
    title: "BlackSwan",
    category: "Blockchain / Biometric Data",
    thumb: "blackswan",
    summary:
      "A Flare Coston2 project for a bio-sovereign data market using biometric event attestation and proof-of-affect mechanics.",
    links: [{ label: "GitHub", href: "https://github.com/TumCucTom/black-swan" }],
    stack: ["Flare FDC", "Solidity", "Go", "RISC0", "Biometrics"],
    overview: [
      "BlackSwan explores a speculative bio-sovereign data market where real-time biometric reactions become attestable data.",
      "The project uses Flare Data Connector concepts to attest to real-world biometric events and connect backend verification to on-chain logic.",
      "It includes smart contracts, backend setup, RISC0 prover notes, and a demo app path.",
    ],
    highlights: [
      "Built on the Flare Coston2 testnet with FDC integration.",
      "Includes a TrustlessAffectVerifier smart contract and escrow mechanics.",
      "Frames proof-of-affect as a primitive for biometric reaction markets.",
    ],
  },
  "ionq-remote-challenge": {
    title: "IonQ Remote Challenge",
    category: "Quantum Computing",
    thumb: "ionq",
    summary:
      "IonQ iQuHACK remote challenge work with qBraid notebooks and Python wrappers for probing and attacking challenge vaults.",
    links: [
      { label: "GitHub", href: "https://github.com/Kanghyeon5468/2024_IonQ_Remote" },
    ],
    stack: ["Quantum", "IonQ", "qBraid", "Python"],
    overview: [
      "This repository contains IonQ iQuHACK 2024 remote challenge materials.",
      "The server script provides wrapper functions for probe, attack, and related challenge calls.",
      "The notebook demonstrates basic usage for interacting with the challenge workflow.",
    ],
    highlights: [
      "Worked with qBraid-hosted quantum challenge infrastructure.",
      "Used Python wrappers to interact with challenge vaults.",
      "Combined notebooks, challenge documentation, and auto-graded attack workflows.",
    ],
  },
  "veritas": {
    title: "Veritas",
    category: "Federated Learning / Banking",
    thumb: "veritas",
    summary:
      "Federated fraud intelligence for UK banking—a cross-bank fraud detection model trained across multiple banks' records using federated learning to catch scam campaigns in hours.",
    links: [
      { label: "GitHub", href: "https://github.com/Kanghyeon5468/Veritas" },
      { label: "Project Deck", href: "../Veritas/docs/" },
    ],
    stack: [
      "Federated Learning",
      "Python",
      "Graph Neural Networks",
      "Differential Privacy",
      "Banking",
      "NextJS",
      "TypeScript",
      "EdDSA",
      "Zero-Knowledge Proofs",
    ],
    overview: [
      "Veritas is a federated fraud detection platform designed to help multiple UK banks collaborate on detecting cross-bank scam and mule campaigns without sharing customer records.",
      "The system trains a shared fraud-detection model across many banks' data using federated learning, allowing each bank to keep sensitive data on-premises while benefiting from aggregated intelligence.",
      "The tech stack includes a Python federated-learning engine with multiple model architectures (logistic regression, MLP, GRU, GraphSAGE GNN, embeddings, federated GBDT + stacked ensemble), secure aggregation, differential privacy (RDP accountant), and VSA zero-knowledge proofs.",
      "A tier-2 control plane manages enrolment, authentication (EdDSA JWTs), federation rounds, model registry, node attestation, and signed tamper-evident transparency logs.",
      "Bank nodes run identity, attestation, feature-map connectors, and federation clients. A Next.js demo console visualizes the live siloed-vs-federated race and includes an 'Under the hood' gallery showing real model visualizations.",
    ],
    highlights: [
      "Federated learning across multiple banks without sharing customer data.",
      "Multiple model architectures (logistic, MLP, GRU, GraphSAGE GNN, ensembles).",
      "Differential privacy and secure aggregation for data protection.",
      "Zero-knowledge proofs and tamper-evident transparency logs.",
      "Live demo console with model visualizations.",
      "Production-ready node runtime and control-plane infrastructure.",
    ],
    content: [
      {
        type: "text",
        text: "Veritas solves the cross-bank fraud detection problem by allowing multiple banks to train a shared model on their local data without ever transmitting customer records. Each bank runs a secure node that participates in federation rounds, sending only model gradients (not raw data) to the control plane.",
      },
      {
        type: "text",
        text: "The federated engine supports multiple architectures: standard logistic regression and MLP for baseline comparison, GRU recurrent models for temporal fraud patterns, GraphSAGE for graph-based account-network analysis, and stacked ensembles that combine multiple models for robust predictions.",
      },
      {
        type: "text",
        text: "Differential privacy is baked in via RDP (Rényi differential privacy) accounting, allowing banks to guarantee privacy budgets. Secure aggregation ensures that the control plane never sees individual gradients. VSA (Verifiable Secret Aggregation) with zero-knowledge proofs enables auditable, tamper-evident federation.",
      },
      {
        type: "text",
        text: "The demo includes a live race view showing how the federated model out-detects siloed models, and an 'Under the hood' gallery of precomputed real model visualizations. Bank nodes can be spun up locally or deployed to production with full governance, attestation, and transparency log support.",
      },
    ],
  },
};

const params = new URLSearchParams(window.location.search);
const projectId = params.get("project") || "ml-trading";
const project = projects[projectId] || projects["ml-trading"];

document.title = `${project.title} | Daniel`;
document.getElementById("project-category").textContent = project.category;
document.getElementById("project-title").textContent = project.title;
document.getElementById("project-summary").textContent = project.summary;
document.getElementById("project-thumb").className = `detail-thumb project-thumb ${project.thumb}`;

const actions = document.getElementById("project-actions");
project.links.forEach((link) => {
  const anchor = document.createElement("a");
  anchor.className = "button secondary";
  anchor.href = link.href;
  anchor.textContent = link.label;
  if (link.href.startsWith("https://")) {
    anchor.target = "_blank";
    anchor.rel = "noreferrer";
  }
  actions.append(anchor);
});

const overview = document.getElementById("project-overview");
project.overview.forEach((text) => {
  const paragraph = document.createElement("p");
  paragraph.textContent = text;
  overview.append(paragraph);
});

const stack = document.getElementById("project-stack");
project.stack.forEach((text) => {
  const item = document.createElement("li");
  item.textContent = text;
  stack.append(item);
});

const projectContent = document.getElementById("project-content");

function appendTextBlock(text) {
  const paragraph = document.createElement("p");
  paragraph.className = "content-text";
  paragraph.textContent = text;
  projectContent.append(paragraph);
}

function appendHeadingBlock(text) {
  const heading = document.createElement("h2");
  heading.className = "content-heading";
  heading.textContent = text;
  projectContent.append(heading);
}

function appendMediaBlock(source, label, type = "") {
  const card = document.createElement("figure");
  card.className = "content-media";

  const isVideo = type.startsWith("video/") || /\.(mp4|mov|webm)$/i.test(source);
  const preview = isVideo ? document.createElement("video") : document.createElement("img");

  preview.src = source;
  preview.alt = label;
  if (isVideo) {
    preview.controls = true;
  }

  card.append(preview);
  projectContent.append(card);
}

function renderProjectContent() {
  const fallbackContent = [
    ...(project.highlights || []).map((text) => ({ type: "text", text })),
    ...(project.media || []).map((item) => ({
      type: item.type?.startsWith("video/") ? "video" : "image",
      src: item.src,
      alt: item.label,
      label: item.label,
      mediaType: item.type,
    })),
  ];
  const content = project.content || fallbackContent;

  if (!content.length) {
    appendTextBlock("More details will be added soon.");
    return;
  }

  content.forEach((item) => {
    if (item.type === "heading") {
      appendHeadingBlock(item.text);
      return;
    }

    if (item.type === "image" || item.type === "video") {
      appendMediaBlock(item.src, item.alt || item.label || project.title, item.mediaType || item.type);
      return;
    }

    appendTextBlock(item.text);
  });
}

renderProjectContent();
