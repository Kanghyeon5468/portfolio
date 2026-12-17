const clusterDefinitions = [
  { name: "Web", color: "#62dbef", x: -0.66, y: -0.36, z: 0.23 },
  { name: "AI / ML", color: "#b797ff", x: -0.32, y: -0.23, z: 0.43 },
  { name: "Mobile Apps", color: "#58dbb0", x: -0.54, y: 0.36, z: 0.35 },
  { name: "Robotics", color: "#ffba62", x: -0.57, y: 0.12, z: -0.42 },
  { name: "Quant", color: "#ff87a9", x: 0.26, y: -0.45, z: 0.38 },
  { name: "Distributed Systems", color: "#84b8ff", x: 0.0, y: -0.42, z: -0.44 },
  { name: "Quantum", color: "#d89dff", x: 0.63, y: 0.05, z: -0.34 },
  { name: "DeFi / Blockchain", color: "#4bdbd4", x: 0.49, y: 0.33, z: 0.34 },
].map((cluster) => ({ ...cluster, type: "category" }));

const projectDefinitions = [
  {
    id: "lifo",
    name: "Lifo",
    categories: ["Mobile Apps", "Web", "AI / ML"],
    description: "Cross-platform revision app for active recall, spaced practice, and course sharing.",
    repo: "https://github.com/TumCucTom/lifo",
    tech: ["React Native", "TypeScript", "Firebase", "Cloud Functions", "FSRS", "iOS", "Android"],
  },
  {
    id: "property-matching-ai",
    name: "Property Matching AI",
    categories: ["Web"],
    description: "Rental matching MVP with tenant profiles, listing enrichment, and explainable ranking.",
    tech: ["Cloudflare Workers", "D1", "JavaScript", "Authentication", "Property Market Intel"],
  },
  {
    id: "veritas",
    name: "Veritas",
    categories: ["AI / ML", "Distributed Systems"],
    description: "Federated fraud intelligence for banks using graph learning and privacy controls.",
    repo: "https://github.com/Kanghyeon5468/Veritas",
    tech: ["Federated Learning", "Graph Neural Networks", "Differential Privacy", "Python", "Next.js"],
  },
  {
    id: "ml-trading",
    name: "ML Trading · QuantCore",
    categories: ["Quant", "AI / ML"],
    description: "Intraday equity forecasting, walk-forward validation, and simulated trading with Alpaca.",
    tech: ["Python", "LightGBM", "Alpaca IEX", "FRED", "Walk-forward validation"],
  },
  {
    id: "portfolio-optimisation",
    name: "Real-time Portfolio Optimisation",
    categories: ["Quantum", "Quant", "DeFi / Blockchain", "AI / ML"],
    description: "EncodeAI project exploring quantum-enhanced DeFi portfolio optimisation.",
    repo: "https://github.com/Kanghyeon5468/Quantum-AI-DeFi-Portfolio-Optimisation",
    tech: ["Wormhole", "Solana", "Kernel Methods", "Explainable AI"],
  },
  {
    id: "game-of-life",
    name: "Game of Life",
    categories: ["Distributed Systems"],
    description: "Parallel and distributed Conway's Game of Life implementations in Go.",
    repo: "https://github.com/Kanghyeon5468/Distributed-Vs-Parallel-GoL",
    tech: ["Go", "Goroutines", "Halo Exchange", "HPC", "AWS"],
  },
  {
    id: "industrial-hazard-detector",
    name: "Industrial Hazard Detector",
    categories: ["AI / ML"],
    description: "Computer-vision safety platform for fire, smoke, and oil-leak detection.",
    repo: "https://github.com/Kanghyeon5468/u3core",
    tech: ["Computer Vision", "Roboflow", "OpenCV", "IoT Edge", "Twilio"],
  },
  {
    id: "adaptive-vr",
    name: "Adaptive VR",
    categories: ["Robotics"],
    description: "Immersive interaction and adaptive experience tooling for robotics workflows.",
    repo: "https://github.com/Kanghyeon5468/robokit",
    tech: ["VR", "Robotics", "JavaScript", "Node.js", "Interaction Design"],
  },
  {
    id: "robot-arm",
    name: "Robot Arm",
    categories: ["Robotics", "AI / ML"],
    description: "Arduino arm control with Python calibration tools and YOLO object detection.",
    repo: "https://github.com/Kanghyeon5468/robot-arm-agent",
    tech: ["Python", "Arduino", "Serial Control", "Calibration", "YOLO"],
  },
  {
    id: "ai-travel-planner",
    name: "AI Travel Planner",
    categories: ["Web", "AI / ML"],
    description: "Cloudflare chat app that researches destinations and builds itineraries.",
    repo: "https://github.com/Kanghyeon5468/cf_ai_travel_planner",
    tech: ["TypeScript", "Cloudflare Workers", "Durable Objects", "Workers AI", "React"],
  },
  {
    id: "blackswan",
    name: "BlackSwan",
    categories: ["DeFi / Blockchain"],
    description: "Biometric event attestation and proof-of-affect concepts on Flare.",
    repo: "https://github.com/TumCucTom/black-swan",
    tech: ["Flare FDC", "Solidity", "Go", "RISC0", "Smart Contracts"],
  },
  {
    id: "ionq-remote-challenge",
    name: "IonQ Remote Challenge",
    categories: ["Quantum"],
    description: "Remote quantum computing challenge work using qBraid and Python.",
    repo: "https://github.com/Kanghyeon5468/2024_IonQ_Remote",
    tech: ["Quantum Computing", "IonQ", "qBraid", "Python"],
  },
];

const portfolioMilestones = [
  {
    type: "achievements",
    name: "EncodeAI Wormhole Bounty Winner",
    description: "Awarded for a quantum-enhanced DeFi portfolio optimisation project.",
    target: "portfolio-optimisation",
  },
  {
    type: "achievements",
    name: "Top-ranked Computer Systems A project",
    description: "Recognition for parallel and distributed Game of Life work.",
    target: "game-of-life",
  },
  {
    type: "experiences",
    name: "Industrial AI Safety Platform",
    description: "Computer-vision and IoT safety work for industrial environments.",
    target: "industrial-hazard-detector",
  },
  {
    type: "timelines",
    name: "2025 · EncodeAI Wormhole bounty",
    description: "Hackathon milestone for the portfolio optimisation project.",
    target: "portfolio-optimisation",
  },
  {
    type: "timelines",
    name: "2024 · Computer Systems A",
    description: "Parallel and distributed systems project.",
    target: "game-of-life",
  },
  {
    type: "timelines",
    name: "2024–25 · Industrial AI",
    description: "Industrial safety platform work.",
    target: "industrial-hazard-detector",
  },
];

const mapCanvas = document.getElementById("portfolio-map-canvas");
const context = mapCanvas?.getContext("2d");

if (context) {
  const t = siteLanguage.translate;
  const frame = mapCanvas.parentElement;
  const tooltip = document.getElementById("map-tooltip");
  const clusterList = document.getElementById("map-cluster-list");
  const countLabel = document.getElementById("map-count");
  const selectionPanel = document.getElementById("map-selection");
  const rotationButton = document.getElementById("map-rotation");
  const typeButtons = [...document.querySelectorAll(".map-type-filter")];
  const types = typeButtons.map((button) => button.dataset.mapType).filter((type) => type !== "all");
  const selectedTypes = new Set(["projects"]);
  const visibleCategories = new Set(clusterDefinitions.map((cluster) => cluster.name));
  const clustersByName = new Map(clusterDefinitions.map((cluster) => [cluster.name, cluster]));
  const projectsById = new Map(projectDefinitions.map((project) => [project.id, project]));
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const points = [];
  const linksByCategoryPair = new Map();
  const pointCountByCategory = new Map();
  let visiblePoints = [];
  let projectedPoints = [];
  let selectedPoint = null;
  let hoveredPoint = null;
  let keyboardPoint = null;
  let drag = null;
  let width = 0;
  let height = 0;
  let yaw = -0.2;
  let pitch = -0.18;
  let zoom = 1;
  let rotating = true;
  let inView = false;
  let animationFrame = 0;
  let lastFrame = 0;

  function addPoint(type, name, description, project, repoHref) {
    const category = clustersByName.get(project.categories[0]);
    const index = pointCountByCategory.get(category) || 0;
    pointCountByCategory.set(category, index + 1);
    const angle = index * 2.399963;
    const radius = 0.095 + Math.sqrt(index) * 0.031;

    points.push({
      type, name, description, project, repoHref,
      color: category.color,
      x: category.x + Math.cos(angle) * radius,
      y: category.y + Math.sin(angle) * radius,
      z: category.z + Math.cos(index * 1.71) * 0.13,
    });
  }

  projectDefinitions.forEach((project) => {
    addPoint("projects", project.name, project.description, project);
  });

  projectDefinitions.forEach((project) => {
    const categories = project.categories.map((name) => clustersByName.get(name));
    categories.forEach((from, index) => {
      categories.slice(index + 1).forEach((to) => {
        const key = [from.name, to.name].sort().join("|");
        if (!linksByCategoryPair.has(key)) linksByCategoryPair.set(key, { from, to, projects: [] });
        linksByCategoryPair.get(key).projects.push(project);
      });
    });

    if (project.repo) {
      addPoint("repos", `${project.name} · repository`, "", project, project.repo);
    }
    project.tech.forEach((technology) => {
      addPoint("techs", technology, "", project);
    });
  });

  portfolioMilestones.forEach((milestone) => {
    addPoint(milestone.type, milestone.name, milestone.description, projectsById.get(milestone.target));
  });

  function pointName(point) {
    return point.type === "repos"
      ? t("{project} · repository", { project: point.project.name })
      : t(point.name);
  }

  function appendProjectLink(parent, project, label = project.name) {
    const link = document.createElement("a");
    link.className = "map-selection-link";
    link.href = `./project.html?project=${encodeURIComponent(project.id)}`;
    link.textContent = `${t(label)} →`;
    parent.append(link);
  }

  function selectPoint(point, refresh = false) {
    if (point === selectedPoint && !refresh) return;
    selectedPoint = point;
    selectionPanel.replaceChildren();

    const label = document.createElement("span");
    label.className = "map-selection-label";
    const title = document.createElement("strong");
    const description = document.createElement("p");
    selectionPanel.append(label, title, description);

    if (!point) {
      label.textContent = t("Map details");
      title.textContent = t("Select a point to explore");
      description.textContent = t("Project details and category connections appear here.");
    } else if (point.type === "category") {
      label.textContent = t("Category");
      title.textContent = pointName(point);
      const related = projectDefinitions.filter((project) => project.categories.includes(point.name));
      description.textContent = t(related.length === 1 ? "{count} project" : "{count} projects", {
        count: related.length,
      });
      const list = document.createElement("ul");
      list.className = "map-related-projects";
      related.forEach((project) => {
        const item = document.createElement("li");
        appendProjectLink(item, project);
        const otherCategories = project.categories.filter((category) => category !== point.name);
        if (otherCategories.length) {
          const categories = document.createElement("span");
          categories.textContent = otherCategories.map((category) => t(category)).join(" · ");
          item.append(categories);
        }
        list.append(item);
      });
      selectionPanel.append(list);
    } else {
      const { project } = point;
      label.textContent = project.categories.map((category) => t(category)).join(" · ");
      title.textContent = point.type === "projects" || point.type === "repos"
        ? pointName(point) : `${pointName(point)} · ${project.name}`;
      description.textContent = t(point.description || project.description);
      appendProjectLink(selectionPanel, project, "Open project");
      if (point.repoHref) {
        const repo = document.createElement("a");
        repo.className = "map-selection-link";
        repo.href = point.repoHref;
        repo.target = "_blank";
        repo.rel = "noopener noreferrer";
        repo.textContent = t("Open repository ↗");
        selectionPanel.append(repo);
      }
    }

    drawMap();
  }

  function updateCount() {
    countLabel.textContent = t("{visible} / {total} points visible", {
      visible: visiblePoints.length,
      total: points.length + clusterDefinitions.length,
    });
  }

  function updateFilters() {
    visiblePoints = [
      ...clusterDefinitions.filter((cluster) => visibleCategories.has(cluster.name)),
      ...points.filter((point) => selectedTypes.has(point.type) &&
        point.project.categories.some((category) => visibleCategories.has(category))),
    ];

    if (!visiblePoints.includes(selectedPoint)) selectPoint(null);
    if (!visiblePoints.includes(keyboardPoint)) keyboardPoint = null;
    setHovered(null);
    updateCount();

    typeButtons.forEach((button) => {
      const type = button.dataset.mapType;
      const active = type === "all" ? selectedTypes.size === types.length : selectedTypes.has(type);
      button.setAttribute("aria-pressed", String(active));
      button.classList.toggle("is-active", active);
    });

    clusterList.querySelectorAll("button").forEach((button) => {
      button.setAttribute("aria-pressed", String(visibleCategories.has(button.dataset.category)));
    });
    drawMap();
  }

  document.getElementById("map-cluster-total").textContent = String(clusterDefinitions.length);
  clusterDefinitions.forEach((cluster) => {
    const button = document.createElement("button");
    button.className = "map-cluster-toggle";
    button.type = "button";
    button.dataset.category = cluster.name;
    const dot = document.createElement("span");
    dot.className = "map-cluster-dot";
    dot.style.backgroundColor = cluster.color;
    const name = document.createElement("span");
    name.className = "map-cluster-name";
    name.textContent = cluster.name;
    const count = document.createElement("span");
    count.className = "map-cluster-count";
    count.textContent = String(projectDefinitions.filter((project) => project.categories.includes(cluster.name)).length);
    button.append(dot, name, count);
    button.addEventListener("click", () => {
      if (visibleCategories.has(cluster.name)) visibleCategories.delete(cluster.name);
      else visibleCategories.add(cluster.name);
      updateFilters();
    });
    clusterList.append(button);
  });

  typeButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const type = button.dataset.mapType;
      if (type === "all") {
        if (selectedTypes.size === types.length) selectedTypes.clear();
        else types.forEach((item) => selectedTypes.add(item));
      } else if (selectedTypes.has(type)) {
        selectedTypes.delete(type);
      } else {
        selectedTypes.add(type);
      }
      updateFilters();
    });
  });

  document.getElementById("map-select-all").addEventListener("click", () => {
    clusterDefinitions.forEach((cluster) => visibleCategories.add(cluster.name));
    updateFilters();
  });

  document.getElementById("map-select-none").addEventListener("click", () => {
    visibleCategories.clear();
    updateFilters();
  });

  function drawMap() {
    if (!width || !height) return;
    const cosYaw = Math.cos(yaw);
    const sinYaw = Math.sin(yaw);
    const cosPitch = Math.cos(pitch);
    const sinPitch = Math.sin(pitch);
    const scale = Math.min(width * 0.91, height * 1.22) * zoom;
    projectedPoints = visiblePoints.map((point) => {
      const rotatedX = point.x * cosYaw - point.z * sinYaw;
      const rotatedZ = point.x * sinYaw + point.z * cosYaw;
      const rotatedY = point.y * cosPitch - rotatedZ * sinPitch;
      const depth = point.y * sinPitch + rotatedZ * cosPitch;
      const perspective = 1 / (1.95 - depth);
      const size = point.type === "category" ? 6.1 : point.type === "projects" ? 4.15 : 2.4;
      return {
        point, depth,
        x: width / 2 + rotatedX * scale * perspective,
        y: height / 2 + rotatedY * scale * perspective,
        radius: size * (0.78 + perspective * 0.4) * Math.sqrt(zoom),
      };
    }).sort((a, b) => a.depth - b.depth);

    const positions = new Map(projectedPoints.map((position) => [position.point, position]));
    const active = hoveredPoint || keyboardPoint || selectedPoint;
    const activeProject = active?.project;
    context.clearRect(0, 0, width, height);

    linksByCategoryPair.forEach(({ from, to, projects }) => {
      const a = positions.get(from);
      const b = positions.get(to);
      if (!a || !b || Math.hypot(a.x - b.x, a.y - b.y) < 1) return;
      const highlighted = active === from || active === to || projects.includes(activeProject);
      const gradient = context.createLinearGradient(a.x, a.y, b.x, b.y);
      gradient.addColorStop(0, from.color);
      gradient.addColorStop(1, to.color);
      drawLine(a, b, gradient, highlighted ? 0.83 : 0.38, highlighted ? 2 : 1.25);
    });

    projectedPoints.forEach((position) => {
      const { point } = position;
      if (point.type !== "projects") return;
      point.project.categories.forEach((category) => {
        const hub = positions.get(clustersByName.get(category));
        if (!hub) return;
        const highlighted = point.project === activeProject || active?.name === category;
        drawLine(position, hub, point.color, highlighted ? 0.64 : 0.15, highlighted ? 1.5 : 1);
      });
    });

    projectedPoints.forEach(({ point, x, y, radius, depth }) => {
      const focused = active === point || selectedPoint === point;
      const isCategory = point.type === "category";
      context.globalAlpha = focused ? 1 : Math.max(0.48, Math.min(0.96, 0.8 + depth * 0.34));
      context.fillStyle = point.color;
      context.beginPath();
      context.arc(x, y, radius, 0, Math.PI * 2);
      context.fill();

      if (isCategory || focused) {
        context.globalAlpha = focused ? 0.78 : 0.35;
        context.strokeStyle = point.color;
        context.lineWidth = 1.15;
        context.beginPath();
        context.arc(x, y, radius + (focused ? 5 : 3), 0, Math.PI * 2);
        context.stroke();
      }
    });

    const labels = projectedPoints.filter(({ point }) => point.type === "category" || point === active);
    labels.sort((a, b) => Number(b.point === active) - Number(a.point === active) || b.depth - a.depth);
    drawLabels(labels, active);
    context.globalAlpha = 1;
  }

  function drawLine(a, b, color, opacity, lineWidth) {
    context.strokeStyle = color;
    context.globalAlpha = opacity;
    context.lineWidth = lineWidth;
    context.beginPath();
    context.moveTo(a.x, a.y);
    context.lineTo(b.x, b.y);
    context.stroke();
  }

  function drawLabels(labels, active) {
    const used = [];
    context.font = `${width < 440 ? "10" : "12"}px "SFMono-Regular", Consolas, monospace`;
    context.textBaseline = "middle";

    labels.forEach(({ point, x, y, radius }) => {
      if (x < 0 || x > width || y < 0 || y > height) return;
      const name = pointName(point);
      const labelWidth = context.measureText(name).width + 10;
      const gap = radius + 6;
      const options = [
        [x + gap, y - 8], [x - gap - labelWidth, y - 8],
        [x - labelWidth / 2, y + gap], [x - labelWidth / 2, y - gap - 16],
      ];
      const place = options.find(([left, top]) => (
        left >= 3 && left + labelWidth <= width - 3 && top >= 43 && top + 16 <= height - 35 &&
        !used.some(([otherLeft, otherTop, otherWidth]) => (
          left < otherLeft + otherWidth && left + labelWidth > otherLeft &&
          top < otherTop + 17 && top + 17 > otherTop
        ))
      ));
      if (!place) return;
      const [left, top] = place;
      used.push([left, top, labelWidth]);
      context.globalAlpha = 0.92;
      context.fillStyle = "#10151a";
      context.fillRect(left, top, labelWidth, 16);
      context.globalAlpha = 1;
      context.fillStyle = point === active ? "#ffffff" : point.color;
      context.fillText(name, left + 5, top + 8);
    });
  }

  function resizeMap() {
    const bounds = mapCanvas.getBoundingClientRect();
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    width = bounds.width;
    height = bounds.height;
    mapCanvas.width = Math.round(width * pixelRatio);
    mapCanvas.height = Math.round(height * pixelRatio);
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    drawMap();
  }

  function pointAt(x, y) {
    let best = null;
    let closest = Infinity;
    projectedPoints.forEach(({ point, x: centerX, y: centerY, radius }) => {
      const distance = Math.hypot(x - centerX, y - centerY);
      if (distance <= Math.max(12, radius + 6) && distance <= closest) {
        best = point;
        closest = distance;
      }
    });
    return best;
  }

  function setHovered(point, x, y) {
    const changed = hoveredPoint !== point;
    hoveredPoint = point;
    tooltip.hidden = !point;
    if (point) {
      tooltip.textContent = pointName(point);
      tooltip.style.left = `${Math.max(4, Math.min(x + 12, width - tooltip.offsetWidth - 4))}px`;
      tooltip.style.top = `${Math.max(4, Math.min(y + 12, height - tooltip.offsetHeight - 4))}px`;
    }
    if (changed) {
      syncAnimation();
      drawMap();
    }
  }

  function canAnimate() {
    return rotating && inView && !reducedMotion.matches && !drag && !hoveredPoint && !keyboardPoint;
  }

  function animate(timestamp) {
    animationFrame = 0;
    if (!canAnimate()) return;
    if (lastFrame) yaw = (yaw + Math.min(timestamp - lastFrame, 40) * 0.00017) % (2 * Math.PI);
    lastFrame = timestamp;
    drawMap();
    animationFrame = requestAnimationFrame(animate);
  }

  function syncAnimation() {
    if (canAnimate()) {
      if (!animationFrame) animationFrame = requestAnimationFrame(animate);
    } else {
      cancelAnimationFrame(animationFrame);
      animationFrame = 0;
      lastFrame = 0;
    }
  }

  function updateRotation() {
    rotationButton.disabled = reducedMotion.matches;
    rotationButton.setAttribute("aria-pressed", String(rotating && !reducedMotion.matches));
    syncAnimation();
  }

  rotationButton.addEventListener("click", () => {
    rotating = !rotating;
    updateRotation();
  });
  reducedMotion.addEventListener("change", updateRotation);

  function changeZoom(factor) {
    zoom = Math.min(2.4, Math.max(0.55, zoom * factor));
    drawMap();
  }

  document.getElementById("map-zoom-out").addEventListener("click", () => changeZoom(0.87));
  document.getElementById("map-zoom-in").addEventListener("click", () => changeZoom(1.15));

  mapCanvas.addEventListener("pointerdown", (event) => {
    if (!event.isPrimary || event.button !== 0) return;
    drag = { id: event.pointerId, x: event.clientX, y: event.clientY, moved: false };
    keyboardPoint = null;
    mapCanvas.setPointerCapture(event.pointerId);
    setHovered(null);
    syncAnimation();
  });

  mapCanvas.addEventListener("pointermove", (event) => {
    if (!event.isPrimary) return;
    if (drag) {
      const deltaX = event.clientX - drag.x;
      const deltaY = event.clientY - drag.y;
      if (!drag.moved && Math.hypot(deltaX, deltaY) < 5) return;
      drag.moved = true;
      drag.x = event.clientX;
      drag.y = event.clientY;
      yaw += deltaX * 0.008;
      pitch = Math.max(-1.2, Math.min(1.2, pitch + deltaY * 0.008));
      drawMap();
      return;
    }
    if (event.pointerType !== "mouse") return;
    const bounds = mapCanvas.getBoundingClientRect();
    const x = event.clientX - bounds.left;
    const y = event.clientY - bounds.top;
    setHovered(pointAt(x, y), x, y);
  });

  mapCanvas.addEventListener("pointerup", (event) => {
    if (drag?.id !== event.pointerId) return;
    if (!drag.moved) {
      const bounds = mapCanvas.getBoundingClientRect();
      selectPoint(pointAt(event.clientX - bounds.left, event.clientY - bounds.top));
    }
    drag = null;
    syncAnimation();
  });

  mapCanvas.addEventListener("lostpointercapture", (event) => {
    if (drag?.id === event.pointerId) {
      drag = null;
      syncAnimation();
    }
  });

  mapCanvas.addEventListener("pointerleave", () => setHovered(null));
  mapCanvas.addEventListener("blur", () => {
    keyboardPoint = null;
    syncAnimation();
    drawMap();
  });

  mapCanvas.addEventListener("keydown", (event) => {
    if (event.key === "Home") {
      yaw = -0.2;
      pitch = -0.18;
      zoom = 1;
    } else if (event.key === "+" || event.key === "=") {
      changeZoom(1.15);
    } else if (event.key === "-") {
      changeZoom(0.87);
    } else if (event.key.startsWith("Arrow") && visiblePoints.length) {
      const backwards = event.key === "ArrowLeft" || event.key === "ArrowUp";
      const current = visiblePoints.indexOf(keyboardPoint);
      const next = current < 0 ? (backwards ? visiblePoints.length - 1 : 0)
        : (current + (backwards ? -1 : 1) + visiblePoints.length) % visiblePoints.length;
      keyboardPoint = visiblePoints[next];
      selectPoint(keyboardPoint);
    } else if (event.key === "Enter" && keyboardPoint) {
      selectionPanel.querySelector("a")?.focus();
    } else {
      return;
    }
    event.preventDefault();
    syncAnimation();
    drawMap();
  });

  document.addEventListener("site-language-change", () => {
    if (hoveredPoint) tooltip.textContent = pointName(hoveredPoint);
    updateCount();
    selectPoint(selectedPoint, true);
  });

  updateFilters();
  resizeMap();
  if ("ResizeObserver" in window) new ResizeObserver(resizeMap).observe(mapCanvas);
  else window.addEventListener("resize", resizeMap);

  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      syncAnimation();
    }).observe(frame);
  } else {
    inView = true;
  }
  updateRotation();
}
