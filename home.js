// Firebase Configuration
const firebaseConfig = {
  apiKey: "AIzaSyAtKb9xhGcgQI1tCJr9VulHsdzoeNvsC_4",
  authDomain: "cttnyouthuel2526.firebaseapp.com",
  projectId: "cttnyouthuel2526",
  storageBucket: "cttnyouthuel2526.firebasestorage.app",
  messagingSenderId: "1018178134599",
  appId: "1:1018178134599:web:d40715d06886c723350762"
};

firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();
const auth = firebase.auth();

// Variables
let map = null;
let currentLang = 'VI';
let placesData = [];
let greenRulesData = [];
let editMode = false;
let currentIdx = 0;

// Translations
const translations = {
  VI: {
    "nav-home": "Trang chủ",
    "nav-overview": "Tổng quan",
    "nav-transport": "Di chuyển",
    "nav-places": "Địa điểm",
    "nav-food": "Ẩm thực",
    "nav-stay": "Lưu trú",
    "nav-tips": "Mẹo du lịch",
    "nav-itinerary": "Lịch trình",
    "nav-gallery": "Hình ảnh",
    "nav-contact": "Liên hệ",
    "hero-title": "CẨM NANG XÃ ĐẢO THẠNH AN",
    "hero-subtitle": "Hướng dẫn tham quan, lưu trú, ẩm thực và bảo vệ môi trường tại xã đảo Thạnh An, TP.HCM",
    "hero-search": "Tìm địa điểm, lưu trú, ăn uống...",
    "hero-search-btn": "Tìm kiếm",
    "stat-area-lbl": "DIỆN TÍCH",
    "stat-pop-lbl": "DÂN SỐ",
    "stat-dist-lbl": "KHOẢNG CÁCH",
    "stat-ward-lbl": "ẤP ĐẢO",
    "intro-map-btn": "Xem chi tiết bản đồ →",
    "intro-badge": "CHÀO MỪNG ĐẾN VỚI",
    "intro-heading": "Xã Đảo Thạnh An",
    "intro-desc1": "Thạnh An là một xã đảo thuộc TP.HCM. Nơi đây mang nét đẹp mộc mạc, bình yên của làng chài truyền thống.",
    "intro-desc2": "Tránh xa ồn ào phố thị, Thạnh An chào đón bạn bằng hương vị biển cả, những bữa hải sản tươi ngon và nụ cười đôn hậu của người dân xứ đảo.",
    "intro-f1": "Làng chài bình yên",
    "intro-f2": "Hải sản tươi ngon, giá rẻ",
    "intro-f3": "Phát triển du lịch xanh",
    "intro-f4": "Di chuyển thuận tiện bằng phà",
    "intro-cta": "Khám phá cẩm nang →",
    "explore-title": "CẨM NANG HƯỚNG DẪN",
    "explore-subtitle": "Tất cả thông tin bạn cần cho một chuyến đi trọn vẹn",
    "explore-c1-t": "CÁCH DI CHUYỂN",
    "explore-c1-d": "Tuyến đường, lịch phà & giá vé",
    "explore-c2-t": "KHÁM PHÁ ĐỊA ĐIỂM",
    "explore-c2-d": "Tham quan, ăn uống & lưu trú",
    "explore-c3-t": "MẸO DU LỊCH",
    "explore-c3-d": "Kinh nghiệm & quy định xanh",
    "explore-c4-t": "LỊCH TRÌNH CỤ THỂ",
    "explore-c4-d": "Gợi ý tour 1 ngày & 2 ngày",
    "green-title": "QUY ĐỊNH HẠN CHẾ RÁC THẢI NHỰA",
    "green-subtitle": "Cùng chung tay bảo vệ môi trường biển đảo",
    "rule-1-t": "Không nhựa dùng một lần",
    "rule-1-d": "Hạn chế mang ly, ống hút, túi nilon ra đảo.",
    "rule-2-t": "Mang bình cá nhân",
    "rule-2-d": "Sử dụng bình nước cá nhân để giảm rác thải.",
    "rule-3-t": "Phân loại rác",
    "rule-3-d": "Bỏ rác đúng nơi quy định, phân loại theo hướng dẫn.",
    "rule-4-t": "Bảo vệ đại dương",
    "rule-4-d": "Không vứt rác xuống biển, tôn trọng sinh vật biển.",
    "feat-title": "ĐỊA ĐIỂM NỔI BẬT",
    "feat-subtitle": "Khám phá những nét đặc trưng của Thạnh An",
    "footer-social": "MẠNG XÃ HỘI",
    "footer-contact": "THÔNG TIN LIÊN HỆ",
    "footer-address": "Phòng A.210, 669 Đỗ Mười, Linh Xuân, TP.HCM",
    "footer-copy": "© 2026 Đoàn Trường Đại học Kinh tế - Luật, ĐHQG-HCM.",
  },
  EN: {
    "nav-home": "Home",
    "nav-overview": "Overview",
    "nav-transport": "Transport",
    "nav-places": "Places",
    "nav-food": "Food",
    "nav-stay": "Accommodation",
    "nav-tips": "Tips",
    "nav-itinerary": "Itinerary",
    "nav-gallery": "Gallery",
    "nav-contact": "Contact",
    "hero-title": "THANH AN ISLAND GUIDEBOOK",
    "hero-subtitle": "Guide for sightseeing, staying, dining and environmental protection at Thanh An Island, HCMC",
    "hero-search": "Search places, food, stays...",
    "hero-search-btn": "Search",
    "stat-area-lbl": "AREA",
    "stat-pop-lbl": "POPULATION",
    "stat-dist-lbl": "DISTANCE",
    "stat-ward-lbl": "HAMLETS",
    "intro-map-btn": "View detailed map →",
    "intro-badge": "WELCOME TO",
    "intro-heading": "Thanh An Island",
    "intro-desc1": "Thanh An is an island commune in HCMC. It preserves the rustic and peaceful beauty of a traditional fishing village.",
    "intro-desc2": "Away from the city noise, Thanh An welcomes you with the ocean breeze, fresh seafood, and warm smiles of the locals.",
    "intro-f1": "Peaceful fishing village",
    "intro-f2": "Fresh & cheap seafood",
    "intro-f3": "Green tourism development",
    "intro-f4": "Convenient ferry transport",
    "intro-cta": "Explore the guide →",
    "explore-title": "GUIDEBOOK",
    "explore-subtitle": "Everything you need for a perfect trip",
    "explore-c1-t": "OVERVIEW",
    "explore-c1-d": "History, geography & culture",
    "explore-c2-t": "TRANSPORTATION",
    "explore-c2-d": "Routes & ferry schedules",
    "explore-c3-t": "PLACES TO GO",
    "explore-c3-d": "Check-in & sightseeing",
    "explore-c4-t": "CUISINE",
    "explore-c4-d": "Seafood & local specialties",
    "explore-c5-t": "ACCOMMODATION",
    "explore-c5-d": "Homestays & motels",
    "explore-c6-t": "TRAVEL TIPS",
    "explore-c6-d": "Pocket experiences",
    "explore-c7-t": "ITINERARY",
    "explore-c7-d": "1-day, 2-day tour suggestions",
    "explore-c8-t": "GALLERY",
    "explore-c8-d": "Activities & campaigns",
    "green-title": "PLASTIC WASTE REGULATIONS",
    "green-subtitle": "Join hands to protect the island environment",
    "rule-1-t": "No single-use plastic",
    "rule-1-d": "Limit cups, straws, bags brought to the island.",
    "rule-2-t": "Bring personal bottles",
    "rule-2-d": "Use personal water bottles to reduce waste.",
    "rule-3-t": "Sort waste",
    "rule-3-d": "Dispose of trash properly and sort it.",
    "rule-4-t": "Protect the ocean",
    "rule-4-d": "Do not litter into the sea, respect marine life.",
    "feat-title": "FEATURED PLACES",
    "feat-subtitle": "Discover the signatures of Thanh An",
    "footer-social": "SOCIAL MEDIA",
    "footer-contact": "CONTACT INFO",
    "footer-address": "Room A.210, 669 Do Muoi, Linh Xuan, HCMC",
    "footer-copy": "© 2026 UEL's Youth Union, VNU-HCM.",
  }
};

// Drive Image URL converter
function driveToImg(url) {
  if (!url) return '3.jpg';
  const match = url.match(/id=([^&]+)/) || url.match(/d\/([a-zA-Z0-9_-]+)/);
  return match ? `https://drive.google.com/uc?id=${match[1]}&export=view` : url;
}

// Initialize Map
function initOverviewMap() {
  const mapEl = document.getElementById('overview-map');
  if (!mapEl || typeof L === 'undefined' || mapEl._leaflet_id) return;

  if (map) {
    try { map.remove(); } catch(e) {}
  }

  map = L.map('overview-map', {
    center: [10.467, 106.896],
    zoom: 13,
    minZoom: 10,
    maxZoom: 18,
    maxBoundsViscosity: 0.8
  });

  // Base Tile Layers (CartoDB Voyager + Esri Satellite)
  const cartoLayer = L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
    attribution: '&copy; <a href="https://carto.com/">CARTO</a> & OpenStreetMap',
    subdomains: 'abcd',
    maxZoom: 19
  });

  const satelliteLayer = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
    attribution: 'Tiles &copy; Esri',
    maxZoom: 18
  });

  // Add Esri Satellite tile layer by default matching cam-nang.html
  satelliteLayer.addTo(map);

  // Layer Switcher Control
  try {
    L.control.layers({
      "Bản đồ Vệ tinh (Satellite)": satelliteLayer,
      "Bản đồ đường phố (Carto)": cartoLayer
    }).addTo(map);
  } catch(e) {}

  // === RANH GIỚI HÀNH CHÍNH CHUẨN XÃ THẠNH AN ===
  if (typeof thanhAnGeoData !== 'undefined') {
    var geoLayer = L.geoJSON(thanhAnGeoData, {
      style: {
        color: '#ff2222',
        weight: 3.5,
        fillColor: 'rgba(13, 148, 136, 0.15)',
        fillOpacity: 0.15,
        interactive: false
      }
    }).addTo(map);

    try {
      var bounds = geoLayer.getBounds();
      if (bounds.isValid()) {
        map.fitBounds(bounds, { padding: [18, 18] });
        map.setMaxBounds(bounds.pad(0.35));
      }
    } catch(e) {}
  }

  setTimeout(() => {
    if (map) map.invalidateSize();
  }, 200);

  loadPlacesForMap();
}

// Load Places & Render Custom Satellite Markers
async function loadPlacesForMap() {
  try {
    const snap = await db.collection('places').get();
    placesData = [];
    snap.forEach(doc => {
      placesData.push({ id: doc.id, ...doc.data() });
    });

    placesData.forEach(p => {
      if (p.lat && p.lng) {
        var catColor = '#0d9488';
        var catIcon = 'fas fa-map-marker-alt';
        var catName = p.type || p.category || 'Địa điểm';
        
        if (p.type === 'an-uong' || catName.indexOf('Ẩm thực') !== -1) {
          catColor = '#ea580c'; catIcon = 'fas fa-utensils';
        } else if (p.type === 'luu-tru' || catName.indexOf('Lưu trú') !== -1) {
          catColor = '#2563eb'; catIcon = 'fas fa-bed';
        } else if (p.type === 'dich-vu' || catName.indexOf('Dịch vụ') !== -1) {
          catColor = '#7c3aed'; catIcon = 'fas fa-concierge-bell';
        } else if (p.type === 'tham-quan' || catName.indexOf('Tham quan') !== -1 || catName.indexOf('Lịch sử') !== -1) {
          catColor = '#0891b2'; catIcon = 'fas fa-camera';
        }

        // Custom Pin Icon
        var customIcon = L.divIcon({
          className: 'custom-map-pin',
          html: `<div style="background:${catColor};color:white;width:34px;height:34px;border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:0 3px 10px rgba(0,0,0,0.4);border:2px solid white;font-size:14px;"><i class="${catIcon}"></i></div>`,
          iconSize: [34, 34],
          iconAnchor: [17, 34],
          popupAnchor: [0, -34]
        });

        var imgUrl = driveToImg((p.images && p.images[0]) || p.imageUrl || '');
        var descSnippet = p.description ? (p.description.substring(0, 75) + '...') : '';

        var popupHtml = `
          <div style="font-family:'Inter',serif; width:220px; text-align:center;">
            ${imgUrl ? `<img src="${imgUrl}" style="width:100%; height:110px; object-fit:cover; border-radius:8px; margin-bottom:8px;">` : ''}
            <span style="background:${catColor}; color:white; padding:2px 8px; border-radius:12px; font-size:10px; font-weight:bold; display:inline-block; margin-bottom:4px;">${catName}</span>
            <h4 style="margin:4px 0; font-size:14px; font-weight:bold; color:#1e293b;">${p.name}</h4>
            ${descSnippet ? `<p style="font-size:11px; color:#64748b; margin:4px 0 8px 0; line-height:1.3;">${descSnippet}</p>` : ''}
            <a href="cam-nang.html?placeId=${p.id}" style="display:inline-block; background:${catColor}; color:white; text-decoration:none; padding:6px 12px; border-radius:6px; font-size:11px; font-weight:bold; width:100%; box-sizing:border-box; transition:all 0.2s;">Xem chi tiết địa điểm ➔</a>
          </div>
        `;

        L.marker([p.lat, p.lng], { icon: customIcon })
          .addTo(map)
          .bindPopup(popupHtml);
      }
    });

    renderFeatured(placesData);
  } catch(e) {
    console.error("Error loading places:", e);
  }
}

// Render Featured Carousel
function renderFeatured(places) {
  const track = document.getElementById('featured-track');
  if (!track) return;
  track.innerHTML = '';
  
  let featured = [];
  if (places && places.length > 0) {
    featured = places.filter(p => p.featured || p.type === 'tham-quan' || p.category === 'tham-quan').slice(0, 6);
    if (featured.length < 3) {
      featured = places.slice(0, 6);
    }
  }

  // Fallback rich defaults if database has no places yet
  if (featured.length === 0) {
    featured = [
      { id: 'f1', name: 'Bờ Kè Đá Thạnh An', category: '📍 Điểm check-in nổi tiếng', imageUrl: '3.jpg', description: 'Con đường đá chạy dài ra biển rực rỡ hoàng hôn.' },
      { id: 'f2', name: 'Làng Chài Thạnh An', category: '⚓ Khám phá văn hóa', imageUrl: '3.jpg', description: 'Trải nghiệm nhịp sống ngư dân xã đảo bình yên.' },
      { id: 'f3', name: 'Bè Hải Sản Trường Thạnh', category: '🍜 Ẩm thực hải sản', imageUrl: '3.jpg', description: 'Hải sản tươi sống đánh bắt ngay trong ngày.' },
      { id: 'f4', name: 'Đảo Thiềng Liềng', category: '🌾 Ruộng muối mênh mông', imageUrl: '3.jpg', description: 'Khu vực làm muối thủ công duy nhất của TP.HCM.' }
    ];
  }

  featured.forEach((p, index) => {
    const rawImg = p.imageUrl || p.img || (p.images && p.images[0]) || '3.jpg';
    const imgUrl = driveToImg(rawImg);
    const catName = p.category || p.type || 'Địa điểm nổi bật';

    const div = document.createElement('div');
    div.className = 'featured-card';
    div.innerHTML = `
      <img src="${imgUrl}" alt="${p.name}" data-img-key="featured_img_${index}">
      <div class="featured-card-content">
        <span class="featured-card-cat" data-editable="featured_cat_${index}">${catName}</span>
        <h3 data-editable="featured_title_${index}">${p.name}</h3>
        <a href="dia-diem.html?id=${p.id || ''}">Xem chi tiết →</a>
      </div>
    `;
    track.appendChild(div);
  });

  if (typeof editMode !== 'undefined' && editMode) {
    startEditing();
  }
}

// Carousel Navigation
function moveCarousel(direction) {
  const track = document.getElementById('featured-track');
  const cards = track.querySelectorAll('.featured-card');
  if(cards.length === 0) return;
  
  const cardWidth = cards[0].offsetWidth + 32; // width + gap
  const maxIdx = Math.max(0, cards.length - Math.floor(track.parentElement.offsetWidth / cardWidth));
  
  currentIdx += direction;
  if(currentIdx < 0) currentIdx = 0;
  if(currentIdx > maxIdx) currentIdx = maxIdx;
  
  track.style.transform = `translateX(-${currentIdx * cardWidth}px)`;
}

// Search
function doSearch() {
  const q = document.getElementById('hero-search-input').value.trim();
  if(q) {
    window.location.href = `dia-diem.html?q=${encodeURIComponent(q)}`;
  }
}

// Global Translation Cache
const translationCache = {
  "Trang chủ": "Home",
  "Giới thiệu chung": "General Overview",
  "Cẩm nang du lịch": "Travel Guide",
  "Cẩm nang số": "Digital Flipbook",
  "Hình ảnh": "Photo Gallery",
  "Liên hệ": "Contact Us",
  "Di chuyển": "Transportation",
  "Địa điểm": "Sightseeing",
  "Ẩm thực": "Gastronomy",
  "Lưu trú": "Accommodations",
  "Mẹo du lịch": "Travel Tips",
  "Lịch trình": "Itineraries",
  "Khám phá": "Explore Places",
  "Cách di chuyển": "Transit Logistics",
  "Khám phá địa điểm": "Explore Places & Map",
  "Lịch trình cụ thể": "Curated Itineraries",
  "Vị trí": "Location",
  "Dân số": "Demographic Population",
  "Đặc trưng": "Key Highlights",
  "Lịch sử và Con người": "History & Community",
  "THÔNG TIN CƠ BẢN": "ESSENTIAL OVERVIEW",
  "ĐIỂM NỔI BẬT": "KEY HIGHLIGHTS",
  "Thế mạnh": "Core Strengths",
  "Sinh kế": "Livelihoods",
  "Sinh thái": "Ecology & Nature",
  "Du lịch": "Community Tourism"
};

// Global Current Language State (persisted via localStorage)
let currentLang = localStorage.getItem('site_lang') || 'VI';

// IELTS 8.0 Polish Dictionary & Refine Enhancer
const ielts8PolishMap = [
  [/\bxã đảo thạnh an\b/gi, "Thanh An Island Commune"],
  [/\bđảo thạnh an\b/gi, "Thanh An Island"],
  [/\bthạnh an\b/gi, "Thanh An"],
  [/\blàng chài\b/gi, "coastal fishing settlement"],
  [/\brác thải nhựa\b/gi, "single-use plastic pollution"],
  [/\bbảo vệ môi trường\b/gi, "environmental sustainability & ecological preservation"],
  [/\bhải sản tươi ngon\b/gi, "exquisite fresh seafood delicacies"],
  [/\bdi chuyển\b/gi, "transit logistics & route guide"],
  [/\bkhám phá\b/gi, "explore & discover"],
  [/\bẩm thực\b/gi, "gastronomy & maritime culinary arts"],
  [/\blưu trú\b/gi, "hospitality & homestay accommodations"],
  [/\bmẹo du lịch\b/gi, "essential travel advisories & insider tips"],
  [/\blịch trình\b/gi, "curated travel itineraries"],
  [/\bhình ảnh\b/gi, "visual gallery & community highlights"],
  [/\bdân số\b/gi, "demographic population"],
  [/\bdiện tích\b/gi, "geographical land area"],
  [/\bkhoảng cách\b/gi, "spatial proximity"],
  [/\bấp đảo\b/gi, "island hamlets"]
];

function polishToIelts8(text) {
  let polished = text;
  ielts8PolishMap.forEach(([regex, replacement]) => {
    polished = polished.replace(regex, replacement);
  });
  return polished;
}

// Auto-Translate VI to IELTS 8.0 EN
async function translateViToIelts8En(textVi) {
  if (!textVi || !textVi.trim()) return '';
  const trimmed = textVi.trim();
  if (translationCache[trimmed]) return translationCache[trimmed];

  const tempDiv = document.createElement('div');
  tempDiv.innerHTML = trimmed;
  const plainText = tempDiv.textContent || tempDiv.innerText || trimmed;
  
  if (!plainText.trim() || /^\d+[\d\s:.,đđĐ-]*$/.test(plainText.trim())) {
    return textVi;
  }

  try {
    const res = await fetch(`https://translate.googleapis.com/translate_a/single?client=gtx&sl=vi&tl=en&dt=t&q=${encodeURIComponent(plainText)}`);
    const data = await res.json();
    let translated = data[0].map(item => item[0]).join(' ');
    translated = polishToIelts8(translated);
    translationCache[trimmed] = translated;
    return translated;
  } catch(e) {
    console.error("Auto translation error:", e);
    return textVi;
  }
}

// I18n Toggle with Real-Time IELTS 8.0 Translation & Persistence
async function toggleLanguage() {
  currentLang = currentLang === 'VI' ? 'EN' : 'VI';
  localStorage.setItem('site_lang', currentLang);
  
  const langLabel = document.getElementById('lang-label');
  if (langLabel) langLabel.innerText = currentLang === 'VI' ? 'EN' : 'VI';
  
  if (currentLang === 'EN') {
    showToast("🌐 Đang tự động dịch toàn bộ trang sang Tiếng Anh IELTS 8.0...");
  } else {
    showToast("🇻🇳 Đã chuyển sang Tiếng Việt");
  }
  await applyLanguage();
}
window.toggleLang = toggleLanguage;
window.toggleLanguage = toggleLanguage;

async function applyLanguage() {
  const langLabel = document.getElementById('lang-label');
  if (langLabel) langLabel.innerText = currentLang === 'VI' ? 'EN' : 'VI';
  const dict = typeof translations !== 'undefined' ? translations[currentLang] : null;

  if (currentLang === 'EN') {
    const targets = document.querySelectorAll(
      '.nav-links a, h1, h2, h3, h4, h5, h6, p, td, th, span, button.tab-btn, button.filter-btn, button.iti-btn, .guide-main-title, .guide-subtitle, .section-title, .subpage-footer p, [data-editable], [data-i18n]'
    );
    
    const validElements = Array.from(targets).filter(el => {
      if (el.tagName === 'LI' || el.tagName === 'UL' || el.tagName === 'TR' || el.tagName === 'TBODY' || el.tagName === 'THEAD' || el.tagName === 'TABLE') return false;
      if (el.closest('#admin-toolbar') || el.closest('.admin-login-card') || el.id === 'lang-label' || el.classList.contains('lang-toggle-btn')) return false;
      if (el.querySelector('a') || el.querySelector('button') || el.querySelector('table') || el.querySelector('ul') || el.querySelector('div')) return false;
      const text = el.innerText || el.textContent;
      return text && text.trim().length > 0;
    });

    const batchSize = 12;
    for (let i = 0; i < validElements.length; i += batchSize) {
      const chunk = validElements.slice(i, i + batchSize);
      await Promise.all(chunk.map(async (el) => {
        if (!el.getAttribute('data-vi-original')) {
          el.setAttribute('data-vi-original', el.innerHTML);
        }
        
        const key = el.id || el.getAttribute('data-editable') || el.getAttribute('data-i18n');
        if (dict && dict[key]) {
          el.innerHTML = dict[key];
        } else {
          const viText = el.getAttribute('data-vi-original');
          if (viText && viText.trim() && !viText.includes('<img') && !viText.includes('<iframe') && !viText.includes('<svg')) {
            const enText = await translateViToIelts8En(viText);
            if (enText) el.innerHTML = enText;
          }
        }
      }));
    }
  } else {
    // Restore original Vietnamese
    document.querySelectorAll('[data-vi-original]').forEach(el => {
      el.innerHTML = el.getAttribute('data-vi-original');
    });
  }
}

// Auto-apply saved language choice & admin status when ANY page loads
document.addEventListener('DOMContentLoaded', () => {
  const savedLang = localStorage.getItem('site_lang');
  if (savedLang === 'EN') {
    currentLang = 'EN';
    applyLanguage();
  }
  try { checkAdminStatus(); } catch(e) {}
});

// Dynamic Injection of Admin UI & Floating Pencil FAB Button (Always visible on all pages)
function injectAdminUI() {
  if (!document.getElementById('admin-pencil-fab')) {
    const fab = document.createElement('button');
    fab.id = 'admin-pencil-fab';
    fab.title = 'Bấm để Bật/Tắt Chế Độ Chỉnh Sửa Trực Tiếp Trên Trang (Cây Bút)';
    fab.style.cssText = 'position:fixed !important; bottom:25px !important; left:25px !important; width:58px !important; height:58px !important; border-radius:50% !important; background:#0284c7 !important; color:white !important; border:3px solid white !important; box-shadow:0 8px 25px rgba(2,132,199,0.5) !important; cursor:pointer !important; z-index:99999 !important; display:flex !important; align-items:center !important; justify-content:center !important; font-size:1.4rem !important; transition:all 0.3s cubic-bezier(0.4, 0, 0.2, 1) !important;';
    fab.innerHTML = '<i class="fas fa-pencil-alt"></i>';
    fab.onclick = toggleInlineEditing;
    document.body.appendChild(fab);
  }

  if (!document.getElementById('admin-toolbar')) {
    const toolbar = document.createElement('div');
    toolbar.id = 'admin-toolbar';
    toolbar.className = 'admin-toolbar';
    toolbar.style.cssText = 'position:fixed !important; bottom:0 !important; top:auto !important; left:0 !important; width:100% !important; height:auto !important; max-height:75px !important; background:#0f172a !important; color:white !important; padding:10px 24px !important; z-index:9999 !important; display:none; align-items:center; justify-content:space-between; box-shadow:0 -4px 20px rgba(0,0,0,0.4) !important; font-family:sans-serif; flex-wrap:wrap; gap:10px; box-sizing:border-box !important;';
    toolbar.innerHTML = `
      <div style="display:flex; align-items:center; gap:10px; font-weight:bold; color:#0284c7;">
        <i class="fas fa-user-shield"></i> CHẾ ĐỘ QUẢN TRỊ WEBSITE
      </div>
      <div style="display:flex; align-items:center; gap:12px; flex-wrap:wrap;">
        <button onclick="toggleInlineEditing()" style="background:#0284c7; color:white; border:none; padding:8px 16px; border-radius:8px; font-weight:bold; cursor:pointer; display:flex; align-items:center; gap:6px;">
          <i class="fas fa-pencil-alt"></i> Chỉnh Sửa Trực Tiếp (Cây Bút)
        </button>
        <button onclick="changeGuidebookPdfUrl()" style="background:#0369a1; color:white; border:none; padding:8px 16px; border-radius:8px; font-weight:bold; cursor:pointer; display:flex; align-items:center; gap:6px;">
          <i class="fas fa-file-pdf"></i> Up File Cẩm Nang PDF (Flipbook)
        </button>
        <button onclick="changeHeroImage()" style="background:#0284c7; color:white; border:none; padding:8px 16px; border-radius:8px; font-weight:bold; cursor:pointer; display:flex; align-items:center; gap:6px;">
          <i class="fas fa-image"></i> Đổi Ảnh Bìa (Google Drive)
        </button>
        <button onclick="saveEdits()" style="background:#10b981; color:white; border:none; padding:8px 16px; border-radius:8px; font-weight:bold; cursor:pointer; display:flex; align-items:center; gap:6px;">
          <i class="fas fa-save"></i> Lưu Thay Đổi
        </button>
        <button onclick="cancelEdits()" style="background:#64748b; color:white; border:none; padding:8px 16px; border-radius:8px; font-weight:bold; cursor:pointer;">
          Hủy
        </button>
        <button onclick="adminLogout()" style="background:#ef4444; color:white; border:none; padding:8px 16px; border-radius:8px; font-weight:bold; cursor:pointer;">
          Đăng xuất
        </button>
      </div>
    `;
    document.body.appendChild(toolbar);
  }

  if (!document.getElementById('toast')) {
    const toast = document.createElement('div');
    toast.id = 'toast';
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
}

function toggleInlineEditing() {
  const fab = document.getElementById('admin-pencil-fab');
  const isLogged = localStorage.getItem('admin_logged_in') === 'true';

  if (!editMode) {
    if (!isLogged) {
      const pass = prompt("🔐 Nhập Mật Khẩu Quản Trị để bật Chế Độ Chỉnh Sửa Cây Bút trên trang:", "");
      if (pass !== '26031931') {
        if (pass !== null) alert("❌ Mật khẩu Quản trị không chính xác!");
        return;
      }
      localStorage.setItem('admin_logged_in', 'true');
    }

    startEditing();
    const tb = document.getElementById('admin-toolbar');
    if (tb) tb.style.display = 'flex';

    if (fab) {
      fab.style.background = '#10b981';
      fab.innerHTML = '<i class="fas fa-save"></i>';
      fab.title = 'Bấm để Lưu tất cả thay đổi trên trang';
    }
    showToast("✏️ ĐÃ BẬT CHẾ ĐỘ CHỈNH SỬA TRỰC TIẾP! Bấm vào dòng chữ bất kỳ để sửa.");
  } else {
    saveEdits();
    if (fab) {
      fab.style.background = '#0284c7';
      fab.innerHTML = '<i class="fas fa-pencil-alt"></i>';
      fab.title = 'Bấm để Bật chế độ chỉnh sửa cây bút';
    }
  }
}

async function changeGuidebookPdfUrl() {
  const currentUrl = window.currentPdfUrl || '';
  const inputUrl = prompt(
    "Nhập link File Cẩm Nang PDF mới (dán link Google Drive PDF hoặc URL file .pdf trực tiếp):\n\nVí dụ Google Drive: https://drive.google.com/file/d/1ABC.../view?usp=sharing",
    currentUrl
  );

  if (inputUrl && inputUrl.trim()) {
    let rawUrl = inputUrl.trim();
    let pdfUrl = rawUrl;

    const driveMatch = rawUrl.match(/\/d\/([a-zA-Z0-9_-]+)/) || rawUrl.match(/id=([a-zA-Z0-9_-]+)/);
    if (driveMatch) {
      const fileId = driveMatch[1];
      pdfUrl = `https://drive.google.com/uc?export=download&id=${fileId}`;
    }

    try {
      await db.collection('siteConfig').doc('main').set({
        pdfUrl: pdfUrl,
        guidebookPdfUrl: pdfUrl,
        guidebookPdfRawUrl: rawUrl
      }, { merge: true });

      showToast("📄 Đã cập nhật File Cẩm nang PDF (Flipbook) thành công!");
      setTimeout(() => {
        if (window.location.pathname.includes('cam-nang-so.html')) {
          window.location.reload();
        } else {
          window.location.href = 'cam-nang-so.html';
        }
      }, 1200);
    } catch(e) {
      console.error("Lỗi khi lưu PDF URL:", e);
      showToast("Lỗi khi lưu PDF URL!");
    }
  }
}

async function checkAdminStatus() {
  injectAdminUI();
  
  // Check if admin is logged in via persistent localStorage session
  const isLogged = localStorage.getItem('admin_logged_in') === 'true';

  if (isLogged) {
    const tb = document.getElementById('admin-toolbar');
    if (tb) tb.style.display = 'flex';
    const fab = document.getElementById('admin-pencil-fab');
    if (fab) fab.style.display = 'flex';
    const overlay = document.getElementById('admin-login-overlay');
    if (overlay) overlay.style.display = 'none';
    startEditing();
  }

  auth.onAuthStateChanged(user => {
    if (user || isLogged) {
      localStorage.setItem('admin_logged_in', 'true');
      const tb = document.getElementById('admin-toolbar');
      if (tb) tb.style.display = 'flex';
      const fab = document.getElementById('admin-pencil-fab');
      if (fab) fab.style.display = 'flex';
      const overlay = document.getElementById('admin-login-overlay');
      if (overlay) overlay.style.display = 'none';
      startEditing();
    } else {
      const tb = document.getElementById('admin-toolbar');
      if (tb) tb.style.display = 'none';
      const fab = document.getElementById('admin-pencil-fab');
      if (fab) fab.style.display = 'none';
      editMode = false;
    }
  });
}

function adminLogin() {
  const u = document.getElementById('admin-user').value;
  const p = document.getElementById('admin-pass').value;
  if(u === 'cttnyouthuel2026' && p === '26031931') {
    localStorage.setItem('admin_logged_in', 'true');
    auth.signInAnonymously().then(() => {
      showToast("Đăng nhập quản trị thành công!");
      checkAdminStatus();
    }).catch(e => {
      localStorage.setItem('admin_logged_in', 'true');
      checkAdminStatus();
    });
  } else {
    const errEl = document.getElementById('admin-error');
    if (errEl) errEl.style.display = 'block';
  }
}

function adminLogout() {
  localStorage.removeItem('admin_logged_in');
  auth.signOut().then(() => {
    window.location.reload();
  }).catch(() => {
    window.location.reload();
  });
}

function startEditing() {
  editMode = true;
  const pagePath = window.location.pathname.split('/').pop().replace('.html', '') || 'index';
  
  let idx = 0;
  document.querySelectorAll('h1, h2, h3, h4, h5, h6, p, span.stat-value, .note-desc-text, .tip-card p, .rule-item p, .overview-block p, [data-editable]').forEach(el => {
    // Ignore navbar and toolbar elements
    if (el.closest('#navbar') || el.closest('#admin-toolbar') || el.closest('.site-footer') || el.classList.contains('lang-toggle-btn')) return;
    
    let key = el.id || el.getAttribute('data-editable') || el.getAttribute('data-edit-key');
    if (!key) {
      key = `${pagePath}_text_${idx++}`;
      el.setAttribute('data-edit-key', key);
    }
    
    originalContent[key] = el.innerHTML;
    el.contentEditable = true;
    el.style.outline = '2px dashed #0284c7';
    el.style.outlineOffset = '2px';
    el.style.cursor = 'text';
  });

  // Attach click handler to images for Google Drive upload/change
  document.querySelectorAll('img').forEach((img, i) => {
    if (img.classList.contains('logo-img') || img.classList.contains('footer-logo')) return;
    
    let imgKey = img.id || img.getAttribute('data-editable') || img.getAttribute('data-img-key');
    if (!imgKey) {
      imgKey = `${pagePath}_img_${i}`;
      img.setAttribute('data-img-key', imgKey);
    }

    img.style.cursor = 'pointer';
    img.title = 'Bấm để đổi ảnh bằng link Google Drive';
    img.onclick = (e) => {
      if (editMode) {
        e.preventDefault();
        e.stopPropagation();
        changeImgUrl(img);
      }
    };
  });

  showToast("✏️ CHẾ ĐỘ CHỈNH SỬA: Bấm trực tiếp vào bất kỳ dòng chữ nào để sửa, bấm vào ảnh để dán link Google Drive mới!");
}

function changeImgUrl(imgEl) {
  const currentUrl = imgEl.src;
  const url = prompt("Nhập link ảnh mới (dán link Google Drive hoặc URL ảnh bất kỳ):", currentUrl);
  if (url && url.trim()) {
    const convertedUrl = driveToImg(url.trim());
    imgEl.src = convertedUrl;
    imgEl.setAttribute('data-img-src', url.trim());
    showToast("Đã cập nhật ảnh Google Drive mới!");
  }
}

function cancelEdits() {
  document.querySelectorAll('[contenteditable="true"]').forEach(el => {
    el.contentEditable = false;
    el.style.outline = 'none';
    const key = el.id || el.getAttribute('data-editable') || el.getAttribute('data-edit-key');
    if (key && originalContent[key]) {
      el.innerHTML = originalContent[key];
    }
  });
  editMode = false;
  showToast("Đã hủy các thay đổi!");
}

async function saveEdits() {
  const data = {};
  document.querySelectorAll('[data-edit-key], [data-editable], [id]').forEach(el => {
    if (el.isContentEditable) {
      const key = el.id || el.getAttribute('data-editable') || el.getAttribute('data-edit-key');
      if (key) {
        data[key] = el.innerHTML;
        el.contentEditable = false;
        el.style.outline = 'none';
      }
    }
  });

  // Save image changes
  document.querySelectorAll('img[data-img-src]').forEach(img => {
    const imgKey = img.id || img.getAttribute('data-editable') || img.getAttribute('data-img-key') || 'heroBgImg';
    data[imgKey] = img.getAttribute('data-img-src');
  });

  editMode = false;

  try {
    await db.collection('siteConfig').doc('main').set(data, {merge: true});
    showToast("💾 ĐÃ LƯU TẤT CẢ NỘI DUNG & ẢNH GOOGLE DRIVE THÀNH CÔNG!");
    setTimeout(() => {
      checkAdminStatus();
    }, 1000);
  } catch(e) {
    showToast("Lỗi khi lưu dữ liệu lên Firestore!");
    console.error(e);
  }
}

function changeHeroImage() {
  const heroImg = document.getElementById('hero-bg-img') || document.querySelector('.page-banner img') || document.querySelector('img');
  if (heroImg) {
    changeImgUrl(heroImg);
  } else {
    const url = prompt("Nhập link ảnh Google Drive làm Ảnh bìa:");
    if(url) {
      showToast("Đã cập nhật ảnh!");
    }
  }
}

async function loadSiteConfig() {
  try {
    const doc = await db.collection('siteConfig').doc('main').get();
    if(doc.exists) {
      const data = doc.data();
      
      const pagePath = window.location.pathname.split('/').pop().replace('.html', '') || 'index';
      let idx = 0;
      
      document.querySelectorAll('h1, h2, h3, h4, h5, h6, p, span.stat-value, .note-desc-text, .tip-card p, .rule-item p, .overview-block p, [data-editable]').forEach(el => {
        if (el.closest('#navbar') || el.closest('#admin-toolbar') || el.closest('.site-footer')) return;
        let key = el.id || el.getAttribute('data-editable') || el.getAttribute('data-edit-key');
        if (!key) {
          key = `${pagePath}_text_${idx++}`;
          el.setAttribute('data-edit-key', key);
        }
        if (data[key]) {
          el.innerHTML = data[key];
        }
      });

      document.querySelectorAll('img').forEach((img, i) => {
        let imgKey = img.id || img.getAttribute('data-editable') || img.getAttribute('data-img-key');
        if (!imgKey) {
          imgKey = `${pagePath}_img_${i}`;
          img.setAttribute('data-img-key', imgKey);
        }
        if (data[imgKey]) {
          img.src = driveToImg(data[imgKey]);
        }
      });

      if(data.heroBgImg) {
        const heroImg = document.getElementById('hero-bg-img');
        if (heroImg) heroImg.src = driveToImg(data.heroBgImg);
      }
    }
  } catch(e) {
    console.error("Lỗi nạp cấu hình trang:", e);
  }
}

// Scroll spy & Fab
window.addEventListener('scroll', () => {
  const nav = document.getElementById('navbar');
  if(window.scrollY > 50) {
    nav.style.boxShadow = 'var(--shadow)';
  } else {
    nav.style.boxShadow = 'var(--shadow-sm)';
  }

  const fab = document.getElementById('scroll-top-fab');
  if(window.scrollY > 300) {
    fab.classList.add('visible');
  } else {
    fab.classList.remove('visible');
  }
  
  // simple spy
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
  
  let current = '';
  sections.forEach(sec => {
    const top = sec.offsetTop - 100;
    if(window.scrollY >= top) {
      current = sec.getAttribute('id');
    }
  });

  navLinks.forEach(a => {
    a.classList.remove('active');
    if(a.getAttribute('href') === `#${current}`) {
      a.classList.add('active');
    }
  });
});

function showToast(msg) {
  const t = document.getElementById('toast');
  t.innerText = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3000);
}

// Auto init map on DOMContentLoaded so it loads instantly without waiting for images
document.addEventListener('DOMContentLoaded', () => {
  try { initOverviewMap(); } catch(e) {}
});

// Init
window.onload = () => {
  if (!map) {
    try { initOverviewMap(); } catch(e) { console.error("Map init error:", e); }
  } else {
    try { map.invalidateSize(); } catch(e) {}
  }
  try { loadSiteConfig(); } catch(e) {}
  try { checkAdminStatus(); } catch(e) {}
  try { applyLanguage(); } catch(e) {}
};
