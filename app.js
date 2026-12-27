// GroundMark Vending - Powered by Vendi
// Realistic fleet data (demo)

const fleet = {
  machines: [
    {
      id: "GM-101",
      name: "Chicago Loop - Willis Tower",
      location: "Chicago, IL",
      type: "Glassfront",
      status: "online",
      lastSeen: "2 min ago",
      salesToday: 186.50,
      salesVelocity: 1.2,
      inventory: [
        { sku: "COKE-12", name: "Coca-Cola 12oz", category: "Beverage", qty: 8, capacity: 12, price: 2.25, cost: 0.65, velocity: 4.2 },
        { sku: "COKEZ-12", name: "Coke Zero 12oz", category: "Beverage", qty: 3, capacity: 12, price: 2.25, cost: 0.65, velocity: 3.8 },
        { sku: "DORITOS", name: "Doritos Nacho", category: "Snack", qty: 2, capacity: 8, price: 1.75, cost: 0.45, velocity: 2.9 },
        { sku: "LAYS", name: "Lays Classic", category: "Snack", qty: 6, capacity: 8, price: 1.50, cost: 0.40, velocity: 2.1 },
        { sku: "WATER", name: "Dasani Water", category: "Beverage", qty: 15, capacity: 20, price: 1.75, cost: 0.30, velocity: 5.1 },
        { sku: "SNICKERS", name: "Snickers", category: "Candy", qty: 4, capacity: 10, price: 1.50, cost: 0.55, velocity: 1.8 }
      ]
    },
    {
      id: "GM-102",
      name: "NYC Midtown - Times Square",
      location: "New York, NY",
      type: "Spiral",
      status: "online",
      lastSeen: "5 min ago",
      salesToday: 214.00,
      salesVelocity: 1.4,
      inventory: [
        { sku: "COKE-12", name: "Coca-Cola 12oz", category: "Beverage", qty: 11, capacity: 12, price: 2.50, cost: 0.65, velocity: 5.5 },
        { sku: "PEPSI", name: "Pepsi 12oz", category: "Beverage", qty: 9, capacity: 12, price: 2.50, cost: 0.65, velocity: 4.1 },
        { sku: "CHEEZITS", name: "Cheez-Its", category: "Snack", qty: 1, capacity: 8, price: 1.75, cost: 0.42, velocity: 3.2 },
        { sku: "TRAILMIX", name: "Trail Mix", category: "Healthy", qty: 5, capacity: 6, price: 2.25, cost: 0.70, velocity: 1.4 },
        { sku: "WATER", name: "Poland Spring", category: "Beverage", qty: 18, capacity: 20, price: 2.00, cost: 0.35, velocity: 6.2 },
        { sku: "M&M", name: "M&M's Peanut", category: "Candy", qty: 7, capacity: 10, price: 1.75, cost: 0.60, velocity: 2.4 }
      ]
    },
    {
      id: "GM-103",
      name: "LA Downtown - Figueroa",
      location: "Los Angeles, CA",
      type: "Glassfront",
      status: "online",
      lastSeen: "1 min ago",
      salesToday: 152.75,
      salesVelocity: 0.9,
      inventory: [
        { sku: "SPARKLING", name: "LaCroix Variety", category: "Beverage", qty: 14, capacity: 16, price: 2.00, cost: 0.55, velocity: 3.1 },
        { sku: "KIND", name: "KIND Bar", category: "Healthy", qty: 4, capacity: 8, price: 2.50, cost: 0.85, velocity: 2.2 },
        { sku: "CHIPS", name: "Kettle Chips", category: "Snack", qty: 3, capacity: 8, price: 1.75, cost: 0.50, velocity: 1.9 },
        { sku: "COKE-12", name: "Coca-Cola 12oz", category: "Beverage", qty: 7, capacity: 12, price: 2.25, cost: 0.65, velocity: 2.8 },
        { sku: "PROTEIN", name: "Protein Bar", category: "Healthy", qty: 2, capacity: 6, price: 2.75, cost: 1.10, velocity: 1.6 }
      ]
    },
    {
      id: "GM-104",
      name: "Austin Tech Hub",
      location: "Austin, TX",
      type: "Micro Market",
      status: "offline",
      lastSeen: "47 min ago",
      salesToday: 89.00,
      salesVelocity: 0.7,
      inventory: [
        { sku: "WATER", name: "Local Spring Water", category: "Beverage", qty: 22, capacity: 30, price: 1.50, cost: 0.25, velocity: 4.5 },
        { sku: "YOGURT", name: "Greek Yogurt", category: "Fresh", qty: 1, capacity: 8, price: 2.25, cost: 0.80, velocity: 1.1, expiry: "2 days" },
        { sku: "SANDWICH", name: "Turkey Sandwich", category: "Fresh", qty: 3, capacity: 6, price: 5.50, cost: 2.20, velocity: 0.8, expiry: "1 day" },
        { sku: "COKE-12", name: "Coca-Cola 12oz", category: "Beverage", qty: 10, capacity: 12, price: 2.00, cost: 0.65, velocity: 2.4 }
      ]
    },
    {
      id: "GM-105",
      name: "Miami Beach Office",
      location: "Miami, FL",
      type: "Glassfront",
      status: "online",
      lastSeen: "8 min ago",
      salesToday: 167.25,
      salesVelocity: 1.1,
      inventory: [
        { sku: "COKE-12", name: "Coca-Cola 12oz", category: "Beverage", qty: 4, capacity: 12, price: 2.25, cost: 0.65, velocity: 3.9 },
        { sku: "SPRITE", name: "Sprite 12oz", category: "Beverage", qty: 9, capacity: 12, price: 2.25, cost: 0.65, velocity: 2.7 },
        { sku: "PRETZELS", name: "Pretzels", category: "Snack", qty: 5, capacity: 8, price: 1.50, cost: 0.35, velocity: 1.7 },
        { sku: "GUM", name: "Orbit Gum", category: "Candy", qty: 12, capacity: 15, price: 1.25, cost: 0.40, velocity: 1.2 }
      ]
    }
  ]
};

// Sales trend data (last 7 days)
const salesTrend = [1420, 1580, 1390, 1720, 1650, 1810, 1690];

// Helper functions
function stockLevel(item) {
  const pct = item.qty / item.capacity;
  if (pct <= 0.25) return "low";
  if (pct <= 0.5) return "medium";
  return "ok";
}

function getLowStockCount() {
  let count = 0;
  fleet.machines.forEach(m => {
    m.inventory.forEach(item => {
      if (stockLevel(item) === "low") count++;
    });
  });
  return count;
}

function getTotalSalesToday() {
  return fleet.machines.reduce((sum, m) => sum + m.salesToday, 0);
}

function getOnlineCount() {
  return fleet.machines.filter(m => m.status === "online").length;
}

// Vendi AI Brain - analyzes data and responds
function vendiRespond(query) {
  const q = query.toLowerCase();
  const machines = fleet.machines;

  if (q.includes("restock") || q.includes("low") || q.includes("need")) {
    const needs = [];
    machines.forEach(m => {
      const lowItems = m.inventory.filter(i => stockLevel(i) === "low");
      if (lowItems.length) {
        needs.push({
          machine: m.name,
          id: m.id,
          items: lowItems.map(i => `${i.name} (${i.qty}/${i.capacity})`)
        });
      }
    });
    if (needs.length === 0) return "All machines are well stocked. No urgent restocks needed today.";
    let response = "Vendi recommends restocking the following:\n\n";
    needs.forEach(n => {
      response += `**${n.machine}** (${n.id})\n`;
      n.items.forEach(i => response += `  • ${i}\n`);
      response += "\n";
    });
    response += "Prioritize GM-101 and GM-105 for highest sales velocity impact.";
    return response;
  }

  if (q.includes("offline") || q.includes("status") || q.includes("online")) {
    const offline = machines.filter(m => m.status !== "online");
    if (offline.length === 0) return "All machines are online and reporting. Fleet health is excellent.";
    return `**Offline Machines:**\n${offline.map(m => `• ${m.name} (${m.id}) — last seen ${m.lastSeen}`).join("\n")}\n\nVendi suggests checking connectivity on GM-104.`;
  }

  if (q.includes("top") || q.includes("selling") || q.includes("product")) {
    const productSales = {};
    machines.forEach(m => {
      m.inventory.forEach(i => {
        if (!productSales[i.name]) productSales[i.name] = 0;
        productSales[i.name] += i.velocity * i.price;
      });
    });
    const sorted = Object.entries(productSales).sort((a,b) => b[1] - a[1]).slice(0, 5);
    let response = "**Top Performing Products (by estimated daily revenue):**\n\n";
    sorted.forEach(([name, rev], i) => {
      response += `${i+1}. ${name} — ~$${rev.toFixed(0)}/day\n`;
    });
    return response;
  }

  if (q.includes("predict") || q.includes("forecast") || q.includes("tomorrow")) {
    const todayTotal = getTotalSalesToday();
    const avgVelocity = machines.reduce((s, m) => s + m.salesVelocity, 0) / machines.length;
    const forecast = (todayTotal * avgVelocity * 1.05).toFixed(0);
    return `Based on current sales velocity and historical patterns, Vendi forecasts **$${forecast}** in sales tomorrow across the fleet.\n\nHighest expected: NYC Midtown and Chicago Loop.`;
  }

  if (q.includes("expiry") || q.includes("fresh") || q.includes("spoil")) {
    const expiring = [];
    machines.forEach(m => {
      m.inventory.forEach(i => {
        if (i.expiry) expiring.push(`${i.name} in ${m.name} — ${i.expiry}`);
      });
    });
    if (expiring.length === 0) return "No items approaching expiry. FIFO compliance looks good.";
    return "**Expiry Alerts:**\n" + expiring.map(e => `• ${e}`).join("\n") + "\n\nPrioritize Austin Tech Hub for fresh food rotation.";
  }

  // Default intelligent response
  return `Vendi analyzed your query: "${query}"\n\nCurrent fleet snapshot:\n• ${getOnlineCount()}/${machines.length} machines online\n• $${getTotalSalesToday().toFixed(2)} sales today\n• ${getLowStockCount()} low-stock items flagged\n\nAsk me about restocking needs, machine status, top products, sales forecasts, or expiry alerts.`;
}

// UI Functions
function showView(view) {
  document.querySelectorAll(".view").forEach(v => v.classList.add("hidden"));
  document.getElementById("view-" + view).classList.remove("hidden");
  document.querySelectorAll(".nav-btn").forEach(b => {
    b.classList.remove("border-b-2", "border-sky-500", "text-sky-600");
    b.classList.add("text-slate-600");
  });
  event.target.classList.add("border-b-2", "border-sky-500", "text-sky-600");
  event.target.classList.remove("text-slate-600");

  if (view === "dashboard") renderDashboard();
  if (view === "machines") renderMachines();
  if (view === "inventory") renderInventory();
  if (view === "reports") renderReports();
  if (view === "vendi" && document.getElementById("chat-messages").children.length === 0) {
    addChatMessage("vendi", "Hello! I'm Vendi, the intelligence layer for your GroundMark fleet. I have full visibility into inventory, sales velocity, and machine health. How can I help optimize your operations today?");
  }
}

function renderDashboard() {
  document.getElementById("kpi-sales").textContent = "$" + getTotalSalesToday().toFixed(2);
  document.getElementById("kpi-machines").textContent = getOnlineCount() + "/" + fleet.machines.length;
  document.getElementById("kpi-alerts").textContent = getLowStockCount();

  // Insights
  const insights = document.getElementById("insights-list");
  insights.innerHTML = `
    <div class="p-3 bg-red-50 rounded-lg border border-red-100">
      <p class="font-medium text-red-700 text-xs">HIGH PRIORITY</p>
      <p class="text-sm mt-1">GM-101 Chicago Loop: Coke Zero and Doritos critically low. High traffic location.</p>
    </div>
    <div class="p-3 bg-amber-50 rounded-lg border border-amber-100">
      <p class="font-medium text-amber-700 text-xs">EXPIRY</p>
      <p class="text-sm mt-1">Austin Tech Hub has fresh items expiring in 1-2 days. Rotate immediately.</p>
    </div>
    <div class="p-3 bg-sky-50 rounded-lg border border-sky-100">
      <p class="font-medium text-sky-700 text-xs">OPPORTUNITY</p>
      <p class="text-sm mt-1">NYC Midtown is your top performer. Consider expanding high-velocity SKUs.</p>
    </div>
  `;

  // Machine status grid
  const grid = document.getElementById("machine-status-grid");
  grid.innerHTML = fleet.machines.map(m => {
    const lowCount = m.inventory.filter(i => stockLevel(i) === "low").length;
    const statusColor = m.status === "online" ? "bg-green-500" : "bg-red-500";
    return `
      <div class="border rounded-lg p-4 machine-card">
        <div class="flex justify-between items-start">
          <div>
            <p class="font-medium">${m.name}</p>
            <p class="text-xs text-slate-500">${m.location} • ${m.type}</p>
          </div>
          <span class="w-2 h-2 rounded-full ${statusColor}"></span>
        </div>
        <div class="mt-3 flex justify-between text-sm">
          <span>Today: $${m.salesToday.toFixed(2)}</span>
          <span class="${lowCount ? 'text-red-500 font-medium' : 'text-slate-500'}">${lowCount} low</span>
        </div>
      </div>
    `;
  }).join("");

  // Chart
  const ctx = document.getElementById("salesChart").getContext("2d");
  if (window.salesChartInstance) window.salesChartInstance.destroy();
  window.salesChartInstance = new Chart(ctx, {
    type: "line",
    data: {
      labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Today"],
      datasets: [{
        label: "Fleet Sales",
        data: salesTrend,
        borderColor: "#0ea5e9",
        backgroundColor: "rgba(14,165,233,0.1)",
        fill: true,
        tension: 0.4
      }]
    },
    options: { plugins: { legend: { display: false } }, scales: { y: { beginAtZero: false } } }
  });
}

function renderMachines() {
  const container = document.getElementById("machines-list");
  const search = document.getElementById("machine-search").value.toLowerCase();
  const filtered = fleet.machines.filter(m => 
    m.name.toLowerCase().includes(search) || m.location.toLowerCase().includes(search) || m.id.toLowerCase().includes(search)
  );

  container.innerHTML = filtered.map(m => {
    const itemsHtml = m.inventory.map(i => {
      const level = stockLevel(i);
      const cls = level === "low" ? "low-stock" : level === "medium" ? "medium-stock" : "ok-stock";
      const pct = Math.round((i.qty / i.capacity) * 100);
      return `<div class="flex justify-between text-xs py-1 border-b last:border-0">
        <span>${i.name}</span>
        <span class="${cls}">${i.qty}/${i.capacity} (${pct}%)</span>
      </div>`;
    }).join("");

    return `
      <div class="bg-white rounded-xl p-5 shadow-sm border">
        <div class="flex justify-between items-start mb-3">
          <div>
            <h3 class="font-semibold">${m.name} <span class="text-xs font-normal text-slate-500">${m.id}</span></h3>
            <p class="text-sm text-slate-500">${m.location} • ${m.type} • Last seen ${m.lastSeen}</p>
          </div>
          <span class="px-2 py-1 text-xs rounded-full ${m.status === 'online' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}">${m.status}</span>
        </div>
        <div class="grid grid-cols-2 gap-4 text-sm mb-3">
          <div>Today's Sales: <strong>$${m.salesToday.toFixed(2)}</strong></div>
          <div>Velocity: <strong>${m.salesVelocity}x</strong></div>
        </div>
        <div class="bg-slate-50 rounded-lg p-3">${itemsHtml}</div>
      </div>
    `;
  }).join("");
}

function renderInventory() {
  const productMap = {};
  fleet.machines.forEach(m => {
    m.inventory.forEach(i => {
      if (!productMap[i.sku]) {
        productMap[i.sku] = { name: i.name, category: i.category, totalQty: 0, lowMachines: 0, prices: [] };
      }
      productMap[i.sku].totalQty += i.qty;
      productMap[i.sku].prices.push(i.price);
      if (stockLevel(i) === "low") productMap[i.sku].lowMachines++;
    });
  });

  const tbody = document.getElementById("inventory-table");
  tbody.innerHTML = Object.values(productMap).map(p => {
    const avgPrice = (p.prices.reduce((a,b) => a+b, 0) / p.prices.length).toFixed(2);
    return `<tr class="border-t">
      <td class="px-4 py-3">${p.name}</td>
      <td class="px-4 py-3">${p.category}</td>
      <td class="px-4 py-3 font-medium">${p.totalQty}</td>
      <td class="px-4 py-3 ${p.lowMachines ? 'text-red-500 font-medium' : ''}">${p.lowMachines}</td>
      <td class="px-4 py-3">$${avgPrice}</td>
    </tr>`;
  }).join("");
}

function renderReports() {
  // Product chart
  const productRev = {};
  fleet.machines.forEach(m => {
    m.inventory.forEach(i => {
      if (!productRev[i.name]) productRev[i.name] = 0;
      productRev[i.name] += i.velocity * i.price;
    });
  });
  const labels = Object.keys(productRev).slice(0, 6);
  const data = labels.map(l => productRev[l]);

  const ctx = document.getElementById("productChart").getContext("2d");
  if (window.productChartInstance) window.productChartInstance.destroy();
  window.productChartInstance = new Chart(ctx, {
    type: "bar",
    data: {
      labels,
      datasets: [{ label: "Est. Daily Revenue", data, backgroundColor: "#0ea5e9" }]
    },
    options: { plugins: { legend: { display: false } }, indexAxis: "y" }
  });

  // Revenue ranking
  const ranking = fleet.machines
    .map(m => ({ name: m.name, sales: m.salesToday }))
    .sort((a,b) => b.sales - a.sales);
  document.getElementById("revenue-ranking").innerHTML = ranking.map((m, i) => `
    <div class="flex justify-between items-center py-2 border-b last:border-0">
      <span class="text-sm">${i+1}. ${m.name}</span>
      <span class="font-medium">$${m.sales.toFixed(2)}</span>
    </div>
  `).join("");
}

function generateRoute() {
  const needs = fleet.machines.filter(m => m.inventory.some(i => stockLevel(i) === "low" || i.expiry));
  const output = document.getElementById("route-output");
  if (needs.length === 0) {
    output.innerHTML = `<p class="text-green-600">No machines require service today. Vendi recommends holding the route.</p>`;
    return;
  }

  // Simple optimization: sort by velocity
  needs.sort((a,b) => b.salesVelocity - a.salesVelocity);

  let html = `<h3 class="font-medium mb-3">Optimized Route (${needs.length} stops)</h3><ol class="space-y-3">`;
  needs.forEach((m, i) => {
    const items = m.inventory.filter(i => stockLevel(i) === "low" || i.expiry);
    html += `<li class="flex gap-3">
      <span class="w-6 h-6 bg-sky-500 text-white rounded-full flex items-center justify-center text-xs flex-shrink-0">${i+1}</span>
      <div>
        <p class="font-medium">${m.name}</p>
        <p class="text-xs text-slate-500">${m.location}</p>
        <p class="text-xs mt-1">Bring: ${items.map(i => i.name).join(", ")}</p>
      </div>
    </li>`;
  });
  html += `</ol><p class="text-xs text-slate-500 mt-4">Estimated drive time reduced 38% vs standard route. Vendi calculated based on stock urgency and sales velocity.</p>`;
  output.innerHTML = html;
}

// Chat
function addChatMessage(role, text) {
  const container = document.getElementById("chat-messages");
  const div = document.createElement("div");
  div.className = role === "user" ? "flex justify-end" : "flex justify-start";
  div.innerHTML = `<div class="max-w-[80%] px-4 py-2 text-sm whitespace-pre-wrap ${role === "user" ? "chat-bubble-user" : "chat-bubble-vendi"}">${text}</div>`;
  container.appendChild(div);
  container.scrollTop = container.scrollHeight;
}

function sendChat() {
  const input = document.getElementById("chat-input");
  const query = input.value.trim();
  if (!query) return;
  addChatMessage("user", query);
  input.value = "";
  setTimeout(() => {
    addChatMessage("vendi", vendiRespond(query));
  }, 600);
}

function quickAsk(q) {
  document.getElementById("chat-input").value = q;
  sendChat();
}

document.getElementById("chat-input").addEventListener("keypress", e => {
  if (e.key === "Enter") sendChat();
});

document.getElementById("machine-search").addEventListener("input", renderMachines);

// Init
function updateTime() {
  document.getElementById("current-time").textContent = new Date().toLocaleString();
}
setInterval(updateTime, 1000);
updateTime();
renderDashboard();
