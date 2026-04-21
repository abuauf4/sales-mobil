/* ========================================
   AutoPrime Motor — Full Logic
   ======================================== */

// ===== CAR DATABASE =====
const carsData = {
  fortuner: {
    name: "Toyota Fortuner",
    variant: "2.4L VRZ AT 4x2",
    price: "Rp 583 Juta",
    priceNum: 583000000,
    category: "suv",
    badge: "Promo",
    badgeColor: "bg-red-500",
    image:
      "https://images.unsplash.com/photo-1606611013016-969c19ba27a5?auto=format&fit=crop&w=800&q=80",
    colors: [
      { name: "Silver Metalik", hex: "#C0C0C0", filter: "none" },
      {
        name: "Hitam Pekat",
        hex: "#1a1a1a",
        filter: "brightness(0.6) contrast(1.3) saturate(0.5)",
      },
      {
        name: "Putih Mutiara",
        hex: "#f0f0f0",
        filter: "brightness(1.3) saturate(0.2) contrast(0.9)",
      },
      {
        name: "Abu-abu Mica",
        hex: "#808080",
        filter: "brightness(0.9) saturate(0.3)",
      },
    ],
    specs: {
      mesin: "2.4L 4-Cylinder Diesel",
      transmisi: "6-Speed Automatic",
      tenaga: "150 PS / 3,400 rpm",
      torsi: "400 Nm / 1,600 rpm",
      suspensi: "Double Wishbone / 4-Link",
      rem: "Ventilated Disc / Disc",
    },
    features: [
      "Toyota Safety Sense 2.0",
      "Power Back Door",
      "Panoramic View Monitor",
      "Semi-Aniline Leather Seats",
      "Drive Mode Select",
      "360° Camera",
    ],
  },
  innova: {
    name: "Toyota Innova Zenix",
    variant: "2.0L Hybrid CVT",
    price: "Rp 423 Juta",
    priceNum: 423000000,
    category: "mpv",
    badge: "New",
    badgeColor: "bg-emerald-500",
    image:
      "https://images.unsplash.com/photo-1609521263047-f8f205293f24?auto=format&fit=crop&w=800&q=80",
    colors: [
      { name: "Silver Metalik", hex: "#C0C0C0", filter: "none" },
      {
        name: "Hitam Pekat",
        hex: "#1a1a1a",
        filter: "brightness(0.6) contrast(1.3) saturate(0.5)",
      },
      {
        name: "Putih Mutiara",
        hex: "#f0f0f0",
        filter: "brightness(1.3) saturate(0.2) contrast(0.9)",
      },
      {
        name: "Merah Mica",
        hex: "#9B111E",
        filter: "saturate(1.5) hue-rotate(-10deg) brightness(0.9)",
      },
    ],
    specs: {
      mesin: "2.0L 4-Cylinder Hybrid",
      transmisi: "CVT with E-CVT",
      tenaga: "152 PS + 113 PS (Motor)",
      torsi: "188 Nm + 206 Nm (Motor)",
      suspensi: "MacPherson Strut / Torsion Beam",
      rem: "Ventilated Disc / Solid Disc",
    },
    features: [
      "Toyota Safety Sense",
      "10-inch Head Unit",
      "Wireless Charger",
      "Ambient Lighting",
      "Digital AC Control",
      "6 Airbags",
    ],
  },
  civic: {
    name: "Honda Civic RS",
    variant: "1.5L VTEC Turbo",
    price: "Rp 567 Juta",
    priceNum: 567000000,
    category: "sedan",
    badge: "",
    badgeColor: "",
    image:
      "https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=800&q=80",
    colors: [
      {
        name: "Meteoroid Grey",
        hex: "#6e6e6e",
        filter: "brightness(0.85) saturate(0.4)",
      },
      {
        name: "Carnival Yellow",
        hex: "#FFD700",
        filter: "saturate(1.5) hue-rotate(-5deg) brightness(1.1)",
      },
      {
        name: "Crystal Black",
        hex: "#1a1a1a",
        filter: "brightness(0.55) contrast(1.4) saturate(0.5)",
      },
      {
        name: "Platinum White",
        hex: "#f5f5f5",
        filter: "brightness(1.3) saturate(0.1) contrast(0.85)",
      },
    ],
    specs: {
      mesin: "1.5L VTEC Turbo",
      transmisi: "CVT with Paddle Shift",
      tenaga: "178 PS / 6,000 rpm",
      torsi: "240 Nm / 1,700 rpm",
      suspensi: "MacPherson Strut / Multi-Link",
      rem: "Ventilated Disc / Solid Disc",
    },
    features: [
      "Honda SENSING",
      "Bose Premium Audio 12-Speaker",
      "Wireless Apple CarPlay",
      "Adaptive Cruise Control",
      "LED Sequential Turn Signal",
      "Drive Mode Select",
    ],
  },
  ioniq5: {
    name: "Hyundai IONIQ 5",
    variant: "Long Range AWD",
    price: "Rp 748 Juta",
    priceNum: 748000000,
    category: "electric",
    badge: "EV",
    badgeColor: "bg-teal-500",
    image:
      "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=800&q=80",
    colors: [
      {
        name: "Digital Teal",
        hex: "#008080",
        filter: "saturate(1.3) hue-rotate(10deg) brightness(1.1)",
      },
      {
        name: "Gravity Gold",
        hex: "#C5A35E",
        filter: "saturate(1.2) hue-rotate(25deg) brightness(1.1)",
      },
      {
        name: "Atlas White",
        hex: "#f0f0f0",
        filter: "brightness(1.3) saturate(0.2)",
      },
      {
        name: "Cyber Black",
        hex: "#1a1a1a",
        filter: "brightness(0.5) contrast(1.3) saturate(0.5)",
      },
    ],
    specs: {
      mesin: "Electric Motor (Dual Motor)",
      transmisi: "Single-Speed Reduction Gear",
      tenaga: "325 PS",
      torsi: "605 Nm",
      baterai: "72.6 kWh Lithium-Ion",
      jarak: "481 km (WLTP)",
    },
    features: [
      "800V Ultra-Fast Charging (18 min)",
      "Vehicle-to-Load (V2L)",
      "Augmented Reality HUD",
      "Relaxation Seats",
      "Solar Roof",
      "Digital Side Mirrors",
    ],
  },
  xpander: {
    name: "Mitsubishi Xpander",
    variant: "1.5L Cross AT",
    price: "Rp 319 Juta",
    priceNum: 319000000,
    category: "mpv",
    badge: "Promo",
    badgeColor: "bg-red-500",
    image:
      "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=800&q=80",
    colors: [
      { name: "Silver Metalik", hex: "#C0C0C0", filter: "none" },
      {
        name: "Hitam Pekat",
        hex: "#1a1a1a",
        filter: "brightness(0.55) contrast(1.3) saturate(0.5)",
      },
      {
        name: "Putih Mutiara",
        hex: "#f0f0f0",
        filter: "brightness(1.3) saturate(0.2)",
      },
    ],
    specs: {
      mesin: "1.5L DOHC MIVEC",
      transmisi: "4-Speed Automatic",
      tenaga: "105 PS / 6,000 rpm",
      torsi: "141 Nm / 4,000 rpm",
      suspensi: "MacPherson Strut / Torsion Beam",
      rem: "Ventilated Disc / Leading+Trailing",
    },
    features: [
      "Forward Collision Mitigation",
      "Ultra-Misalignment Detection",
      "Keyless Operation",
      "8-inch Touchscreen",
      "Roof Rail",
      "LED Headlamps",
    ],
  },
  hrv: {
    name: "Honda HR-V",
    variant: "1.5L SE Turbo",
    price: "Rp 405 Juta",
    priceNum: 405000000,
    category: "suv",
    badge: "",
    badgeColor: "",
    image:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80",
    colors: [
      { name: "Lunar Silver", hex: "#C0C0C0", filter: "none" },
      {
        name: "Crystal Black",
        hex: "#1a1a1a",
        filter: "brightness(0.55) contrast(1.3) saturate(0.5)",
      },
      {
        name: "Platinum White",
        hex: "#f5f5f5",
        filter: "brightness(1.3) saturate(0.1)",
      },
      {
        name: "Meteoroid Grey",
        hex: "#6e6e6e",
        filter: "brightness(0.85) saturate(0.4)",
      },
    ],
    specs: {
      mesin: "1.5L VTEC Turbo",
      transmisi: "CVT",
      tenaga: "177 PS / 5,500 rpm",
      torsi: "240 Nm / 2,000 rpm",
      suspensi: "MacPherson Strut / Torsion Beam",
      rem: "Ventilated Disc / Disc",
    },
    features: [
      "Honda SENSING",
      "Remote Engine Start",
      "Electric Parking Brake",
      "Walk Away Auto Lock",
      "8-inch Touchscreen",
      "LED Daytime Running Lights",
    ],
  },
};

// ===== RENDER CARDS =====
function renderCarCards() {
  const grid = document.getElementById("car-grid");
  grid.innerHTML = "";
  Object.entries(carsData).forEach(([id, car]) => {
    const badgeHtml = car.badge
      ? `<div class="absolute top-4 right-4 ${car.badgeColor} text-white text-[8px] font-bold tracking-widest uppercase px-2.5 py-1 rounded-full shadow-sm">${car.badge}</div>`
      : "";
    grid.innerHTML += `
      <div class="card-car bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 group" data-category="${car.category}">
        <div class="relative overflow-hidden bg-gradient-to-b from-cream-50 to-white p-6 pt-8">
          <img src="${car.image}" alt="${car.name}" class="card-img w-full h-44 object-cover object-center rounded-2xl transition-transform duration-500 group-hover:scale-105">
          ${badgeHtml}
        </div>
        <div class="px-6 pb-6">
          <h3 class="font-bold text-navy-900 text-base mb-0.5">${car.name}</h3>
          <p class="text-navy-400 text-[11px] mb-3">${car.variant}</p>
          <div class="flex items-end justify-between mb-4">
            <div><p class="text-[10px] text-navy-300">Mulai dari</p><p class="text-brand-600 font-bold text-xl leading-tight">${car.price}</p></div>
          </div>
          <div class="flex gap-2">
            <button onclick="openDetail('${id}')" class="flex-1 btn-red text-white text-[9px] font-bold tracking-widest uppercase px-3 py-2.5 rounded-xl text-center">Detail</button>
            <a href="https://wa.me/6281234567890?text=Halo%20AutoPrime%2C%20saya%20tertarik%20dengan%20${encodeURIComponent(car.name)}" target="_blank" class="flex-1 bg-emerald-500 text-white text-[9px] font-bold tracking-widest uppercase px-3 py-2.5 rounded-xl flex items-center justify-center gap-1.5 hover:bg-emerald-600 transition-all shadow-sm">
              <iconify-icon icon="mdi:whatsapp" class="text-sm"></iconify-icon>WhatsApp
            </a>
          </div>
        </div>
      </div>`;
  });
}
renderCarCards();

// ===== DETAIL PAGE LOGIC =====
let currentCarId = null;
let currentColorIndex = 0;
let detailTenor = 24;

function openDetail(carId) {
  const car = carsData[carId];
  if (!car) return;
  currentCarId = carId;
  currentColorIndex = 0;

  document.getElementById("detail-title").textContent = car.name;
  document.getElementById("detail-variant").textContent = car.variant;
  document.getElementById("detail-price").textContent = car.price;

  const img = document.getElementById("detail-image");
  img.src = car.image;
  img.style.filter = car.colors[0].filter;

  // Specs
  const specsContainer = document.getElementById("detail-specs");
  specsContainer.innerHTML = "";
  const specIcons = {
    mesin: "mdi:engine",
    transmisi: "mdi:car-shift-pattern",
    tenaga: "mdi:speedometer",
    torsi: "mdi:timer-outline",
    suspensi: "mdi:car-suspension",
    rem: "mdi:car-brake-abs",
    baterai: "mdi:battery-charging-high",
    jarak: "mdi:road-variant",
  };
  Object.entries(car.specs).forEach(([key, val]) => {
    specsContainer.innerHTML += `<div class="spec-item"><div class="flex items-center gap-2 mb-1.5"><iconify-icon icon="${specIcons[key] || "mdi:cog"}" class="text-lg"></iconify-icon><span class="text-[10px] text-navy-400 uppercase tracking-wider font-bold">${key}</span></div><p class="text-navy-800 text-sm font-semibold">${val}</p></div>`;
  });

  // Features
  const featContainer = document.getElementById("detail-features");
  featContainer.innerHTML = "";
  car.features.forEach((f) => {
    featContainer.innerHTML += `<li class="flex items-center gap-2 text-sm text-navy-600"><iconify-icon icon="mdi:check-circle" class="text-brand-500 text-lg flex-shrink-0"></iconify-icon>${f}</li>`;
  });

  // Colors
  const colorContainer = document.getElementById("detail-colors");
  colorContainer.innerHTML = "";
  car.colors.forEach((c, i) => {
    colorContainer.innerHTML += `<div class="color-swatch ${i === 0 ? "active" : ""}" style="background-color: ${c.hex};" onclick="changeColor(${i})" title="${c.name}"></div>`;
  });
  document.getElementById("detail-color-name").textContent = car.colors[0].name;

  // WA Links
  const waUrl = `https://wa.me/6281234567890?text=Halo%20AutoPrime%2C%20saya%20tertarik%20dengan%20${encodeURIComponent(car.name)}`;
  document.getElementById("detail-wa-top").href = waUrl;
  document.getElementById("detail-wa-bottom").href = waUrl;

  // ---- SIMULASI KREDIT DETAIL ----
  detailTenor = 24;
  document.querySelectorAll(".detail-tenor-btn").forEach((btn, i) => {
    btn.classList.toggle("active", i === 0);
  });
  document.getElementById("sim-detail-dp").value = 30;
  document.getElementById("sim-detail-dp-label").textContent = "30%";
  document.getElementById("sim-detail-price-label").textContent = formatRp(
    car.priceNum,
  );
  calcDetailCredit();

  // Show Overlay
  const overlay = document.getElementById("detail-overlay");
  overlay.classList.add("active");
  overlay.classList.remove("hidden");
  document.body.style.overflow = "hidden";
  overlay.scrollTop = 0;
}

function closeDetail() {
  const overlay = document.getElementById("detail-overlay");
  overlay.classList.remove("active");
  setTimeout(() => {
    overlay.classList.add("hidden");
  }, 300);
  document.body.style.overflow = "";
}

function changeColor(index) {
  const car = carsData[currentCarId];
  if (!car) return;
  currentColorIndex = index;
  const img = document.getElementById("detail-image");
  img.style.filter = car.colors[index].filter;
  document.querySelectorAll(".color-swatch").forEach((s, i) => {
    s.classList.toggle("active", i === index);
  });
  document.getElementById("detail-color-name").textContent =
    car.colors[index].name;
}

// ===== SIMULASI KREDIT DETAIL =====
function formatRp(num) {
  return "Rp " + Math.round(num).toLocaleString("id-ID");
}

function calcDetailCredit() {
  const car = carsData[currentCarId];
  if (!car) return;
  const price = car.priceNum;
  const dpPct =
    parseFloat(document.getElementById("sim-detail-dp").value) || 30;
  const dpAmount = price * (dpPct / 100);
  const loan = price - dpAmount;
  const rate = 0.045;
  const monthlyRate = rate / 12;
  const n = detailTenor;
  let monthly = 0;
  if (n > 0 && loan > 0) {
    monthly =
      (loan * (monthlyRate * Math.pow(1 + monthlyRate, n))) /
      (Math.pow(1 + monthlyRate, n) - 1);
  }
  document.getElementById("sim-detail-monthly").textContent = formatRp(monthly);
}

document.getElementById("sim-detail-dp").addEventListener("input", function () {
  document.getElementById("sim-detail-dp-label").textContent = this.value + "%";
  calcDetailCredit();
});

document.querySelectorAll(".detail-tenor-btn").forEach((btn) => {
  btn.addEventListener("click", function () {
    document
      .querySelectorAll(".detail-tenor-btn")
      .forEach((b) => b.classList.remove("active"));
    this.classList.add("active");
    detailTenor = parseInt(this.dataset.tenor);
    calcDetailCredit();
  });
});

// ===== HEADER SCROLL =====
const topBar = document.getElementById("top-bar");
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  if (window.scrollY > 60) {
    topBar.classList.add("topbar-collapsed");
    navbar.classList.add("shadow-lg");
  } else {
    topBar.classList.remove("topbar-collapsed");
    navbar.classList.remove("shadow-lg");
  }
});

// ===== MOBILE MENU =====
const mobileToggle = document.getElementById("mobile-toggle");
const mobileMenu = document.getElementById("mobile-menu");
const menuIcon = document.getElementById("menu-icon");
let menuOpen = false;
mobileToggle.addEventListener("click", () => {
  menuOpen = !menuOpen;
  mobileMenu.classList.toggle("hidden");
  menuIcon.setAttribute("icon", menuOpen ? "mdi:close" : "mdi:menu");
});
document.querySelectorAll(".mobile-link").forEach((link) => {
  link.addEventListener("click", () => {
    mobileMenu.classList.add("hidden");
    menuOpen = false;
    menuIcon.setAttribute("icon", "mdi:menu");
  });
});

// ===== HERO SLIDER =====
const slides = document.querySelectorAll(".hero-slide");
const dots = document.querySelectorAll(".slider-dot");
let currentSlide = 0;
let slideInterval;
function goToSlide(i) {
  slides.forEach((s) => s.classList.remove("active"));
  dots.forEach((d) => d.classList.remove("active"));
  if (i >= slides.length) i = 0;
  if (i < 0) i = slides.length - 1;
  currentSlide = i;
  slides[currentSlide].classList.add("active");
  dots[currentSlide].classList.add("active");
}
function nextSlide() {
  goToSlide(currentSlide + 1);
}
function prevSlide() {
  goToSlide(currentSlide - 1);
}
function startSlider() {
  slideInterval = setInterval(nextSlide, 5000);
}
function resetSlider() {
  clearInterval(slideInterval);
  startSlider();
}
document.getElementById("next-slide").addEventListener("click", () => {
  nextSlide();
  resetSlider();
});
document.getElementById("prev-slide").addEventListener("click", () => {
  prevSlide();
  resetSlider();
});
dots.forEach((dot) => {
  dot.addEventListener("click", () => {
    goToSlide(parseInt(dot.dataset.slide));
    resetSlider();
  });
});
startSlider();

// ===== FILTER =====
const filterBtns = document.querySelectorAll(".filter-btn");
filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const filter = btn.dataset.filter;
    document.querySelectorAll(".card-car").forEach((card) => {
      if (filter === "all" || card.dataset.category === filter) {
        card.style.display = "";
        card.style.opacity = "0";
        card.style.transform = "translateY(15px)";
        requestAnimationFrame(() => {
          card.style.transition = "opacity 0.4s, transform 0.4s";
          card.style.opacity = "1";
          card.style.transform = "translateY(0)";
        });
      } else {
        card.style.display = "none";
      }
    });
  });
});

// ===== TOAST =====
function showToast(msg) {
  const t = document.getElementById("toast");
  document.getElementById("toast-msg").textContent = msg;
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 3000);
}
window.showToast = showToast;
