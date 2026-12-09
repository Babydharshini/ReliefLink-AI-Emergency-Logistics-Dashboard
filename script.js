/**
 * ReliefLink AI – Autonomous Emergency Supply Chain Logistics Swarm
 * Phase 1 Frontend Application (Offline Simulated Prototype)
 * No external dependencies, no backend, no live AI/Gemini API keys.
 */
(function () {
  "use strict";

  const STORAGE_KEY = "relieflink_ai_phase1_state_v1";
  const CATEGORIES = ["Food", "Drinking Water", "Medical Kits", "Blankets"];

  const PAGE_META = {
    overview: {
      title: "Operations Overview",
      subtitle: "Autonomous emergency supply chain monitoring & coordination (Simulated Prototype)"
    },
    emergencies: {
      title: "Emergency Management",
      subtitle: "Report disaster incidents, severity levels, and essential supply requirements"
    },
    inventory: {
      title: "Supply Inventory",
      subtitle: "Monitor and replenish Food, Drinking Water, Medical Kits, and Blankets"
    },
    suppliers: {
      title: "Regional Suppliers",
      subtitle: "Coordinate regional relief warehouses and simulated stock transfers"
    },
    vehicles: {
      title: "Vehicle Tracking",
      subtitle: "Fleet IDs, simulated locations, payload capacities, and delivery statuses"
    },
    routes: {
      title: "Route Planning",
      subtitle: "Evaluate origin-to-destination corridors using Phase 1 simulated road conditions"
    },
    agents: {
      title: "AI Agent Control Center",
      subtitle: "Simulated swarm agent responsibilities, status controls, and local coordination logs"
    },
    orders: {
      title: "Relief Orders",
      subtitle: "Allocate inventory, assign fleet units, and track simulated relief dispatches"
    },
    reports: {
      title: "Reports & Analytics",
      subtitle: "Operational readiness metrics and simulated performance summaries"
    }
  };

  /* -------------------- Initial Simulated Sample Dataset -------------------- */
  function createInitialState() {
    return {
      activePage: "overview",
      searchQuery: "",
      emergencies: [
        {
          id: "EM-1041",
          location: "Riverbend Delta Sector 4",
          type: "Flood",
          severity: "Critical",
          required: { Food: 420, "Drinking Water": 1200, "Medical Kits": 140, Blankets: 300 },
          status: "Active",
          notes: "Main bridge submerged; high-clearance or amphibious access required.",
          coords: { x: 185, y: 215 },
          reportedAt: "09:15"
        },
        {
          id: "EM-1042",
          location: "Eastport Coastal Ward",
          type: "Cyclone / Storm",
          severity: "High",
          required: { Food: 300, "Drinking Water": 850, "Medical Kits": 90, Blankets: 240 },
          status: "Responding",
          notes: "Power outage at community shelter; water purification needed.",
          coords: { x: 545, y: 195 },
          reportedAt: "09:42"
        },
        {
          id: "EM-1043",
          location: "Northridge Valley Pass",
          type: "Landslide",
          severity: "Moderate",
          required: { Food: 180, "Drinking Water": 400, "Medical Kits": 55, Blankets: 120 },
          status: "Active",
          notes: "Highway 9 blocked at km 18; ridge detour open for light trucks.",
          coords: { x: 350, y: 92 },
          reportedAt: "10:08"
        },
        {
          id: "EM-1044",
          location: "Southgate Rail Junction",
          type: "Supply Disruption",
          severity: "Low",
          required: { Food: 120, "Drinking Water": 300, "Medical Kits": 25, Blankets: 80 },
          status: "Resolved",
          notes: "Backup convoy cleared backlog (Simulated).",
          coords: { x: 420, y: 278 },
          reportedAt: "08:20"
        }
      ],
      inventory: [
        { id: "SKU-FD01", category: "Food", name: "Emergency Meal Rations (MRE)", depot: "North Central Hub", quantity: 1450, unit: "packs", threshold: 500 },
        { id: "SKU-WT01", category: "Drinking Water", name: "Purified Water Jerrycans (10L)", depot: "East Coast Depot", quantity: 1850, unit: "units", threshold: 800 },
        { id: "SKU-MD01", category: "Medical Kits", name: "Trauma & First-Aid Field Kits", depot: "Metro Logistics Base", quantity: 260, unit: "kits", threshold: 300 },
        { id: "SKU-BL01", category: "Blankets", name: "Thermal Emergency Blankets", depot: "Highland Warehouse", quantity: 920, unit: "units", threshold: 400 },
        { id: "SKU-FD02", category: "Food", name: "Infant & Nutrition Packs", depot: "Metro Logistics Base", quantity: 380, unit: "packs", threshold: 250 },
        { id: "SKU-WT02", category: "Drinking Water", name: "Bottled Water Pallets", depot: "North Central Hub", quantity: 640, unit: "cases", threshold: 500 }
      ],
      suppliers: [
        { id: "SUP-01", name: "Apex Basin Food Cooperative", region: "Northern Basin", category: "Food", availableQty: 2400, leadTime: "3.0 hrs", status: "Ready" },
        { id: "SUP-02", name: "AquaPure Regional Bottling", region: "Eastern Plains", category: "Drinking Water", availableQty: 3800, leadTime: "2.5 hrs", status: "Ready" },
        { id: "SUP-03", name: "MedCore Emergency Depot", region: "Metro Zone", category: "Medical Kits", availableQty: 450, leadTime: "1.8 hrs", status: "Limited" },
        { id: "SUP-04", name: "Highland Textile & Shelter", region: "Highland Ridge", category: "Blankets", availableQty: 1600, leadTime: "4.0 hrs", status: "Ready" }
      ],
      vehicles: [
        { id: "RLV-101", type: "4x4 Relief Truck", location: "North Central Hub", capacity: "4,500 kg", cargo: "Standby", status: "Available", coords: { x: 140, y: 95 } },
        { id: "RLV-104", type: "Amphibious Carrier", location: "Corridor B-12 (Sim)", capacity: "3,200 kg", cargo: "ORD-301 · Drinking Water", status: "En Route", coords: { x: 245, y: 188 } },
        { id: "RLV-108", type: "Medical Cold-Chain Van", location: "East Coast Depot", capacity: "2,100 kg", cargo: "ORD-302 · Medical Kits", status: "Loading", coords: { x: 580, y: 120 } },
        { id: "RLV-112", type: "Heavy Cargo Convoy", location: "Metro Logistics Base", capacity: "8,000 kg", cargo: "Standby", status: "Available", coords: { x: 425, y: 148 } },
        { id: "RLV-115", type: "4x4 Relief Truck", location: "Highland Warehouse", capacity: "4,500 kg", cargo: "Inspection Scheduled", status: "Maintenance", coords: { x: 295, y: 65 } }
      ],
      routes: [
        { id: "RT-A1", origin: "North Central Hub", destination: "Riverbend Delta Sector 4", distanceKm: 42, eta: "1h 25m (Sim)", status: "Rerouted", advisory: "Low-lying bridge flooded; simulated detour via Ridge Road." },
        { id: "RT-B4", origin: "East Coast Depot", destination: "Eastport Coastal Ward", distanceKm: 28, eta: "0h 55m (Sim)", status: "Restricted", advisory: "High winds & debris; 4x4 clearance recommended." },
        { id: "RT-C2", origin: "Metro Logistics Base", destination: "Northridge Valley Pass", distanceKm: 64, eta: "2h 10m (Sim)", status: "Blocked / Flooded", advisory: "Simulated landslide obstruction at Sector 9." },
        { id: "RT-D7", origin: "Highland Warehouse", destination: "Metro Logistics Base", distanceKm: 35, eta: "0h 45m (Sim)", status: "Clear", advisory: "Primary supply corridor open in simulated model." }
      ],
      orders: [
        { id: "ORD-301", emergencyId: "EM-1041", destination: "Riverbend Delta Sector 4", category: "Drinking Water", quantity: 400, vehicleId: "RLV-104", routeId: "RT-A1", status: "In Transit", createdAt: "09:50" },
        { id: "ORD-302", emergencyId: "EM-1042", destination: "Eastport Coastal Ward", category: "Medical Kits", quantity: 60, vehicleId: "RLV-108", routeId: "RT-B4", status: "Dispatched", createdAt: "10:12" },
        { id: "ORD-303", emergencyId: "EM-1043", destination: "Northridge Valley Pass", category: "Blankets", quantity: 120, vehicleId: "RLV-101", routeId: "RT-C2", status: "Pending", createdAt: "10:25" }
      ],
      agents: [
        {
          id: "agent-coord",
          name: "Emergency Coordinator Agent",
          role: "Incident Triage & Swarm Tasking",
          responsibilities: "Prioritizes incoming disaster reports by severity and coordinates handoffs across inventory, routing, and fleet agents.",
          status: "Active",
          lastAction: "[SIMULATED] Prioritized EM-1041 (Riverbend Flood) as Critical tier.",
          confidence: "94% (Sim)"
        },
        {
          id: "agent-weather",
          name: "Weather Monitoring Agent",
          role: "Simulated Hazard & Storm Tracking",
          responsibilities: "Tracks sample storm cells, flood level flags, and rainfall advisories to warn Route Planning before dispatch.",
          status: "Monitoring",
          lastAction: "[SIMULATED] Flagged rising water advisory along Riverbend Delta.",
          confidence: "91% (Sim)"
        },
        {
          id: "agent-inventory",
          name: "Inventory Management Agent",
          role: "Stock Thresholds & Supplier Matching",
          responsibilities: "Audits Food, Drinking Water, Medical Kits, and Blankets balances and recommends regional supplier transfers.",
          status: "Active",
          lastAction: "[SIMULATED] Detected Medical Kits below 300-unit threshold at Metro Base.",
          confidence: "97% (Sim)"
        },
        {
          id: "agent-route",
          name: "Route Planning Agent",
          role: "Simulated Corridor Evaluation",
          responsibilities: "Assesses static corridor status (Clear, Rerouted, Restricted, Blocked) without external live routing APIs.",
          status: "Active",
          lastAction: "[SIMULATED] Assigned Ridge Road detour (RT-A1) around flooded bridge.",
          confidence: "89% (Sim)"
        },
        {
          id: "agent-delivery",
          name: "Delivery Coordination Agent",
          role: "Fleet Matching & Order Lifecycle",
          responsibilities: "Pairs available vehicles with queued relief orders and simulates dispatch/arrival status milestones.",
          status: "Standby",
          lastAction: "[SIMULATED] Queued ORD-303 pending alternate clear route.",
          confidence: "92% (Sim)"
        }
      ],
      alerts: [
        { id: "AL-1", source: "Weather Monitoring Agent", level: "critical", time: "10:28", message: "[SIMULATED ALERT] Heavy rainfall band projected over Riverbend Delta Sector 4 for next 4 hours." },
        { id: "AL-2", source: "Inventory Management Agent", level: "warning", time: "10:19", message: "[SIMULATED ALERT] Trauma & First-Aid Field Kits at Metro Logistics Base dropped below 300-unit threshold." },
        { id: "AL-3", source: "Route Planning Agent", level: "info", time: "10:05", message: "[SIMULATED ALERT] Corridor RT-A1 switched to Rerouted (Detour) for amphibious/4x4 convoys." }
      ],
      activities: [
        { time: "10:25", text: "Order ORD-303 (120 Blankets) queued for Northridge Valley Pass." },
        { time: "10:12", text: "RLV-108 loading 60 Medical Kits at East Coast Depot for ORD-302." },
        { time: "09:50", text: "RLV-104 departed with 400 Drinking Water units toward Riverbend Delta (Sim)." },
        { time: "09:20", text: "Initial Phase 1 simulated operational snapshot initialized." }
      ],
      agentLogs: [
        { time: "10:28", agent: "Weather Monitoring Agent", detail: "[SIMULATED] Published flood-zone advisory for Riverbend Delta Sector 4." },
        { time: "10:20", agent: "Inventory Management Agent", detail: "[SIMULATED] Verified 4 core supply categories across 4 depots." },
        { time: "10:14", agent: "Delivery Coordination Agent", detail: "[SIMULATED] Matched RLV-108 to ORD-302." }
      ],
      sampleTrend: [
        { day: "Day 1", dispatched: 9, delivered: 7 },
        { day: "Day 2", dispatched: 12, delivered: 10 },
        { day: "Day 3", dispatched: 15, delivered: 13 },
        { day: "Day 4", dispatched: 11, delivered: 11 },
        { day: "Day 5", dispatched: 18, delivered: 15 },
        { day: "Day 6", dispatched: 14, delivered: 13 },
        { day: "Day 7", dispatched: 16, delivered: 14 }
      ]
    };
  }

  let state = loadState();

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createInitialState();
      const parsed = JSON.parse(raw);
      if (!parsed || !Array.isArray(parsed.emergencies) || !Array.isArray(parsed.agents)) {
        return createInitialState();
      }
      return parsed;
    } catch (_err) {
      return createInitialState();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_err) {
      // Ignore storage quota errors in private browsing
    }
  }

  /* -------------------- Reusable Helpers -------------------- */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function nowTime() {
    const d = new Date();
    return d.toTimeString().slice(0, 5);
  }

  function generateId(prefix) {
    return prefix + "-" + Math.floor(1000 + Math.random() * 9000);
  }

  function showToast(message, variant) {
    const container = document.getElementById("toast-container");
    if (!container) return;
    const toast = document.createElement("div");
    toast.className = "toast " + (variant ? "toast-" + variant : "");
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(function () {
      toast.style.opacity = "0";
      toast.style.transform = "translateY(6px)";
      toast.style.transition = "all 180ms ease";
      setTimeout(function () {
        toast.remove();
      }, 200);
    }, 3200);
  }

  function statusPill(label, tone) {
    return '<span class="status-pill status-' + tone + '">' + escapeHtml(label) + "</span>";
  }

  function getSeverityTone(sev) {
    if (sev === "Critical") return "danger";
    if (sev === "High") return "warning";
    if (sev === "Moderate") return "info";
    return "success";
  }

  function getEmergencyStatusTone(st) {
    if (st === "Active") return "danger";
    if (st === "Responding") return "warning";
    return "success";
  }

  function getVehicleTone(st) {
    if (st === "Available") return "success";
    if (st === "En Route") return "info";
    if (st === "Loading") return "warning";
    if (st === "Delivered") return "purple";
    return "muted";
  }

  function getRouteTone(st) {
    if (st === "Clear") return "success";
    if (st === "Rerouted") return "info";
    if (st === "Restricted") return "warning";
    return "danger";
  }

  function getOrderTone(st) {
    if (st === "Delivered") return "success";
    if (st === "In Transit") return "info";
    if (st === "Dispatched") return "purple";
    return "warning";
  }

  function getAgentTone(st) {
    if (st === "Active") return "success";
    if (st === "Monitoring") return "info";
    if (st === "Standby") return "warning";
    return "muted";
  }

  function computeCategoryTotals() {
    const totals = {};
    CATEGORIES.forEach(function (cat) {
      totals[cat] = { quantity: 0, threshold: 0 };
    });
    state.inventory.forEach(function (item) {
      if (!totals[item.category]) {
        totals[item.category] = { quantity: 0, threshold: 0 };
      }
      totals[item.category].quantity += Number(item.quantity) || 0;
      totals[item.category].threshold += Number(item.threshold) || 0;
    });
    return totals;
  }

  function computeActiveDemand() {
    const demand = {};
    CATEGORIES.forEach(function (cat) {
      demand[cat] = 0;
    });
    state.emergencies.forEach(function (em) {
      if (em.status === "Resolved") return;
      CATEGORIES.forEach(function (cat) {
        demand[cat] += Number(em.required && em.required[cat]) || 0;
      });
    });
    return demand;
  }

  function matchesSearch(text) {
    const q = state.searchQuery.trim().toLowerCase();
    if (!q) return true;
    return String(text).toLowerCase().includes(q);
  }

  function prependActivity(text) {
    state.activities.unshift({ time: nowTime(), text: text });
    if (state.activities.length > 12) state.activities.length = 12;
  }

  function prependAlert(source, level, message) {
    state.alerts.unshift({
      id: generateId("AL"),
      source: source,
      level: level,
      time: nowTime(),
      message: message
    });
    if (state.alerts.length > 10) state.alerts.length = 10;
  }

  function appendAgentLog(agent, detail) {
    state.agentLogs.unshift({
      time: nowTime(),
      agent: agent,
      detail: detail
    });
    if (state.agentLogs.length > 16) state.agentLogs.length = 16;
  }

  /* -------------------- Navigation & Shell -------------------- */
  function navigateTo(pageId) {
    if (!PAGE_META[pageId]) return;
    state.activePage = pageId;
    saveState();

    document.querySelectorAll(".nav-item").forEach(function (btn) {
      btn.classList.toggle("active", btn.getAttribute("data-page") === pageId);
    });
    document.querySelectorAll(".page-view").forEach(function (sec) {
      sec.classList.toggle("active", sec.id === "page-" + pageId);
    });

    const titleEl = document.getElementById("page-title");
    const subEl = document.getElementById("page-subtitle");
    if (titleEl) titleEl.textContent = PAGE_META[pageId].title;
    if (subEl) subEl.textContent = PAGE_META[pageId].subtitle;

    closeMobileSidebar();
    renderAll();
  }

  function openMobileSidebar() {
    document.getElementById("sidebar").classList.add("open");
    document.getElementById("sidebar-backdrop").classList.add("open");
  }

  function closeMobileSidebar() {
    document.getElementById("sidebar").classList.remove("open");
    document.getElementById("sidebar-backdrop").classList.remove("open");
  }

  /* -------------------- Canvas Chart Renderers (Zero Dependencies) -------------------- */
  function setupCanvas(canvas) {
    if (!canvas) return null;
    const dpr = window.devicePixelRatio || 1;
    const logicalW = Number(canvas.getAttribute("width")) || 440;
    const logicalH = Number(canvas.getAttribute("height")) || 220;
    canvas.width = logicalW * dpr;
    canvas.height = logicalH * dpr;
    const ctx = canvas.getContext("2d");
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, logicalW, logicalH);
    return { ctx: ctx, w: logicalW, h: logicalH };
  }

  function drawBarComparisonChart(canvasId, labels, seriesA, seriesB, labelA, labelB) {
    const canvas = document.getElementById(canvasId);
    const setup = setupCanvas(canvas);
    if (!setup) return;
    const { ctx, w, h } = setup;

    const pad = { top: 28, right: 16, bottom: 38, left: 48 };
    const plotW = w - pad.left - pad.right;
    const plotH = h - pad.top - pad.bottom;

    const maxVal = Math.max(
      100,
      ...seriesA,
      ...(seriesB || [0])
    );

    // Grid lines
    ctx.strokeStyle = "rgba(56, 189, 248, 0.12)";
    ctx.fillStyle = "#94a3b8";
    ctx.font = "11px Inter, Segoe UI, sans-serif";
    ctx.textAlign = "right";
    for (let i = 0; i <= 4; i++) {
      const y = pad.top + (plotH * i) / 4;
      const val = Math.round(maxVal * (1 - i / 4));
      ctx.beginPath();
      ctx.moveTo(pad.left, y);
      ctx.lineTo(w - pad.right, y);
      ctx.stroke();
      ctx.fillText(String(val), pad.left - 8, y + 4);
    }

    // Legend
    ctx.textAlign = "left";
    ctx.fillStyle = "#38bdf8";
    ctx.fillRect(pad.left, 8, 10, 10);
    ctx.fillStyle = "#cbd5e1";
    ctx.fillText(labelA, pad.left + 15, 17);

    if (seriesB) {
      ctx.fillStyle = "#f59e0b";
      ctx.fillRect(pad.left + 135, 8, 10, 10);
      ctx.fillStyle = "#cbd5e1";
      ctx.fillText(labelB, pad.left + 150, 17);
    }

    // Bars
    const groupW = plotW / labels.length;
    const barW = seriesB ? Math.min(24, groupW * 0.28) : Math.min(34, groupW * 0.45);

    labels.forEach(function (lbl, idx) {
      const cx = pad.left + groupW * idx + groupW / 2;
      const hA = (seriesA[idx] / maxVal) * plotH;
      const xA = seriesB ? cx - barW - 3 : cx - barW / 2;
      const yA = pad.top + plotH - hA;

      const gradA = ctx.createLinearGradient(0, yA, 0, pad.top + plotH);
      gradA.addColorStop(0, "#38bdf8");
      gradA.addColorStop(1, "#1d4ed8");
      ctx.fillStyle = gradA;
      ctx.fillRect(xA, yA, barW, hA);

      if (seriesB) {
        const hB = (seriesB[idx] / maxVal) * plotH;
        const xB = cx + 3;
        const yB = pad.top + plotH - hB;
        ctx.fillStyle = "#f59e0b";
        ctx.fillRect(xB, yB, barW, hB);
      }

      ctx.fillStyle = "#cbd5e1";
      ctx.textAlign = "center";
      ctx.font = "11px Inter, Segoe UI, sans-serif";
      const shortLbl = lbl === "Drinking Water" ? "Water" : lbl;
      ctx.fillText(shortLbl, cx, h - 14);
    });
  }

  function drawTrendChart(canvasId, trendData) {
    const canvas = document.getElementById(canvasId);
    const setup = setupCanvas(canvas);
    if (!setup) return;
    const { ctx, w, h } = setup;

    const pad = { top: 28, right: 20, bottom: 36, left: 40 };
    const plotW = w - pad.left - pad.right;
    const plotH = h - pad.top - pad.bottom;

    const maxVal = Math.max(20, ...trendData.map(function (d) { return d.dispatched; }));

    ctx.strokeStyle = "rgba(56, 189, 248, 0.12)";
    ctx.fillStyle = "#94a3b8";
    ctx.font = "11px Inter, Segoe UI, sans-serif";
    ctx.textAlign = "right";
    for (let i = 0; i <= 4; i++) {
      const y = pad.top + (plotH * i) / 4;
      const val = Math.round(maxVal * (1 - i / 4));
      ctx.beginPath();
      ctx.moveTo(pad.left, y);
      ctx.lineTo(w - pad.right, y);
      ctx.stroke();
      ctx.fillText(String(val), pad.left - 8, y + 4);
    }

    // Legend
    ctx.textAlign = "left";
    ctx.fillStyle = "#38bdf8";
    ctx.fillRect(pad.left, 8, 12, 3);
    ctx.fillStyle = "#cbd5e1";
    ctx.fillText("Dispatched (Sim)", pad.left + 17, 13);
    ctx.fillStyle = "#10b981";
    ctx.fillRect(pad.left + 135, 8, 12, 3);
    ctx.fillStyle = "#cbd5e1";
    ctx.fillText("Delivered (Sim)", pad.left + 152, 13);

    function drawLine(key, color) {
      ctx.beginPath();
      ctx.strokeStyle = color;
      ctx.lineWidth = 2.4;
      trendData.forEach(function (d, idx) {
        const x = pad.left + (plotW * idx) / (trendData.length - 1);
        const y = pad.top + plotH - (d[key] / maxVal) * plotH;
        if (idx === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.stroke();

      trendData.forEach(function (d, idx) {
        const x = pad.left + (plotW * idx) / (trendData.length - 1);
        const y = pad.top + plotH - (d[key] / maxVal) * plotH;
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(x, y, 3.6, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    drawLine("dispatched", "#38bdf8");
    drawLine("delivered", "#10b981");

    ctx.fillStyle = "#94a3b8";
    ctx.textAlign = "center";
    trendData.forEach(function (d, idx) {
      const x = pad.left + (plotW * idx) / (trendData.length - 1);
      ctx.fillText(d.day, x, h - 12);
    });
  }

  /* -------------------- Page Renderers -------------------- */
  function updateNavBadges() {
    const activeEm = state.emergencies.filter(function (e) { return e.status !== "Resolved"; }).length;
    const pendingOrd = state.orders.filter(function (o) { return o.status !== "Delivered"; }).length;
    const emBadge = document.getElementById("nav-badge-emergencies");
    const ordBadge = document.getElementById("nav-badge-orders");
    if (emBadge) emBadge.textContent = String(activeEm);
    if (ordBadge) ordBadge.textContent = String(pendingOrd);
  }

  function renderTacticalMap() {
    const routesLayer = document.getElementById("map-routes-layer");
    const nodesLayer = document.getElementById("map-nodes-layer");
    if (!routesLayer || !nodesLayer) return;

    const depots = [
      { id: "HUB-N", label: "North Central Hub", x: 120, y: 90 },
      { id: "HUB-E", label: "East Coast Depot", x: 585, y: 112 },
      { id: "HUB-M", label: "Metro Logistics Base", x: 420, y: 145 },
      { id: "HUB-H", label: "Highland Warehouse", x: 290, y: 62 }
    ];

    // Simulated corridor lines
    const routeLines = [
      { from: depots[0], to: { x: 185, y: 215 }, color: "#38bdf8", dash: "5 4" },
      { from: depots[1], to: { x: 545, y: 195 }, color: "#f59e0b", dash: "5 4" },
      { from: depots[2], to: { x: 350, y: 92 }, color: "#ef4444", dash: "3 4" }
    ];

    routesLayer.innerHTML = routeLines
      .map(function (r) {
        return (
          '<line x1="' + r.from.x + '" y1="' + r.from.y + '" x2="' + r.to.x + '" y2="' + r.to.y +
          '" stroke="' + r.color + '" stroke-width="2" stroke-dasharray="' + r.dash + '" opacity="0.7" />'
        );
      })
      .join("");

    let nodesHtml = "";

    depots.forEach(function (hub) {
      nodesHtml +=
        '<g class="map-node" data-map-info="Depot: ' + escapeHtml(hub.label) + ' · Simulated Regional Stock Hub">' +
        '<rect x="' + (hub.x - 8) + '" y="' + (hub.y - 8) + '" width="16" height="16" rx="4" fill="#0ea5e9" stroke="#e0f2fe" stroke-width="1.5" />' +
        '<text x="' + hub.x + '" y="' + (hub.y - 13) + '" text-anchor="middle" fill="#7dd3fc" font-size="10" font-weight="600">' + escapeHtml(hub.label) + "</text>" +
        "</g>";
    });

    state.emergencies.forEach(function (em, idx) {
      if (em.status === "Resolved") return;
      const cx = (em.coords && em.coords.x) || (160 + (idx * 115) % 420);
      const cy = (em.coords && em.coords.y) || (140 + (idx * 45) % 140);
      nodesHtml +=
        '<g class="map-node" data-map-info="' + escapeHtml(em.id + " · " + em.location + " (" + em.type + ", " + em.severity + ") — " + em.status) + '">' +
        '<circle cx="' + cx + '" cy="' + cy + '" r="24" fill="url(#floodZoneGrad)" />' +
        '<circle cx="' + cx + '" cy="' + cy + '" r="7" fill="#ef4444" stroke="#fee2e2" stroke-width="1.6" />' +
        '<text x="' + cx + '" y="' + (cy + 18) + '" text-anchor="middle" fill="#fca5a5" font-size="10" font-weight="700">' + escapeHtml(em.id) + "</text>" +
        "</g>";
    });

    state.vehicles.forEach(function (v, idx) {
      if (v.status === "Maintenance") return;
      const vx = (v.coords && v.coords.x) || (150 + idx * 90);
      const vy = (v.coords && v.coords.y) || 175;
      nodesHtml +=
        '<g class="map-node" data-map-info="Vehicle ' + escapeHtml(v.id + " (" + v.type + ") · " + v.location + " · Status: " + v.status) + '">' +
        '<circle cx="' + vx + '" cy="' + vy + '" r="5.5" fill="#10b981" stroke="#d1fae5" stroke-width="1.4" />' +
        '<text x="' + (vx + 9) + '" y="' + (vy + 3) + '" fill="#6ee7b7" font-size="9.5" font-weight="600">' + escapeHtml(v.id) + "</text>" +
        "</g>";
    });

    nodesLayer.innerHTML = nodesHtml;
  }

  function renderOverview() {
    const activeEmergencies = state.emergencies.filter(function (e) { return e.status !== "Resolved"; });
    const criticalCount = activeEmergencies.filter(function (e) { return e.severity === "Critical"; }).length;
    const catTotals = computeCategoryTotals();
    let totalSupplies = 0;
    let lowCategories = 0;
    CATEGORIES.forEach(function (cat) {
      totalSupplies += catTotals[cat].quantity;
      if (catTotals[cat].quantity < catTotals[cat].threshold) lowCategories++;
    });

    const pendingOrders = state.orders.filter(function (o) { return o.status !== "Delivered"; });
    const inTransitCount = state.orders.filter(function (o) { return o.status === "In Transit"; }).length;
    const availableVehicles = state.vehicles.filter(function (v) { return v.status === "Available"; });

    document.getElementById("kpi-active-emergencies").textContent = String(activeEmergencies.length);
    document.getElementById("kpi-critical-count").textContent = String(criticalCount);
    document.getElementById("kpi-available-supplies").textContent = totalSupplies.toLocaleString();
    document.getElementById("kpi-low-stock-count").textContent = String(lowCategories);
    document.getElementById("kpi-pending-deliveries").textContent = String(pendingOrders.length);
    document.getElementById("kpi-in-transit-count").textContent = String(inTransitCount);
    document.getElementById("kpi-available-vehicles").textContent = String(availableVehicles.length);
    document.getElementById("kpi-total-vehicles").textContent = String(state.vehicles.length);

    renderTacticalMap();

    // Simulated Alerts Feed
    const alertsEl = document.getElementById("overview-alerts-feed");
    alertsEl.innerHTML = state.alerts
      .map(function (al) {
        const cls = al.level === "critical" ? "alert-critical" : al.level === "warning" ? "alert-warning" : "";
        return (
          '<div class="alert-item ' + cls + '">' +
          '<div class="alert-top"><span class="alert-source">' + escapeHtml(al.source) + '</span><span class="alert-time">' + escapeHtml(al.time) + "</span></div>" +
          '<p class="alert-msg">' + escapeHtml(al.message) + "</p>" +
          "</div>"
        );
      })
      .join("");

    // Inventory Overview Chart & Mini Bars
    const demand = computeActiveDemand();
    drawBarComparisonChart(
      "overview-inventory-chart",
      CATEGORIES,
      CATEGORIES.map(function (c) { return catTotals[c].quantity; }),
      CATEGORIES.map(function (c) { return demand[c]; }),
      "In Stock",
      "Active Demand"
    );

    const miniBarsEl = document.getElementById("overview-inventory-bars");
    miniBarsEl.innerHTML = CATEGORIES.map(function (cat) {
      const qty = catTotals[cat].quantity;
      const thr = Math.max(1, catTotals[cat].threshold);
      const pct = Math.min(100, Math.round((qty / (thr * 2)) * 100));
      return (
        '<div class="mini-bar-card">' +
        '<div class="mini-bar-top"><span>' + escapeHtml(cat) + '</span><strong class="mono">' + qty.toLocaleString() + "</strong></div>" +
        '<div class="progress-track"><div class="progress-fill" style="width:' + pct + '%"></div></div>' +
        "</div>"
      );
    }).join("");

    // Delivery Activities
    const actEl = document.getElementById("overview-delivery-activities");
    actEl.innerHTML = state.activities
      .slice(0, 6)
      .map(function (act) {
        return (
          '<div class="activity-item">' +
          '<span class="activity-dot"></span>' +
          '<div><div class="mono" style="color:#7dd3fc;font-size:11px">' + escapeHtml(act.time) + "</div>" +
          '<div style="font-size:12.5px">' + escapeHtml(act.text) + "</div></div>" +
          "</div>"
        );
      })
      .join("");

    // Recent Emergency Reports Table
    const emBody = document.getElementById("overview-emergencies-tbody");
    const filteredEm = state.emergencies.filter(function (em) {
      return matchesSearch(em.id + " " + em.location + " " + em.type + " " + em.severity);
    });
    emBody.innerHTML = filteredEm
      .slice(0, 5)
      .map(function (em) {
        const reqSummary =
          "Food " + em.required.Food + ", Water " + em.required["Drinking Water"] +
          ", Med " + em.required["Medical Kits"] + ", Blankets " + em.required.Blankets;
        return (
          "<tr>" +
          '<td class="mono">' + escapeHtml(em.id) + "</td>" +
          "<td><strong>" + escapeHtml(em.location) + "</strong></td>" +
          "<td>" + escapeHtml(em.type) + "</td>" +
          "<td>" + statusPill(em.severity, getSeverityTone(em.severity)) + "</td>" +
          '<td class="sub-cell">' + escapeHtml(reqSummary) + "</td>" +
          "<td>" + statusPill(em.status, getEmergencyStatusTone(em.status)) + "</td>" +
          '<td><button class="btn btn-ghost btn-xs" data-action="dispatch-for-em" data-id="' + escapeHtml(em.id) + '">Create Order</button></td>' +
          "</tr>"
        );
      })
      .join("") || '<tr><td colspan="7" class="sub-cell">No matching emergencies found.</td></tr>';
  }

  function renderEmergencies() {
    const sevFilter = document.getElementById("em-filter-severity").value;
    const statusFilter = document.getElementById("em-filter-status").value;
    const tbody = document.getElementById("emergencies-tbody");

    const rows = state.emergencies.filter(function (em) {
      if (sevFilter !== "all" && em.severity !== sevFilter) return false;
      if (statusFilter !== "all" && em.status !== statusFilter) return false;
      return matchesSearch(em.id + " " + em.location + " " + em.type + " " + em.notes);
    });

    tbody.innerHTML = rows
      .map(function (em) {
        const req = em.required || {};
        const reqSummaryHtml =
          "<div>Food Packs: <strong>" + (Number(req.Food) || 0) + "</strong> · Drinking Water: <strong>" + (Number(req["Drinking Water"]) || 0) + "</strong></div>" +
          "<div>Medical Kits: <strong>" + (Number(req["Medical Kits"]) || 0) + "</strong> · Blankets: <strong>" + (Number(req.Blankets) || 0) + "</strong></div>";
        const nextBtnLabel = em.status === "Resolved" ? "Reopen" : "Resolve";
        return (
          "<tr>" +
          '<td class="mono">' + escapeHtml(em.id) + '<div class="sub-cell">' + escapeHtml(em.reportedAt) + "</div></td>" +
          "<td><strong>" + escapeHtml(em.location) + '</strong><div class="sub-cell">' + escapeHtml(em.notes || "No notes") + "</div></td>" +
          "<td>" + escapeHtml(em.type) + "</td>" +
          "<td>" + statusPill(em.severity, getSeverityTone(em.severity)) + "</td>" +
          '<td class="sub-cell">' + reqSummaryHtml + "</td>" +
          "<td>" + statusPill(em.status, getEmergencyStatusTone(em.status)) + "</td>" +
          '<td><div class="action-row">' +
          '<button class="btn btn-ghost btn-xs" data-action="dispatch-for-em" data-id="' + escapeHtml(em.id) + '">Order</button>' +
          '<button class="btn btn-ghost btn-xs" data-action="toggle-em-status" data-id="' + escapeHtml(em.id) + '">' + nextBtnLabel + "</button>" +
          '<button class="btn btn-danger-ghost btn-xs" data-action="delete-em" data-id="' + escapeHtml(em.id) + '">Remove</button>' +
          "</div></td>" +
          "</tr>"
        );
      })
      .join("") || '<tr><td colspan="7" class="sub-cell">No emergency incidents match the selected filters.</td></tr>';
  }

  function renderInventory() {
    const catTotals = computeCategoryTotals();
    const cardsEl = document.getElementById("inventory-category-cards");
    cardsEl.innerHTML = CATEGORIES.map(function (cat) {
      const qty = catTotals[cat].quantity;
      const thr = catTotals[cat].threshold;
      const isLow = qty < thr;
      return (
        '<div class="cat-card">' +
        '<div class="cat-card-title">' + escapeHtml(cat) + "</div>" +
        '<div class="cat-card-qty">' + qty.toLocaleString() + "</div>" +
        statusPill(isLow ? "Below Threshold (" + thr + ")" : "Healthy Stock", isLow ? "warning" : "success") +
        "</div>"
      );
    }).join("");

    const filterCat = document.getElementById("inv-filter-category").value;
    const tbody = document.getElementById("inventory-tbody");
    const rows = state.inventory.filter(function (item) {
      if (filterCat !== "all" && item.category !== filterCat) return false;
      return matchesSearch(item.id + " " + item.name + " " + item.category + " " + item.depot);
    });

    tbody.innerHTML = rows
      .map(function (item) {
        const isCritical = item.quantity < item.threshold * 0.6;
        const isLow = item.quantity < item.threshold;
        const stLabel = isCritical ? "Critical Low" : isLow ? "Low Stock" : "Optimal";
        const stTone = isCritical ? "danger" : isLow ? "warning" : "success";
        return (
          "<tr>" +
          '<td class="mono">' + escapeHtml(item.id) + "</td>" +
          "<td>" + escapeHtml(item.category) + "</td>" +
          "<td><strong>" + escapeHtml(item.name) + '</strong><div class="sub-cell">Min threshold: ' + item.threshold + "</div></td>" +
          "<td>" + escapeHtml(item.depot) + "</td>" +
          '<td class="mono"><strong>' + item.quantity.toLocaleString() + "</strong> " + escapeHtml(item.unit) + "</td>" +
          "<td>" + statusPill(stLabel, stTone) + "</td>" +
          '<td><div class="action-row">' +
          '<button class="btn btn-ghost btn-xs" data-action="adjust-stock" data-id="' + escapeHtml(item.id) + '" data-delta="100">+100</button>' +
          '<button class="btn btn-ghost btn-xs" data-action="adjust-stock" data-id="' + escapeHtml(item.id) + '" data-delta="-50">-50</button>' +
          "</div></td>" +
          "</tr>"
        );
      })
      .join("") || '<tr><td colspan="7" class="sub-cell">No inventory batches match your filter.</td></tr>';
  }

  function renderSuppliers() {
    const filterCat = document.getElementById("sup-filter-category").value;
    const grid = document.getElementById("suppliers-grid");
    const rows = state.suppliers.filter(function (s) {
      if (filterCat !== "all" && s.category !== filterCat) return false;
      return matchesSearch(s.name + " " + s.region + " " + s.category);
    });

    grid.innerHTML = rows
      .map(function (s) {
        const tone = s.status === "Ready" ? "success" : "warning";
        return (
          '<div class="supplier-card">' +
          '<div class="supplier-head">' +
          '<div><div class="supplier-name">' + escapeHtml(s.name) + '</div><div class="sub-cell">' + escapeHtml(s.region) + "</div></div>" +
          statusPill(s.status, tone) +
          "</div>" +
          '<div class="supplier-meta">' +
          "<span>Supply: <strong>" + escapeHtml(s.category) + "</strong></span>" +
          '<span>Available: <strong class="mono">' + s.availableQty.toLocaleString() + "</strong></span>" +
          "<span>Sim. Lead: <strong>" + escapeHtml(s.leadTime) + "</strong></span>" +
          "</div>" +
          '<button class="btn btn-ghost btn-sm" data-action="request-transfer" data-id="' + escapeHtml(s.id) + '">Request Transfer (+250 units)</button>' +
          "</div>"
        );
      })
      .join("") || '<p class="sub-cell">No regional suppliers match your filter.</p>';
  }

  function renderVehicles() {
    const filterSt = document.getElementById("veh-filter-status").value;
    const tbody = document.getElementById("vehicles-tbody");
    const rows = state.vehicles.filter(function (v) {
      if (filterSt !== "all" && v.status !== filterSt) return false;
      return matchesSearch(v.id + " " + v.type + " " + v.location + " " + v.cargo);
    });

    tbody.innerHTML = rows
      .map(function (v) {
        return (
          "<tr>" +
          '<td class="mono"><strong>' + escapeHtml(v.id) + "</strong></td>" +
          "<td>" + escapeHtml(v.type) + "</td>" +
          "<td>" + escapeHtml(v.location) + "</td>" +
          '<td class="mono">' + escapeHtml(v.capacity) + "</td>" +
          '<td class="sub-cell">' + escapeHtml(v.cargo) + "</td>" +
          "<td>" + statusPill(v.status, getVehicleTone(v.status)) + "</td>" +
          '<td><div class="action-row">' +
          '<button class="btn btn-ghost btn-xs" data-action="cycle-vehicle" data-id="' + escapeHtml(v.id) + '">Simulate Next State</button>' +
          "</div></td>" +
          "</tr>"
        );
      })
      .join("") || '<tr><td colspan="7" class="sub-cell">No vehicles match your filter.</td></tr>';
  }

  function renderRoutes() {
    const filterSt = document.getElementById("rt-filter-status").value;
    const tbody = document.getElementById("routes-tbody");
    const rows = state.routes.filter(function (r) {
      if (filterSt !== "all" && r.status !== filterSt) return false;
      return matchesSearch(r.id + " " + r.origin + " " + r.destination + " " + r.advisory);
    });

    tbody.innerHTML = rows
      .map(function (r) {
        return (
          "<tr>" +
          '<td class="mono"><strong>' + escapeHtml(r.id) + "</strong></td>" +
          "<td>" + escapeHtml(r.origin) + "</td>" +
          "<td>" + escapeHtml(r.destination) + "</td>" +
          '<td class="mono">' + r.distanceKm + " km · " + escapeHtml(r.eta) + "</td>" +
          "<td>" + statusPill(r.status, getRouteTone(r.status)) + "</td>" +
          '<td class="sub-cell">' + escapeHtml(r.advisory) + "</td>" +
          '<td><button class="btn btn-ghost btn-xs" data-action="cycle-route" data-id="' + escapeHtml(r.id) + '">Simulate Condition</button></td>' +
          "</tr>"
        );
      })
      .join("") || '<tr><td colspan="7" class="sub-cell">No routes match your filter.</td></tr>';
  }

  function renderAgents() {
    const grid = document.getElementById("agents-grid");
    grid.innerHTML = state.agents
      .map(function (ag) {
        const isActive = ag.status === "Active" || ag.status === "Monitoring";
        const toggleLabel = ag.status === "Paused" ? "Activate" : "Pause";
        return (
          '<article class="agent-card ' + (isActive ? "is-active" : "") + '">' +
          '<div class="agent-head">' +
          '<div><h3 class="agent-title">' + escapeHtml(ag.name) + '</h3><div class="agent-role">' + escapeHtml(ag.role) + "</div></div>" +
          statusPill(ag.status, getAgentTone(ag.status)) +
          "</div>" +
          '<p class="agent-desc">' + escapeHtml(ag.responsibilities) + "</p>" +
          '<div class="agent-telemetry">' +
          '<div><strong>Simulated Confidence:</strong> <span class="mono">' + escapeHtml(ag.confidence) + "</span></div>" +
          '<div><strong>Last Sim. Output:</strong> ' + escapeHtml(ag.lastAction) + "</div>" +
          "</div>" +
          '<div class="agent-actions">' +
          '<button class="btn btn-primary btn-xs" data-action="run-agent" data-id="' + escapeHtml(ag.id) + '">Run Sim. Check</button>' +
          '<button class="btn btn-ghost btn-xs" data-action="toggle-agent" data-id="' + escapeHtml(ag.id) + '">' + toggleLabel + "</button>" +
          "</div>" +
          "</article>"
        );
      })
      .join("");

    const logsEl = document.getElementById("agent-logs-list");
    logsEl.innerHTML = state.agentLogs
      .map(function (log) {
        return (
          '<div class="agent-log-row">' +
          '<span class="mono" style="color:#7dd3fc">' + escapeHtml(log.time) + "</span>" +
          "<strong>" + escapeHtml(log.agent) + ":</strong>" +
          "<span>" + escapeHtml(log.detail) + "</span>" +
          "</div>"
        );
      })
      .join("") || '<p class="sub-cell">No simulated swarm logs yet. Click "Run Simulated Swarm Cycle" above.</p>';
  }

  function populateOrderFormOptions() {
    const emSelect = document.getElementById("ord-emergency");
    const vehSelect = document.getElementById("ord-vehicle");
    const rtSelect = document.getElementById("ord-route");
    if (!emSelect || !vehSelect || !rtSelect) return;

    const prevEm = emSelect.value;
    const prevVeh = vehSelect.value;
    const prevRt = rtSelect.value;

    const activeEms = state.emergencies.filter(function (e) { return e.status !== "Resolved"; });
    const resolvedEms = state.emergencies.filter(function (e) { return e.status === "Resolved"; });
    const orderedEms = activeEms.concat(resolvedEms);
    emSelect.innerHTML = orderedEms
      .map(function (e) {
        const statusTag = e.status === "Resolved" ? " [Resolved]" : "";
        return '<option value="' + escapeHtml(e.id) + '">' + escapeHtml(e.id + " – " + e.location + " (" + e.severity + ")" + statusTag) + "</option>";
      })
      .join("");

    vehSelect.innerHTML = state.vehicles
      .filter(function (v) { return v.status !== "Maintenance"; })
      .map(function (v) {
        return '<option value="' + escapeHtml(v.id) + '">' + escapeHtml(v.id + " · " + v.type + " [" + v.status + "]") + "</option>";
      })
      .join("");

    rtSelect.innerHTML = state.routes
      .map(function (r) {
        return '<option value="' + escapeHtml(r.id) + '">' + escapeHtml(r.id + " · " + r.origin + " → " + r.destination + " (" + r.status + ")") + "</option>";
      })
      .join("");

    if (prevEm && emSelect.querySelector('option[value="' + prevEm + '"]')) emSelect.value = prevEm;
    if (prevVeh && vehSelect.querySelector('option[value="' + prevVeh + '"]')) vehSelect.value = prevVeh;
    if (prevRt && rtSelect.querySelector('option[value="' + prevRt + '"]')) rtSelect.value = prevRt;
  }

  function renderOrders() {
    populateOrderFormOptions();
    const filterSt = document.getElementById("ord-filter-status").value;
    const tbody = document.getElementById("orders-tbody");

    const rows = state.orders.filter(function (o) {
      if (filterSt !== "all" && o.status !== filterSt) return false;
      return matchesSearch(o.id + " " + o.destination + " " + o.category + " " + o.vehicleId);
    });

    tbody.innerHTML = rows
      .map(function (o) {
        let nextLabel = "";
        if (o.status === "Pending") nextLabel = "Dispatch";
        else if (o.status === "Dispatched") nextLabel = "Mark In Transit";
        else if (o.status === "In Transit") nextLabel = "Confirm Delivery";

        return (
          "<tr>" +
          '<td class="mono"><strong>' + escapeHtml(o.id) + '</strong><div class="sub-cell">' + escapeHtml(o.createdAt) + "</div></td>" +
          "<td><strong>" + escapeHtml(o.destination) + '</strong><div class="sub-cell">Ref: ' + escapeHtml(o.emergencyId) + "</div></td>" +
          '<td>' + escapeHtml(o.category) + ' <strong class="mono">×' + o.quantity + "</strong></td>" +
          '<td class="mono">' + escapeHtml(o.vehicleId) + "</td>" +
          '<td class="mono">' + escapeHtml(o.routeId) + "</td>" +
          "<td>" + statusPill(o.status, getOrderTone(o.status)) + "</td>" +
          "<td>" +
          (nextLabel
            ? '<button class="btn btn-ghost btn-xs" data-action="advance-order" data-id="' + escapeHtml(o.id) + '">' + nextLabel + "</button>"
            : '<span class="sub-cell">Completed</span>') +
          "</td>" +
          "</tr>"
        );
      })
      .join("") || '<tr><td colspan="7" class="sub-cell">No relief orders match your filter.</td></tr>';
  }

  function renderReports() {
    const totalOrders = state.orders.length;
    const deliveredOrders = state.orders.filter(function (o) { return o.status === "Delivered"; }).length;
    const fulfillmentRate = totalOrders ? Math.round((deliveredOrders / totalOrders) * 100) : 0;
    const unitsDispatched = state.orders.reduce(function (sum, o) { return sum + Number(o.quantity || 0); }, 0);
    const activeVeh = state.vehicles.filter(function (v) { return v.status === "En Route" || v.status === "Loading"; }).length;
    const utilPct = state.vehicles.length ? Math.round((activeVeh / state.vehicles.length) * 100) : 0;
    const clearRoutes = state.routes.filter(function (r) { return r.status === "Clear" || r.status === "Rerouted"; }).length;

    const kpiGrid = document.getElementById("reports-kpi-grid");
    kpiGrid.innerHTML = [
      { label: "Order Completion (Sim)", value: fulfillmentRate + "%", meta: deliveredOrders + " of " + totalOrders + " orders delivered", cls: "kpi-emerald" },
      { label: "Total Units Allocated", value: unitsDispatched.toLocaleString(), meta: "Across active & completed orders", cls: "kpi-blue" },
      { label: "Fleet Utilization (Sim)", value: utilPct + "%", meta: activeVeh + " units actively engaged", cls: "kpi-amber" },
      { label: "Passable Corridors", value: clearRoutes + "/" + state.routes.length, meta: "Clear or rerouted corridors", cls: "kpi-danger" }
    ]
      .map(function (k) {
        return (
          '<article class="kpi-card ' + k.cls + '">' +
          '<div class="kpi-header"><span class="kpi-label">' + escapeHtml(k.label) + "</span></div>" +
          '<div class="kpi-value">' + escapeHtml(k.value) + "</div>" +
          '<div class="kpi-meta">' + escapeHtml(k.meta) + "</div>" +
          "</article>"
        );
      })
      .join("");

    const catTotals = computeCategoryTotals();
    const demand = computeActiveDemand();

    drawBarComparisonChart(
      "reports-supply-chart",
      CATEGORIES,
      CATEGORIES.map(function (c) { return catTotals[c].quantity; }),
      CATEGORIES.map(function (c) { return demand[c]; }),
      "In Stock",
      "Active Demand"
    );

    drawTrendChart("reports-trend-chart", state.sampleTrend);

    const tbody = document.getElementById("reports-summary-tbody");
    tbody.innerHTML = CATEGORIES.map(function (cat) {
      const stock = catTotals[cat].quantity;
      const dem = demand[cat];
      const net = stock - dem;
      const ratio = dem > 0 ? Math.round((stock / dem) * 100) : 100;
      const ready = net >= 0 ? statusPill("Sufficient", "success") : statusPill("Deficit", "danger");
      return (
        "<tr>" +
        "<td><strong>" + escapeHtml(cat) + "</strong></td>" +
        '<td class="mono">' + stock.toLocaleString() + "</td>" +
        '<td class="mono">' + dem.toLocaleString() + "</td>" +
        '<td class="mono">' + (net >= 0 ? "+" : "") + net.toLocaleString() + "</td>" +
        '<td class="mono">' + ratio + "%</td>" +
        "<td>" + ready + "</td>" +
        "</tr>"
      );
    }).join("");
  }

  function renderAll() {
    updateNavBadges();
    const page = state.activePage;
    if (page === "overview") renderOverview();
    else if (page === "emergencies") renderEmergencies();
    else if (page === "inventory") renderInventory();
    else if (page === "suppliers") renderSuppliers();
    else if (page === "vehicles") renderVehicles();
    else if (page === "routes") renderRoutes();
    else if (page === "agents") renderAgents();
    else if (page === "orders") renderOrders();
    else if (page === "reports") renderReports();
  }

  /* -------------------- Business Actions & Form Handlers -------------------- */
  function handleEmergencySubmit(e) {
    e.preventDefault();
    const location = document.getElementById("em-location").value.trim();
    const type = document.getElementById("em-type").value;
    const severity = document.getElementById("em-severity").value;
    const notes = document.getElementById("em-notes").value.trim();
    const required = {
      Food: Math.max(0, Number(document.getElementById("em-req-food").value) || 0),
      "Drinking Water": Math.max(0, Number(document.getElementById("em-req-water").value) || 0),
      "Medical Kits": Math.max(0, Number(document.getElementById("em-req-medical").value) || 0),
      Blankets: Math.max(0, Number(document.getElementById("em-req-blankets").value) || 0)
    };

    if (!location) return;

    const newEm = {
      id: generateId("EM"),
      location: location,
      type: type,
      severity: severity,
      required: required,
      status: "Active",
      notes: notes || "Reported via Emergency Management console.",
      coords: {
        x: 130 + Math.floor(Math.random() * 440),
        y: 90 + Math.floor(Math.random() * 190)
      },
      reportedAt: nowTime()
    };

    state.emergencies.unshift(newEm);
    prependAlert(
      "Emergency Coordinator Agent",
      severity === "Critical" ? "critical" : "warning",
      "[SIMULATED ALERT] New " + severity + " " + type + " logged at " + location + " (" + newEm.id + ")."
    );
    prependActivity("Logged " + newEm.id + " (" + type + ") at " + location + ".");
    saveState();

    // Ensure registry filters do not hide the newly submitted incident
    const sevFilterEl = document.getElementById("em-filter-severity");
    const statusFilterEl = document.getElementById("em-filter-status");
    if (sevFilterEl && sevFilterEl.value !== "all" && sevFilterEl.value !== severity) {
      sevFilterEl.value = "all";
    }
    if (statusFilterEl && statusFilterEl.value !== "all" && statusFilterEl.value !== "Active") {
      statusFilterEl.value = "all";
    }

    e.target.reset();
    document.getElementById("em-req-food").value = "250";
    document.getElementById("em-req-water").value = "600";
    document.getElementById("em-req-medical").value = "80";
    document.getElementById("em-req-blankets").value = "150";
    renderAll();
    showToast("Emergency " + newEm.id + " logged at top of Emergency Incident Registry.", "success");
  }

  function handleInventorySubmit(e) {
    e.preventDefault();
    const category = document.getElementById("inv-category").value;
    const name = document.getElementById("inv-item-name").value.trim();
    const quantity = Math.max(1, Number(document.getElementById("inv-quantity").value) || 0);
    const unit = document.getElementById("inv-unit").value.trim() || "units";
    const depot = document.getElementById("inv-hub").value;
    const threshold = Math.max(10, Number(document.getElementById("inv-threshold").value) || 200);

    if (!name) return;

    const existing = state.inventory.find(function (item) {
      return item.category === category && item.depot === depot && item.name.toLowerCase() === name.toLowerCase();
    });

    if (existing) {
      existing.quantity += quantity;
      showToast("Restocked " + existing.name + " (+" + quantity + ").", "success");
    } else {
      state.inventory.unshift({
        id: generateId("SKU"),
        category: category,
        name: name,
        depot: depot,
        quantity: quantity,
        unit: unit,
        threshold: threshold
      });
      showToast("Added new batch: " + name + " (" + quantity + " " + unit + ").", "success");
    }

    prependActivity("Inventory updated: +" + quantity + " " + category + " at " + depot + ".");
    saveState();
    e.target.reset();
    document.getElementById("inv-quantity").value = "200";
    document.getElementById("inv-unit").value = "packs";
    document.getElementById("inv-threshold").value = "300";
    renderAll();
  }

  function handleSupplierSubmit(e) {
    e.preventDefault();
    const name = document.getElementById("sup-name").value.trim();
    const region = document.getElementById("sup-region").value.trim();
    const category = document.getElementById("sup-category").value;
    const availableQty = Math.max(50, Number(document.getElementById("sup-capacity").value) || 500);
    const leadTime = document.getElementById("sup-lead").value.trim() || "3.0 hrs";

    if (!name || !region) return;

    state.suppliers.unshift({
      id: generateId("SUP"),
      name: name,
      region: region,
      category: category,
      availableQty: availableQty,
      leadTime: leadTime,
      status: "Ready"
    });
    prependActivity("Registered simulated regional supplier: " + name + " (" + region + ").");
    saveState();
    e.target.reset();
    document.getElementById("sup-capacity").value = "500";
    document.getElementById("sup-lead").value = "3.5 hrs";
    renderAll();
    showToast("Supplier " + name + " added.", "success");
  }

  function handleVehicleSubmit(e) {
    e.preventDefault();
    const id = document.getElementById("veh-id").value.trim().toUpperCase();
    const type = document.getElementById("veh-type").value;
    const location = document.getElementById("veh-location").value.trim();
    const capacity = document.getElementById("veh-capacity").value.trim();
    const status = document.getElementById("veh-status").value;

    if (!id || !location) return;
    if (state.vehicles.some(function (v) { return v.id === id; })) {
      showToast("Vehicle ID " + id + " already exists.", "warning");
      return;
    }

    state.vehicles.unshift({
      id: id,
      type: type,
      location: location,
      capacity: capacity || "4,000 kg",
      cargo: status === "Available" ? "Standby" : "Assigned (Sim)",
      status: status,
      coords: { x: 150 + Math.floor(Math.random() * 400), y: 90 + Math.floor(Math.random() * 170) }
    });
    prependActivity("Fleet unit " + id + " (" + type + ") registered at " + location + ".");
    saveState();
    e.target.reset();
    document.getElementById("veh-capacity").value = "4,500 kg";
    renderAll();
    showToast("Vehicle " + id + " added to fleet telemetry.", "success");
  }

  function handleRouteSubmit(e) {
    e.preventDefault();
    const origin = document.getElementById("rt-origin").value;
    const destination = document.getElementById("rt-destination").value.trim();
    const status = document.getElementById("rt-status").value;
    const distanceKm = Math.max(5, Number(document.getElementById("rt-distance").value) || 35);
    const advisory = document.getElementById("rt-advisory").value.trim() || "Simulated corridor evaluation.";

    if (!destination) return;

    const etaMins = Math.round((distanceKm / (status === "Clear" ? 50 : status === "Rerouted" ? 32 : 22)) * 60);
    const etaStr = Math.floor(etaMins / 60) + "h " + (etaMins % 60) + "m (Sim)";

    const newRoute = {
      id: generateId("RT"),
      origin: origin,
      destination: destination,
      distanceKm: distanceKm,
      eta: etaStr,
      status: status,
      advisory: advisory
    };

    state.routes.unshift(newRoute);
    if (status === "Blocked / Flooded") {
      prependAlert("Route Planning Agent", "warning", "[SIMULATED ALERT] Corridor " + newRoute.id + " (" + origin + " → " + destination + ") marked Blocked / Flooded.");
    }
    saveState();
    e.target.reset();
    document.getElementById("rt-distance").value = "48";
    renderAll();
    showToast("Simulated route " + newRoute.id + " added.", "success");
  }

  function handleOrderSubmit(e) {
    e.preventDefault();
    const emergencyId = document.getElementById("ord-emergency").value;
    const category = document.getElementById("ord-category").value;
    const quantity = Math.max(1, Number(document.getElementById("ord-qty").value) || 0);
    const vehicleId = document.getElementById("ord-vehicle").value;
    const routeId = document.getElementById("ord-route").value;

    const em = state.emergencies.find(function (item) { return item.id === emergencyId; });
    const veh = state.vehicles.find(function (v) { return v.id === vehicleId; });
    if (!em || !veh) {
      showToast("Please select a valid emergency and vehicle.", "warning");
      return;
    }

    // Deduct from matching inventory batches (simulated allocation)
    const matchingBatches = state.inventory.filter(function (i) { return i.category === category; });
    const totalCatStock = matchingBatches.reduce(function (acc, i) { return acc + i.quantity; }, 0);
    if (totalCatStock < quantity) {
      showToast("Insufficient " + category + " in inventory (" + totalCatStock + " available).", "danger");
      return;
    }

    let remaining = quantity;
    matchingBatches.forEach(function (batch) {
      if (remaining <= 0) return;
      const take = Math.min(batch.quantity, remaining);
      batch.quantity -= take;
      remaining -= take;
    });

    const newOrder = {
      id: generateId("ORD"),
      emergencyId: em.id,
      destination: em.location,
      category: category,
      quantity: quantity,
      vehicleId: veh.id,
      routeId: routeId,
      status: "Pending",
      createdAt: nowTime()
    };

    state.orders.unshift(newOrder);
    if (em.status === "Active") em.status = "Responding";
    veh.status = "Loading";
    veh.cargo = newOrder.id + " · " + category;

    prependActivity("Created order " + newOrder.id + " (" + quantity + " " + category + ") via " + veh.id + ".");
    appendAgentLog("Delivery Coordination Agent", "[SIMULATED] Allocated " + newOrder.id + " to " + veh.id + " on " + routeId + ".");
    saveState();
    renderAll();
    showToast("Relief order " + newOrder.id + " queued!", "success");
  }

  function runSimulatedAgentCycle(singleAgentId) {
    const targets = singleAgentId
      ? state.agents.filter(function (a) { return a.id === singleAgentId; })
      : state.agents;

    const activeEmCount = state.emergencies.filter(function (e) { return e.status !== "Resolved"; }).length;
    const catTotals = computeCategoryTotals();
    const lowCats = CATEGORIES.filter(function (c) { return catTotals[c].quantity < catTotals[c].threshold; });
    const blockedRoutes = state.routes.filter(function (r) { return r.status === "Blocked / Flooded"; }).length;
    const pendingOrders = state.orders.filter(function (o) { return o.status === "Pending"; }).length;

    targets.forEach(function (ag) {
      if (ag.status === "Paused") return;
      if (ag.id === "agent-coord") {
        ag.lastAction = "[SIMULATED] Triaged " + activeEmCount + " active emergency zones.";
      } else if (ag.id === "agent-weather") {
        ag.lastAction = "[SIMULATED] Evaluated regional flood & storm risk flags.";
      } else if (ag.id === "agent-inventory") {
        ag.lastAction = lowCats.length
          ? "[SIMULATED] Low-stock warning for: " + lowCats.join(", ") + "."
          : "[SIMULATED] All 4 supply categories above minimum thresholds.";
      } else if (ag.id === "agent-route") {
        ag.lastAction = "[SIMULATED] Checked " + state.routes.length + " corridors (" + blockedRoutes + " blocked).";
      } else if (ag.id === "agent-delivery") {
        ag.lastAction = "[SIMULATED] Reviewed " + pendingOrders + " pending relief orders for fleet pairing.";
      }
      appendAgentLog(ag.name, ag.lastAction);
    });

    if (!singleAgentId) {
      prependAlert(
        "Emergency Coordinator Agent",
        "info",
        "[SIMULATED CYCLE] Swarm check finished across 5 simulated agents (" + activeEmCount + " active zones, " + pendingOrders + " pending orders)."
      );
    }

    saveState();
    renderAll();
    showToast(singleAgentId ? "Simulated agent check completed." : "Full simulated swarm cycle completed.", "info");
  }

  /* -------------------- Export Reports (Offline Blob Download) -------------------- */
  function downloadBlob(filename, content, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }

  function exportSummaryCsv() {
    const catTotals = computeCategoryTotals();
    const demand = computeActiveDemand();
    const lines = ["Category,InStock,ActiveDemand,NetBalance"];
    CATEGORIES.forEach(function (cat) {
      const s = catTotals[cat].quantity;
      const d = demand[cat];
      lines.push('"' + cat + '",' + s + "," + d + "," + (s - d));
    });
    downloadBlob("relieflink-simulated-report.csv", lines.join("\n"), "text/csv;charset=utf-8;");
    showToast("Exported simulated summary CSV.", "success");
  }

  function exportSnapshotJson() {
    const payload = {
      exportedAt: new Date().toISOString(),
      mode: "Phase 1 Simulated Prototype",
      emergencies: state.emergencies,
      inventory: state.inventory,
      vehicles: state.vehicles,
      routes: state.routes,
      orders: state.orders
    };
    downloadBlob("relieflink-simulated-snapshot.json", JSON.stringify(payload, null, 2), "application/json");
    showToast("Downloaded simulated JSON snapshot.", "success");
  }

  /* -------------------- Event Wiring -------------------- */
  function initEventListeners() {
    // Sidebar navigation
    document.querySelectorAll(".nav-item[data-page]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        navigateTo(btn.getAttribute("data-page"));
      });
    });

    // Quick jump buttons
    document.addEventListener("click", function (e) {
      const jumpBtn = e.target.closest(".nav-jump[data-target]");
      if (jumpBtn) {
        navigateTo(jumpBtn.getAttribute("data-target"));
        return;
      }

      const mapNode = e.target.closest(".map-node[data-map-info]");
      if (mapNode) {
        const inspector = document.getElementById("map-inspector");
        if (inspector) {
          inspector.innerHTML = "<strong>Simulated Zone Inspector:</strong> " + escapeHtml(mapNode.getAttribute("data-map-info"));
        }
        return;
      }

      const actionBtn = e.target.closest("[data-action]");
      if (!actionBtn) return;
      const action = actionBtn.getAttribute("data-action");
      const id = actionBtn.getAttribute("data-id");

      if (action === "dispatch-for-em") {
        navigateTo("orders");
        const emSel = document.getElementById("ord-emergency");
        if (emSel && id) emSel.value = id;
        const em = state.emergencies.find(function (x) { return x.id === id; });
        if (em && em.required) {
          const catSel = document.getElementById("ord-category");
          const qtyInput = document.getElementById("ord-qty");
          const firstCat = CATEGORIES.find(function (c) { return (Number(em.required[c]) || 0) > 0; });
          if (catSel && firstCat) catSel.value = firstCat;
          if (qtyInput && firstCat) qtyInput.value = String(em.required[firstCat]);
        }
      } else if (action === "toggle-em-status") {
        const em = state.emergencies.find(function (x) { return x.id === id; });
        if (em) {
          em.status = em.status === "Resolved" ? "Active" : "Resolved";
          prependActivity("Incident " + em.id + " marked " + em.status + ".");
          saveState();
          renderAll();
          showToast("Incident " + em.id + " updated to " + em.status + ".", "info");
        }
      } else if (action === "delete-em") {
        state.emergencies = state.emergencies.filter(function (x) { return x.id !== id; });
        prependActivity("Removed incident " + id + " from registry.");
        saveState();
        renderAll();
        showToast("Removed incident " + id + ".", "warning");
      } else if (action === "adjust-stock") {
        const delta = Number(actionBtn.getAttribute("data-delta")) || 0;
        const item = state.inventory.find(function (x) { return x.id === id; });
        if (item) {
          item.quantity = Math.max(0, item.quantity + delta);
          saveState();
          renderAll();
          showToast(item.name + " adjusted (" + (delta > 0 ? "+" : "") + delta + ").", "info");
        }
      } else if (action === "request-transfer") {
        const sup = state.suppliers.find(function (x) { return x.id === id; });
        if (sup && sup.availableQty >= 250) {
          sup.availableQty -= 250;
          const targetBatch = state.inventory.find(function (i) { return i.category === sup.category; });
          if (targetBatch) {
            targetBatch.quantity += 250;
          } else {
            state.inventory.unshift({
              id: generateId("SKU"),
              category: sup.category,
              name: sup.category + " Transfer Batch",
              depot: "North Central Hub",
              quantity: 250,
              unit: "units",
              threshold: 300
            });
          }
          prependActivity("Simulated transfer of +250 " + sup.category + " from " + sup.name + ".");
          saveState();
          renderAll();
          showToast("Transferred +250 " + sup.category + " from " + sup.name + ".", "success");
        } else {
          showToast("Supplier batch depleted in simulation.", "warning");
        }
      } else if (action === "cycle-vehicle") {
        const veh = state.vehicles.find(function (v) { return v.id === id; });
        if (veh) {
          const cycle = ["Available", "Loading", "En Route", "Delivered", "Maintenance"];
          const next = cycle[(cycle.indexOf(veh.status) + 1) % cycle.length];
          veh.status = next;
          if (next === "Available") veh.cargo = "Standby";
          prependActivity("Vehicle " + veh.id + " simulated status changed to " + next + ".");
          saveState();
          renderAll();
          showToast(veh.id + " status: " + next, "info");
        }
      } else if (action === "cycle-route") {
        const rt = state.routes.find(function (r) { return r.id === id; });
        if (rt) {
          const cycle = ["Clear", "Rerouted", "Restricted", "Blocked / Flooded"];
          rt.status = cycle[(cycle.indexOf(rt.status) + 1) % cycle.length];
          if (rt.status === "Blocked / Flooded") {
            prependAlert("Route Planning Agent", "warning", "[SIMULATED ALERT] Route " + rt.id + " marked Blocked / Flooded.");
          }
          saveState();
          renderAll();
          showToast("Route " + rt.id + " simulated status: " + rt.status, "info");
        }
      } else if (action === "run-agent") {
        runSimulatedAgentCycle(id);
      } else if (action === "toggle-agent") {
        const ag = state.agents.find(function (a) { return a.id === id; });
        if (ag) {
          ag.status = ag.status === "Paused" ? "Active" : "Paused";
          saveState();
          renderAll();
          showToast(ag.name + " is now " + ag.status + ".", "info");
        }
      } else if (action === "advance-order") {
        const ord = state.orders.find(function (o) { return o.id === id; });
        if (ord) {
          const flow = ["Pending", "Dispatched", "In Transit", "Delivered"];
          const nextIdx = flow.indexOf(ord.status) + 1;
          if (nextIdx < flow.length) {
            ord.status = flow[nextIdx];
            const veh = state.vehicles.find(function (v) { return v.id === ord.vehicleId; });
            if (veh) {
              if (ord.status === "Dispatched") veh.status = "Loading";
              else if (ord.status === "In Transit") veh.status = "En Route";
              else if (ord.status === "Delivered") {
                veh.status = "Available";
                veh.cargo = "Standby";
              }
            }
            prependActivity("Order " + ord.id + " advanced to " + ord.status + ".");
            saveState();
            renderAll();
            showToast("Order " + ord.id + " → " + ord.status, "success");
          }
        }
      }
    });

    // Mobile drawer controls
    document.getElementById("sidebar-open-btn").addEventListener("click", openMobileSidebar);
    document.getElementById("sidebar-close-btn").addEventListener("click", closeMobileSidebar);
    document.getElementById("sidebar-backdrop").addEventListener("click", closeMobileSidebar);

    // Topbar buttons
    document.getElementById("quick-emergency-btn").addEventListener("click", function () {
      navigateTo("emergencies");
      const locInput = document.getElementById("em-location");
      if (locInput) locInput.focus();
    });

    document.getElementById("global-search-input").addEventListener("input", function (e) {
      state.searchQuery = e.target.value;
      renderAll();
    });

    document.getElementById("reset-demo-btn").addEventListener("click", function () {
      state = createInitialState();
      saveState();
      navigateTo("overview");
      showToast("Reset to default Phase 1 simulated sample dataset.", "info");
    });

    // Simulated alert generator
    document.getElementById("simulate-alert-btn").addEventListener("click", function () {
      const samples = [
        ["Weather Monitoring Agent", "warning", "[SIMULATED ALERT] Flash-flood watch issued for Eastport Coastal low-lying roads."],
        ["Inventory Management Agent", "warning", "[SIMULATED ALERT] Drinking Water reserves projected below 48h target at Sector 4."],
        ["Delivery Coordination Agent", "info", "[SIMULATED ALERT] Amphibious Carrier RLV-104 estimated 25 min from waypoint (Sim)."]
      ];
      const pick = samples[Math.floor(Math.random() * samples.length)];
      prependAlert(pick[0], pick[1], pick[2]);
      saveState();
      renderAll();
      showToast("Generated sample simulated alert.", "info");
    });

    // Forms
    document.getElementById("emergency-form").addEventListener("submit", handleEmergencySubmit);
    document.getElementById("inventory-form").addEventListener("submit", handleInventorySubmit);
    document.getElementById("supplier-form").addEventListener("submit", handleSupplierSubmit);
    document.getElementById("vehicle-form").addEventListener("submit", handleVehicleSubmit);
    document.getElementById("route-form").addEventListener("submit", handleRouteSubmit);
    document.getElementById("order-form").addEventListener("submit", handleOrderSubmit);

    // Filters
    ["em-filter-severity", "em-filter-status", "inv-filter-category", "sup-filter-category", "veh-filter-status", "rt-filter-status", "ord-filter-status"].forEach(function (id) {
      const el = document.getElementById(id);
      if (el) el.addEventListener("change", renderAll);
    });

    // AI Agent Toolbar
    document.getElementById("run-swarm-cycle-btn").addEventListener("click", function () {
      runSimulatedAgentCycle(null);
    });

    document.getElementById("toggle-all-agents-btn").addEventListener("click", function () {
      state.agents.forEach(function (ag) {
        if (ag.status === "Paused" || ag.status === "Standby") ag.status = "Active";
      });
      appendAgentLog("Swarm Orchestrator", "[SIMULATED] All 5 specialist agents set to active/monitoring readiness.");
      saveState();
      renderAll();
      showToast("All simulated agents activated.", "success");
    });

    document.getElementById("clear-agent-logs-btn").addEventListener("click", function () {
      state.agentLogs = [];
      saveState();
      renderAgents();
    });

    // Reports Export
    document.getElementById("export-csv-btn").addEventListener("click", exportSummaryCsv);
    document.getElementById("export-json-btn").addEventListener("click", exportSnapshotJson);
  }

  function startClock() {
    const clockEl = document.getElementById("sim-clock");
    if (!clockEl) return;
    function tick() {
      clockEl.textContent = new Date().toTimeString().slice(0, 8);
    }
    tick();
    setInterval(tick, 1000);
  }

  /* -------------------- Bootstrap -------------------- */
  document.addEventListener("DOMContentLoaded", function () {
    initEventListeners();
    startClock();
    navigateTo(state.activePage || "overview");
  });
})();
