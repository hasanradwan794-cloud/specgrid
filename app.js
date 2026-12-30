const GADGETS = [
  {
    id: 1,
    name: "PulseBuds Pro ANC",
    brand: "SonicLab",
    category: "Audio",
    image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=600&q=80",
    priceBDT: 4200,
    batteryHrs: 32,
    weightG: 46,
    rating: 4.6,
    highlight: "Best battery backup under 5k"
  },
  {
    id: 2,
    name: "VoltCore 20K PD",
    brand: "VoltCore",
    category: "Power",
    image: "./assets/voltcore-20k.jpg",
    priceBDT: 3100,
    batteryHrs: 72,
    weightG: 390,
    rating: 4.8,
    highlight: "Fast 30W PD power bank"
  },
  {
    id: 3,
    name: "ChronoFit AMOLED",
    brand: "Chrono",
    category: "Wearables",
    image: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&w=600&q=80",
    priceBDT: 5500,
    batteryHrs: 168,
    weightG: 38,
    rating: 4.5,
    highlight: "Ultra-light 7-day watch"
  },
  {
    id: 4,
    name: "StudioWave W35",
    brand: "SonicLab",
    category: "Audio",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80",
    priceBDT: 3800,
    batteryHrs: 60,
    weightG: 215,
    rating: 4.7,
    highlight: "Over-ear comfort for study"
  },
  {
    id: 5,
    name: "NanoDock GaN 65W",
    brand: "VoltCore",
    category: "Power",
    image: "./assets/nanodock-65w.jpg",
    priceBDT: 2650,
    batteryHrs: 0,
    weightG: 112,
    rating: 4.4,
    highlight: "Laptop + phone pocket charger"
  },
  {
    id: 6,
    name: "PulseBand Lite",
    brand: "Chrono",
    category: "Wearables",
    image: "https://images.unsplash.com/photo-1517502884422-41eaacad0168?auto=format&fit=crop&w=600&q=80",
    priceBDT: 2400,
    batteryHrs: 240,
    weightG: 24,
    rating: 4.3,
    highlight: "Budget fitness tracker"
  },
  {
    id: 7,
    name: "AeroCharge 10K Slim",
    brand: "VoltCore",
    category: "Power",
    image: "./assets/aerocharge-10k.jpg",
    priceBDT: 2250,
    batteryHrs: 36,
    weightG: 185,
    rating: 4.5,
    highlight: "Pocket-friendly daily power bank"
  },
  {
    id: 8,
    name: "EchoBeat Buds Mini",
    brand: "SonicLab",
    category: "Audio",
    image: "https://images.unsplash.com/photo-1599669454699-248893623440?auto=format&fit=crop&w=600&q=80",
    priceBDT: 2850,
    batteryHrs: 24,
    weightG: 39,
    rating: 4.2,
    highlight: "Lightweight earbuds for calls"
  },
  {
    id: 9,
    name: "ChronoSense GPS",
    brand: "Chrono",
    category: "Wearables",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80",
    priceBDT: 7900,
    batteryHrs: 216,
    weightG: 44,
    rating: 4.8,
    highlight: "Outdoor tracking with long battery"
  }
];

const CATEGORIES = ["All", "Audio", "Power", "Wearables"];
let activeCategory = "All";
let searchQuery = "";
let selectedIds = JSON.parse(localStorage.getItem("specgrid_compare") || "[]");

const els = {
  catWrap: document.getElementById("categoryButtons"),
  search: document.getElementById("searchInput"),
  grid: document.getElementById("gadgetGrid"),
  compareWrap: document.getElementById("compareTableWrap"),
  pickHint: document.getElementById("pickHint"),
  clearBtn: document.getElementById("clearCompareBtn"),
  printBtn: document.getElementById("printBtn")
};

function categoryBadge(item) {
  if (item.name.includes("GaN")) return "🔌 GaN Charger";
  if (item.category === "Power") return "⚡ Power Bank";
  if (item.name.includes("Band")) return "🏃 Fitness Band";
  if (item.category === "Wearables") return "⌚ Smart Watch";
  return "🎧 Audio Gear";
}

function renderCategories() {
  els.catWrap.innerHTML = "";
  CATEGORIES.forEach((cat) => {
    const btn = document.createElement("button");
    btn.className = `cat-btn ${cat === activeCategory ? "active" : ""}`;
    btn.textContent = cat;
    btn.onclick = () => {
      activeCategory = cat;
      renderCategories();
      renderGrid();
    };
    els.catWrap.appendChild(btn);
  });
}

function renderGrid() {
  const filtered = GADGETS.filter((item) => {
    const matchCat = activeCategory === "All" || item.category === activeCategory;
    const q = searchQuery.toLowerCase();
    const matchText =
      item.name.toLowerCase().includes(q) || item.brand.toLowerCase().includes(q);
    return matchCat && matchText;
  });

  els.grid.innerHTML = "";
  filtered.forEach((item) => {
    const isSelected = selectedIds.includes(item.id);
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <div>
        <div class="card-img-wrap">
          <img src="${item.image}" alt="${item.name}" />
        </div>
        <div class="card-top">
          <span>${item.brand}</span>
          <span>${item.category}</span>
        </div>
        <h3>${item.name}</h3>
        <div class="price">৳${item.priceBDT.toLocaleString()}</div>
        <ul class="specs">
          <li><strong>Battery:</strong> ${item.batteryHrs ? item.batteryHrs + "h" : "Adapter"}</li>
          <li><strong>Weight:</strong> ${item.weightG}g</li>
          <li><strong>Rating:</strong> ★ ${item.rating}</li>
          <li>${item.highlight}</li>
        </ul>
      </div>
      <button class="btn ${isSelected ? "selected" : "ghost"}" data-id="${item.id}">
        ${isSelected ? "Added to Compare ✓" : "Compare"}
      </button>
    `;

    const img = card.querySelector("img");
    img.addEventListener("error", () => {
      const wrap = img.parentElement;
      wrap.style.display = "flex";
      wrap.style.alignItems = "center";
      wrap.style.justifyContent = "center";
      wrap.style.background = "linear-gradient(135deg, #0f172a, #1e293b)";
      wrap.innerHTML = `<span style="color:#38bdf8;font-weight:700;letter-spacing:0.6px;font-size:0.95rem;">${categoryBadge(item)}</span>`;
    });

    card.querySelector("button").onclick = () => toggleCompare(item.id);
    els.grid.appendChild(card);
  });
}

function toggleCompare(id) {
  if (selectedIds.includes(id)) {
    selectedIds = selectedIds.filter((x) => x !== id);
  } else {
    if (selectedIds.length >= 3) {
      alert("You can compare up to 3 gadgets at a time.");
      return;
    }
    selectedIds.push(id);
  }
  localStorage.setItem("specgrid_compare", JSON.stringify(selectedIds));
  renderGrid();
  renderCompare();
}

function renderCompare() {
  const items = GADGETS.filter((g) => selectedIds.includes(g.id));
  els.pickHint.textContent = `${items.length}/3 gadgets selected`;

  if (items.length === 0) {
    els.compareWrap.innerHTML = "<p>No gadgets selected yet.</p>";
    return;
  }

  const minPrice = Math.min(...items.map((i) => i.priceBDT));
  const maxBattery = Math.max(...items.map((i) => i.batteryHrs));
  const maxRating = Math.max(...items.map((i) => i.rating));

  const rows = [
    { label: "Brand", vals: items.map((i) => i.brand) },
    {
      label: "Price (BDT)",
      vals: items.map((i) => ({
        text: `৳${i.priceBDT.toLocaleString()}`,
        best: i.priceBDT === minPrice
      }))
    },
    {
      label: "Battery Life",
      vals: items.map((i) => ({
        text: i.batteryHrs ? `${i.batteryHrs} hrs` : "Wall Adapter",
        best: maxBattery > 0 && i.batteryHrs === maxBattery
      }))
    },
    { label: "Weight", vals: items.map((i) => `${i.weightG}g`) },
    {
      label: "Rating",
      vals: items.map((i) => ({
        text: `★ ${i.rating}`,
        best: i.rating === maxRating
      }))
    }
  ];

  let html = `<table><thead><tr><th>Spec</th>${items
    .map((i) => `<th>${i.name}</th>`)
    .join("")}</tr></thead><tbody>`;

  rows.forEach((r) => {
    html += `<tr><td><strong>${r.label}</strong></td>`;
    r.vals.forEach((v) => {
      if (typeof v === "object") {
        html += `<td class="${v.best ? "best-cell" : ""}">${v.text}${v.best ? " ★" : ""}</td>`;
      } else {
        html += `<td>${v}</td>`;
      }
    });
    html += "</tr>";
  });

  html += "</tbody></table>";
  els.compareWrap.innerHTML = html;
}

els.search.oninput = (e) => {
  searchQuery = e.target.value;
  renderGrid();
};

els.clearBtn.onclick = () => {
  selectedIds = [];
  localStorage.removeItem("specgrid_compare");
  renderGrid();
  renderCompare();
};

els.printBtn.onclick = () => window.print();

function initStarField(count = 55) {
  const field = document.createElement("div");
  field.className = "star-field";
  for (let i = 0; i < count; i++) {
    const star = document.createElement("span");
    star.className = "star-dot";
    const size = (Math.random() * 4 + 2).toFixed(1);
    star.style.width = `${size}px`;
    star.style.height = `${size}px`;
    star.style.left = `${(Math.random() * 100).toFixed(2)}%`;
    star.style.top = `${(Math.random() * 100).toFixed(2)}%`;
    star.style.setProperty("--dur", `${(Math.random() * 12 + 10).toFixed(1)}s`);
    star.style.setProperty("--twinkle", `${(Math.random() * 3 + 2).toFixed(1)}s`);
    star.style.setProperty("--dx", `${(Math.random() * 70 - 35).toFixed(0)}px`);
    star.style.setProperty("--dy", `${(Math.random() * 90 - 45).toFixed(0)}px`);
    field.appendChild(star);
  }
  document.body.prepend(field);
}

const nav = document.querySelector(".navbar nav");
if (nav) {
  const rgbBtn = document.createElement("button");
  rgbBtn.type = "button";
  rgbBtn.className = "rgb-toggle-btn";
  rgbBtn.textContent = "RGB: ON";
  rgbBtn.onclick = () => {
    const paused = document.body.classList.toggle("rgb-paused");
    rgbBtn.textContent = paused ? "RGB: PAUSED" : "RGB: ON";
  };

  const starBtn = document.createElement("button");
  starBtn.type = "button";
  starBtn.className = "rgb-toggle-btn";
  starBtn.textContent = "Stars: ON";
  starBtn.onclick = () => {
    const paused = document.body.classList.toggle("stars-paused");
    starBtn.textContent = paused ? "Stars: PAUSED" : "Stars: ON";
  };

  nav.appendChild(rgbBtn);
  nav.appendChild(starBtn);
}

initStarField(55);
renderCategories();
renderGrid();
renderCompare();