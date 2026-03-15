const campuses = [
  {
    id: "c1",
    name: "科创大学",
    aliases: ["科创", "科创大", "科创大学"],
    centerPhone: "020-8111 1001",
    center: [23.0497, 113.3922],
    polygon: [
      [23.0518, 113.3888],
      [23.0523, 113.3948],
      [23.0486, 113.3967],
      [23.0469, 113.3917],
    ],
  },
  {
    id: "c2",
    name: "理工学院",
    aliases: ["理工", "理工大学", "理工学院"],
    centerPhone: "020-8222 2002",
    center: [23.0555, 113.4008],
    polygon: [
      [23.0573, 113.3975],
      [23.0585, 113.4036],
      [23.0545, 113.4059],
      [23.0529, 113.4004],
    ],
  },
  {
    id: "c3",
    name: "文理大学",
    aliases: ["文理", "文理大学", "文理学院"],
    centerPhone: "020-8333 3003",
    center: [23.0438, 113.4048],
    polygon: [
      [23.0462, 113.4012],
      [23.0469, 113.4078],
      [23.0428, 113.4094],
      [23.0408, 113.4046],
    ],
  },
];

const spots = [
  {
    id: "s1",
    name: "科创一食堂",
    campusId: "c1",
    type: "canteen",
    cuisine: "综合",
    rating: 4.6,
    scoreCount: 325,
    navCount: 1230,
    distance: 320,
    avgPrice: 18,
    open: true,
    openHours: "06:30-21:30",
    serveMins: 7,
    occupancy: 72,
    stalls: [
      { name: "北方面馆", cuisine: "面食", avgPrice: 16, queue: "中等", signature: "牛肉面" },
      { name: "广式烧味", cuisine: "粤菜", avgPrice: 22, queue: "较快", signature: "叉烧饭" },
      { name: "川湘小炒", cuisine: "川湘", avgPrice: 24, queue: "较慢", signature: "回锅肉" },
      { name: "轻食沙拉", cuisine: "轻食", avgPrice: 20, queue: "较快", signature: "鸡胸沙拉" },
      { name: "麻辣烫档", cuisine: "麻辣烫", avgPrice: 18, queue: "中等", signature: "自选麻辣烫" },
      { name: "铁板饭档", cuisine: "简餐", avgPrice: 19, queue: "较慢", signature: "黑椒鸡排饭" },
      { name: "砂锅粥档", cuisine: "粥粉面", avgPrice: 15, queue: "较快", signature: "皮蛋瘦肉粥" },
      { name: "东北饺子", cuisine: "北方菜", avgPrice: 17, queue: "中等", signature: "三鲜水饺" },
      { name: "港式茶餐", cuisine: "港式", avgPrice: 21, queue: "中等", signature: "黯然销魂饭" },
      { name: "水果酸奶吧", cuisine: "饮品", avgPrice: 14, queue: "较快", signature: "酸奶水果杯" },
    ],
    lat: 23.0506,
    lng: 113.3928,
  },
  {
    id: "s2",
    name: "理工北苑食堂",
    campusId: "c2",
    type: "canteen",
    cuisine: "综合",
    rating: 4.4,
    scoreCount: 276,
    navCount: 1088,
    distance: 760,
    avgPrice: 16,
    open: true,
    openHours: "07:00-22:00",
    serveMins: 9,
    occupancy: 63,
    stalls: [
      { name: "城大食坊", cuisine: "综合", avgPrice: 18, queue: "中等", signature: "双拼套餐" },
      { name: "日式盖饭", cuisine: "日式", avgPrice: 26, queue: "中等", signature: "照烧鸡腿饭" },
      { name: "云南米线", cuisine: "米线", avgPrice: 17, queue: "较快", signature: "过桥米线" },
      { name: "新疆风味", cuisine: "西北菜", avgPrice: 23, queue: "较慢", signature: "羊肉抓饭" },
      { name: "韩式拌饭", cuisine: "韩餐", avgPrice: 25, queue: "中等", signature: "石锅拌饭" },
      { name: "蒸菜营养档", cuisine: "健康餐", avgPrice: 20, queue: "较快", signature: "蒸排骨套餐" },
      { name: "香锅冒菜", cuisine: "川味", avgPrice: 21, queue: "较慢", signature: "麻辣香锅" },
      { name: "卤味饭档", cuisine: "卤味", avgPrice: 19, queue: "较快", signature: "卤肉双拼饭" },
      { name: "汤粉档口", cuisine: "粉面", avgPrice: 16, queue: "中等", signature: "牛腩河粉" },
      { name: "甜品糖水", cuisine: "甜品", avgPrice: 13, queue: "较快", signature: "杨枝甘露" },
    ],
    lat: 23.0562,
    lng: 113.4015,
  },
  {
    id: "s3",
    name: "文理西区食堂",
    campusId: "c3",
    type: "canteen",
    cuisine: "综合",
    rating: 4.5,
    scoreCount: 310,
    navCount: 988,
    distance: 1180,
    avgPrice: 20,
    open: true,
    openHours: "06:45-21:45",
    serveMins: 8,
    occupancy: 81,
    stalls: [
      { name: "文理快餐", cuisine: "简餐", avgPrice: 18, queue: "较慢", signature: "鸡扒双拼饭" },
      { name: "兰州拉面", cuisine: "面食", avgPrice: 15, queue: "中等", signature: "牛肉拉面" },
      { name: "海南鸡饭", cuisine: "东南亚", avgPrice: 22, queue: "中等", signature: "海南鸡腿饭" },
      { name: "烤鱼饭档", cuisine: "川菜", avgPrice: 27, queue: "较慢", signature: "青花椒烤鱼饭" },
      { name: "铁板意面", cuisine: "西式", avgPrice: 23, queue: "较快", signature: "番茄肉酱意面" },
      { name: "潮汕粿条", cuisine: "潮汕", avgPrice: 17, queue: "中等", signature: "牛肉粿条汤" },
      { name: "煲仔饭档", cuisine: "粤式", avgPrice: 24, queue: "较慢", signature: "腊味煲仔饭" },
      { name: "炸物小食", cuisine: "小吃", avgPrice: 14, queue: "较快", signature: "鸡米花套餐" },
      { name: "清真窗口", cuisine: "清真", avgPrice: 20, queue: "中等", signature: "孜然牛肉饭" },
      { name: "果切饮品", cuisine: "饮品", avgPrice: 12, queue: "较快", signature: "鲜果拼盘" },
    ],
    lat: 23.0444,
    lng: 113.4056,
  },
  {
    id: "s4",
    name: "阿强牛肉面",
    campusId: "c1",
    type: "restaurant",
    cuisine: "面食",
    rating: 4.7,
    scoreCount: 193,
    navCount: 1290,
    distance: 410,
    avgPrice: 24,
    open: true,
    openHours: "10:00-23:00",
    serveMins: 6,
    occupancy: 56,
    lat: 23.0493,
    lng: 113.3948,
  },
  {
    id: "s5",
    name: "轻食能量碗",
    campusId: "c2",
    type: "restaurant",
    cuisine: "轻食",
    rating: 4.3,
    scoreCount: 141,
    navCount: 667,
    distance: 930,
    avgPrice: 32,
    open: true,
    openHours: "09:30-20:30",
    serveMins: 5,
    occupancy: 39,
    lat: 23.0542,
    lng: 113.4021,
  },
  {
    id: "s6",
    name: "川味小炒馆",
    campusId: "c3",
    type: "restaurant",
    cuisine: "川菜",
    rating: 4.8,
    scoreCount: 412,
    navCount: 1328,
    distance: 1370,
    avgPrice: 42,
    open: false,
    openHours: "11:00-14:00, 17:00-22:30",
    serveMins: 11,
    occupancy: 88,
    lat: 23.0432,
    lng: 113.4079,
  },
  {
    id: "s7",
    name: "广式烧腊饭",
    campusId: "c2",
    type: "restaurant",
    cuisine: "粤式",
    rating: 4.6,
    scoreCount: 222,
    navCount: 851,
    distance: 850,
    avgPrice: 28,
    open: true,
    openHours: "10:30-21:30",
    serveMins: 7,
    occupancy: 58,
    lat: 23.0551,
    lng: 113.4038,
  },
  {
    id: "s8",
    name: "深夜馄饨店",
    campusId: "c1",
    type: "restaurant",
    cuisine: "夜宵",
    rating: 4.5,
    scoreCount: 204,
    navCount: 902,
    distance: 540,
    avgPrice: 19,
    open: true,
    openHours: "18:00-02:00",
    serveMins: 4,
    occupancy: 44,
    lat: 23.048,
    lng: 113.3906,
  },
];

const state = {
  activeSpotId: null,
  tab: "search",
  keyword: "",
  campus: "all",
  distance: "all",
  status: "all",
  price: "all",
  scene: "default",
  ranking: "navCount",
  rankingCampus: "all",
  rankingCuisine: "all",
  favorites: new Set(),
  recommendedStallKey: "",
  autoExpandSpotId: "",
  collapseStallsInSearch: false,
  smartRecommendation: null,
  listFocusMode: false,
  navigationTarget: null,
  stallVotes: {},
};

const WALK_METERS_PER_MIN = 80;
const STALL_VOTES_STORAGE_KEY = "campus_food_stall_votes";

const mapCanvas = document.getElementById("mapCanvas");
const layout = document.querySelector(".layout");
const panelSection = document.getElementById("panelSection");
const panelGrabber = document.getElementById("panelGrabber");
const resultList = document.getElementById("resultList");
const rankingList = document.getElementById("rankingList");
const template = document.getElementById("itemCardTemplate");

const searchInput = document.getElementById("searchInput");
const campusFilter = document.getElementById("campusFilter");
const distanceFilter = document.getElementById("distanceFilter");
const statusFilter = document.getElementById("statusFilter");
const priceFilter = document.getElementById("priceFilter");
const rankingType = document.getElementById("rankingType");
const rankingCampusFilter = document.getElementById("rankingCampusFilter");
const rankingCuisineFilter = document.getElementById("rankingCuisineFilter");
const toggleStallViewBtn = document.getElementById("toggleStallViewBtn");
const smartResultCard = document.getElementById("smartResultCard");
const smartResultTitle = document.getElementById("smartResultTitle");
const smartResultReason = document.getElementById("smartResultReason");
const smartGoBtn = document.getElementById("smartGoBtn");
const smartChangeBtn = document.getElementById("smartChangeBtn");
const smartCloseBtn = document.getElementById("smartCloseBtn");
const smartDetailActions = document.getElementById("smartDetailActions");
const viewModeBtn = document.getElementById("viewModeBtn");
const mapFoodStrip = document.getElementById("mapFoodStrip");
const navModeBar = document.getElementById("navModeBar");
const navModeText = document.getElementById("navModeText");
const exitNavBtn = document.getElementById("exitNavBtn");
const hotlineChip = document.getElementById("hotlineChip");
const directionTag = document.getElementById("directionTag");
const mapLegend = document.getElementById("mapLegend");
const legendCanteenItem = document.getElementById("legendCanteenItem");
const legendRouteItem = document.getElementById("legendRouteItem");
const sheetSnapPoints = [34, 58, 84];
const sheetCollapsedPercent = 12;
const myLocation = [23.0498, 113.3922];

let map = null;
let lightTileLayer = null;
let darkTileLayer = null;
let myMarker = null;
let campusLayers = [];
const campusCenterMarkers = new Map();
const spotMarkers = new Map();
const routeLines = new Map();

function getAvailableSpots() {
  return spots.filter((spot) => spot.type === "canteen");
}

function getAvailableStalls() {
  const stalls = [];
  getAvailableSpots().forEach((spot) => {
    const spotStalls = Array.isArray(spot.stalls) ? spot.stalls : [];
    spotStalls.forEach((stall) => {
      const ratings = getStallRatings(stall, spot.id);
      const dishes = getStallPopularDishes(stall).sort((a, b) => b.popularity - a.popularity);
      const totalReviews = ratings.good + ratings.ok + ratings.bad;
      const score = totalReviews ? (ratings.good * 5 + ratings.ok * 3 + ratings.bad) / totalReviews : 0;
      stalls.push({
        ...stall,
        spotId: spot.id,
        spotName: spot.name,
        campusId: spot.campusId,
        campusName: getCampusName(spot.campusId),
        distance: spot.distance,
        serveMins: spot.serveMins,
        open: spot.open,
        navCount: spot.navCount,
        popularityScore: ratings.good * 2 + ratings.ok - ratings.bad + (dishes[0]?.popularity || 0),
        ratingScore: Number(score.toFixed(2)),
        ratings,
        topDish: dishes[0] || null,
      });
    });
  });
  return stalls;
}

function boot() {
  initStallVotes();
  initTheme();
  initBottomSheet();
  initCampusFilter();
  initRankingFilters();
  applySharedStateFromUrl();
  renderMap();
  refreshSpotDistances();
  renderSearchResults();
  renderRanking();
  renderSmartRecommendationCard();
  if (state.activeSpotId) {
    const spot = getAvailableSpots().find((x) => x.id === state.activeSpotId);
    if (spot) {
      snapSheetTo(84);
      focusSpotOnMap(spot, 16);
    }
  }
  bindEvents();
  updateNavigationModeUi();
}

function initTheme() {
  const saved = localStorage.getItem("campus_food_theme");
  const darkPreferred = window.matchMedia("(prefers-color-scheme: dark)").matches;
  if (saved === "dark" || (!saved && darkPreferred)) {
    document.body.classList.add("dark");
    document.getElementById("themeToggle").textContent = "☀️";
  }
}

function initCampusFilter() {
  campuses.forEach((campus) => {
    const option = document.createElement("option");
    option.value = campus.id;
    option.textContent = campus.name;
    campusFilter.appendChild(option);
  });
}

function initRankingFilters() {
  campuses.forEach((campus) => {
    const option = document.createElement("option");
    option.value = campus.id;
    option.textContent = campus.name;
    rankingCampusFilter.appendChild(option);
  });

  const cuisines = [...new Set(getAvailableStalls().map((stall) => stall.cuisine))];
  cuisines.forEach((cuisine) => {
    const option = document.createElement("option");
    option.value = cuisine;
    option.textContent = cuisine;
    rankingCuisineFilter.appendChild(option);
  });
}

function bindEvents() {
  document.getElementById("themeToggle").addEventListener("click", () => {
    document.body.classList.toggle("dark");
    const isDark = document.body.classList.contains("dark");
    localStorage.setItem("campus_food_theme", isDark ? "dark" : "light");
    document.getElementById("themeToggle").textContent = isDark ? "☀️" : "🌙";
    syncMapTheme();
  });

  document.getElementById("locateBtn").addEventListener("click", () => {
    resetFilters();
    applyScene("fast");
    flyToMyLocation();
    renderSearchResults();
  });

  viewModeBtn.addEventListener("click", () => {
    state.listFocusMode = !state.listFocusMode;
    layout.classList.toggle("list-focus", state.listFocusMode);
    viewModeBtn.textContent = state.listFocusMode ? "返回地图" : "专注列表";
    if (state.listFocusMode) {
      snapSheetTo(84);
    } else {
      snapSheetTo(58);
    }
  });

  exitNavBtn.addEventListener("click", () => {
    state.navigationTarget = null;
    updateNavigationModeUi();
    snapSheetTo(58);
    resetDirectionTag();
    showToast("已退出导航模式");
  });

  document.getElementById("resetBtn").addEventListener("click", () => {
    resetFilters();
    renderSearchResults();
    showToast("已重置筛选");
  });

  toggleStallViewBtn.addEventListener("click", () => {
    state.collapseStallsInSearch = !state.collapseStallsInSearch;
    syncStallViewToggleText();
    renderSearchResults();
  });

  document.querySelectorAll(".scene-btn[data-scene]").forEach((btn) => {
    btn.addEventListener("click", () => {
      applyScene(btn.dataset.scene);
      renderSearchResults();
      renderSmartRecommendationCard();
    });
  });

  document.getElementById("smartPickBtn").addEventListener("click", () => runSmartPick(false));
  smartChangeBtn.addEventListener("click", () => runSmartPick(true));
  smartGoBtn.addEventListener("click", () => {
    const picked = state.smartRecommendation || pickSceneRecommendation();
    if (!picked) return;
    startNavigationToStall(picked.spot, picked.stall.name);
    showToast(`进入导航：${picked.stall.name}（${picked.spot.name}）`);
  });
  smartCloseBtn.addEventListener("click", () => {
    state.smartRecommendation = null;
    renderSmartRecommendationCard();
  });

  document.querySelectorAll(".tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      switchTab(btn.dataset.tab);
      snapSheetTo(58);
    });
  });

  document.getElementById("searchBtn").addEventListener("click", () => {
    state.keyword = searchInput.value.trim();
    switchTab("search");
    snapSheetTo(58);
    renderSearchResults();
  });
  searchInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      state.keyword = searchInput.value.trim();
      switchTab("search");
      snapSheetTo(58);
      renderSearchResults();
    }
  });

  campusFilter.addEventListener("change", (e) => {
    state.campus = e.target.value;
    renderSearchResults();
  });
  distanceFilter.addEventListener("change", (e) => {
    state.distance = e.target.value;
    renderSearchResults();
  });
  statusFilter.addEventListener("change", (e) => {
    state.status = e.target.value;
    renderSearchResults();
  });
  priceFilter.addEventListener("change", (e) => {
    state.price = e.target.value;
    renderSearchResults();
  });

  rankingType.addEventListener("change", (e) => {
    state.ranking = e.target.value;
    renderRanking();
  });
  rankingCampusFilter.addEventListener("change", (e) => {
    state.rankingCampus = e.target.value;
    renderRanking();
  });
  rankingCuisineFilter.addEventListener("change", (e) => {
    state.rankingCuisine = e.target.value;
    renderRanking();
  });
}

function initBottomSheet() {
  const saved = Number(localStorage.getItem("campus_food_sheet_height_pct"));
  const initial = Number.isFinite(saved) ? saved : 58;
  setSheetHeight(initial, true);

  const dragState = {
    active: false,
    startY: 0,
    startHeightPx: 0,
  };

  function startDrag(e, captureTarget) {
    dragState.active = true;
    dragState.startY = e.clientY;
    dragState.startHeightPx = panelSection.getBoundingClientRect().height;
    panelSection.classList.add("dragging");
    captureTarget.setPointerCapture(e.pointerId);
  }

  panelGrabber.addEventListener("pointerdown", (e) => {
    startDrag(e, panelGrabber);
  });

  // Support dragging from panel body (not only from the grabber).
  panelSection.addEventListener("pointerdown", (e) => {
    if (e.target === panelGrabber || panelGrabber.contains(e.target)) return;
    const isInteractive = Boolean(e.target.closest("button, input, select, textarea, a"));
    const isScrollableList = Boolean(e.target.closest(".result-list, .ranking-list"));
    const collapsed = getCurrentSheetHeightPct() <= 40;
    if ((isInteractive || isScrollableList) && !collapsed) return;
    startDrag(e, panelSection);
  });

  function onPointerMove(e) {
    if (!dragState.active) return;
    const delta = dragState.startY - e.clientY;
    const nextHeightPx = dragState.startHeightPx + delta;
    const pct = (nextHeightPx / layout.clientHeight) * 100;
    setSheetHeight(pct, false);
  }

  function finishDrag() {
    if (!dragState.active) return;
    dragState.active = false;
    panelSection.classList.remove("dragging");
    const current = getCurrentSheetHeightPct();
    const nearest = sheetSnapPoints.reduce((best, point) =>
      Math.abs(point - current) < Math.abs(best - current) ? point : best
    );
    snapSheetTo(nearest);
  }

  panelGrabber.addEventListener("pointermove", onPointerMove);
  panelSection.addEventListener("pointermove", onPointerMove);
  panelGrabber.addEventListener("pointerup", finishDrag);
  panelGrabber.addEventListener("pointercancel", finishDrag);
  panelSection.addEventListener("pointerup", finishDrag);
  panelSection.addEventListener("pointercancel", finishDrag);

  // Desktop double-click quick toggle.
  panelGrabber.addEventListener("dblclick", () => {
    toggleHalfFullSheet();
  });

  // Mobile fallback: double tap on grabber.
  let lastTapAt = 0;
  panelGrabber.addEventListener("click", () => {
    const now = Date.now();
    if (now - lastTapAt < 320) {
      toggleHalfFullSheet();
      lastTapAt = 0;
      return;
    }
    lastTapAt = now;
  });

  window.addEventListener("resize", () => {
    const current = getCurrentSheetHeightPct();
    setSheetHeight(current, true);
  });
}

function getCurrentSheetHeightPct() {
  return (panelSection.getBoundingClientRect().height / layout.clientHeight) * 100;
}

function setSheetHeight(percent, withTransition) {
  const next = Math.max(sheetCollapsedPercent, Math.min(88, percent));
  if (!withTransition) panelSection.classList.add("dragging");
  panelSection.style.height = `${next}%`;
}

function snapSheetTo(percent) {
  panelSection.classList.remove("dragging");
  setSheetHeight(percent, true);
  localStorage.setItem("campus_food_sheet_height_pct", String(Math.round(percent)));
}

function toggleHalfFullSheet() {
  const current = getCurrentSheetHeightPct();
  const target = current < 70 ? 84 : 58;
  snapSheetTo(target);
}

function switchTab(tab) {
  state.tab = tab;
  document.querySelectorAll(".tab").forEach((x) => x.classList.remove("active"));
  document.querySelector(`[data-tab="${tab}"]`).classList.add("active");

  document.querySelectorAll(".tab-content").forEach((x) => x.classList.remove("active"));
  document.getElementById(tab === "search" ? "searchTab" : "rankingTab").classList.add("active");
}

function renderMap() {
  if (!window.L) {
    mapCanvas.insertAdjacentHTML(
      "beforeend",
      '<div class="map-fallback">地图资源加载失败，请检查网络后刷新页面。</div>'
    );
    return;
  }
  if (!map) {
    initLeafletMap();
  }
  refreshSpotDistances();
  updateMapMarkersState();
  renderMapFoodStrip();
}

function initLeafletMap() {
  map = window.L.map("mapCanvas", {
    zoomControl: false,
    attributionControl: false,
    scrollWheelZoom: false,
    doubleClickZoom: false,
    minZoom: 14,
    maxZoom: 17,
  }).setView(myLocation, 15);

  lightTileLayer = window.L.tileLayer("https://{s}.basemaps.cartocdn.com/light_nolabels/{z}/{x}/{y}{r}.png", {
    maxZoom: 19,
  });
  darkTileLayer = window.L.tileLayer(
    "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png",
    { maxZoom: 19 }
  );
  syncMapTheme();

  const campusBounds = window.L.latLngBounds([]);
  campuses.forEach((campus) => campus.polygon.forEach((point) => campusBounds.extend(point)));
  map.setMaxBounds(campusBounds.pad(0.2));
  map.on("mousedown", () => {
    if (state.tab === "search") {
      snapSheetTo(34);
    }
  });
  map.on("zoomend", () => updateLegendByZoom());
  const mapSwipeState = {
    active: false,
    pointerId: null,
    startY: 0,
  };
  mapCanvas.addEventListener("pointerdown", (e) => {
    if (e.button !== 0) return;
    mapSwipeState.active = true;
    mapSwipeState.pointerId = e.pointerId;
    mapSwipeState.startY = e.clientY;
  });
  mapCanvas.addEventListener("pointerup", (e) => {
    if (!mapSwipeState.active || mapSwipeState.pointerId !== e.pointerId) return;
    const deltaY = mapSwipeState.startY - e.clientY;
    mapSwipeState.active = false;
    mapSwipeState.pointerId = null;
    if (Math.abs(deltaY) < 36) return;
    if (deltaY > 0) {
      snapSheetTo(58);
      return;
    }
    snapSheetTo(sheetCollapsedPercent);
  });
  mapCanvas.addEventListener("pointercancel", () => {
    mapSwipeState.active = false;
    mapSwipeState.pointerId = null;
  });

  myMarker = window.L.marker(myLocation, {
    icon: createMyLocationIcon(),
    keyboard: false,
    zIndexOffset: 1200,
  })
    .addTo(map)
    .bindPopup('<div class="spot-popup"><div class="title">我的位置</div>图书馆南门</div>');

  campusLayers = campuses.map((campus) => {
    const layer = window.L.polygon(campus.polygon, {
      color: "#2f6bff",
      weight: 1.2,
      fillOpacity: 0.12,
    })
      .addTo(map)
      .bindTooltip(campus.name, { permanent: true, direction: "center", className: "campus-label" });
    layer.on("click", () => selectCampusFromMap(campus));
    return layer;
  });

  campuses.forEach((campus) => {
    const marker = window.L.marker(campus.center, {
      icon: createCampusCenterIcon(),
      keyboard: false,
      zIndexOffset: 900,
    })
      .addTo(map)
      .bindPopup(`<div class="spot-popup"><div class="title">${campus.name}</div>高校中心点位</div>`);
    marker.on("click", () => selectCampusFromMap(campus));
    campusCenterMarkers.set(campus.id, marker);
  });

  getAvailableSpots().forEach((spot) => {
    const marker = window.L.marker([spot.lat, spot.lng], {
      icon: createSpotIcon(spot, false, true, false),
      keyboard: false,
    }).addTo(map);

    marker.on("click", () => {
      state.activeSpotId = spot.id;
      renderMap();
      renderSearchResults();
      focusSpotOnMap(spot, 16);
      snapSheetTo(34);
    });
    spotMarkers.set(spot.id, marker);

    const route = window.L.polyline([myLocation, [spot.lat, spot.lng]], {
      color: "#5f6cf0",
      weight: 3,
      opacity: 0.72,
      dashArray: "10,6",
    })
      .addTo(map)
      .bindTooltip(`直线 ${spot.distance}m`, {
        permanent: true,
        direction: "center",
        className: "route-distance-label",
      });
    routeLines.set(spot.id, route);
  });
  updateLegendByZoom();
}

function createMyLocationIcon() {
  return window.L.divIcon({
    className: "my-location-div-icon",
    html: `<span class="my-loc-marker"><span class="pulse"></span><span class="core"></span></span>`,
    iconSize: [28, 28],
    iconAnchor: [14, 14],
    popupAnchor: [0, -14],
  });
}

function createCampusCenterIcon() {
  return window.L.divIcon({
    className: "campus-center-div-icon",
    html: `<span class="campus-center-marker">校</span>`,
    iconSize: [24, 24],
    iconAnchor: [12, 12],
    popupAnchor: [0, -12],
  });
}

function updateLegendByZoom() {
  if (!map || !mapLegend) return;
  const zoom = map.getZoom();
  const compact = zoom <= 15;
  mapLegend.classList.toggle("compact", compact);
  if (legendCanteenItem) legendCanteenItem.classList.remove("hidden");
  if (legendRouteItem) legendRouteItem.classList.remove("hidden");
}

function selectCampusFromMap(campus) {
  state.campus = campus.id;
  campusFilter.value = campus.id;
  state.distance = "all";
  state.status = "all";
  state.price = "all";
  distanceFilter.value = "all";
  statusFilter.value = "all";
  priceFilter.value = "all";
  snapSheetTo(sheetCollapsedPercent);
  const campusSpots = getAvailableSpots()
    .filter((spot) => spot.campusId === campus.id)
    .sort((a, b) => a.distance - b.distance);
  state.activeSpotId = campusSpots[0]?.id || null;
  renderSearchResults();
  if (campusSpots[0]) {
    focusSpotOnMap(campusSpots[0], 15);
  }
  const campusMarker = campusCenterMarkers.get(campus.id);
  if (campusMarker) {
    campusMarker.openPopup();
  }
  showToast(`已定位 ${campus.name} 食堂`);
}

function syncMapTheme() {
  if (!map || !lightTileLayer || !darkTileLayer) return;
  const isDark = document.body.classList.contains("dark");
  if (isDark) {
    if (map.hasLayer(lightTileLayer)) map.removeLayer(lightTileLayer);
    if (!map.hasLayer(darkTileLayer)) darkTileLayer.addTo(map);
    return;
  }
  if (map.hasLayer(darkTileLayer)) map.removeLayer(darkTileLayer);
  if (!map.hasLayer(lightTileLayer)) lightTileLayer.addTo(map);
}

function flyToMyLocation() {
  if (!map) return;
  map.flyTo(myLocation, 16, { duration: 0.6 });
}

function refreshSpotDistances() {
  spots.forEach((spot) => {
    spot.distance = calcDistanceMeters(myLocation, [spot.lat, spot.lng]);
  });
}

function calcDistanceMeters(fromLatLng, toLatLng) {
  if (map && window.L) {
    return Math.round(map.distance(fromLatLng, toLatLng));
  }
  const from = window.L ? window.L.latLng(fromLatLng[0], fromLatLng[1]) : null;
  return from ? Math.round(from.distanceTo(window.L.latLng(toLatLng[0], toLatLng[1]))) : 999;
}

function updateMapMarkersState() {
  if (!map) return;
  const filteredIds = new Set(getFilteredSpots().map((s) => s.id));
  getAvailableSpots().forEach((spot) => {
    const marker = spotMarkers.get(spot.id);
    if (!marker) return;
    const isActive = state.activeSpotId === spot.id;
    const isVisible = filteredIds.has(spot.id);
    const isNavigatingTarget = state.navigationTarget?.spotId === spot.id;
    marker.setIcon(createSpotIcon(spot, isActive, isVisible, isNavigatingTarget));
    const route = routeLines.get(spot.id);
    if (route) {
      route.setStyle({
        opacity: isVisible ? (isNavigatingTarget || isActive ? 0.98 : 0.9) : 0.28,
        weight: isNavigatingTarget || isActive ? 5 : 4,
        color: isNavigatingTarget || isActive ? "#ff7a2f" : "#4d5ee8",
      });
      route.setTooltipContent(`直线 ${spot.distance}m`);
    }
    marker.bindPopup(buildPopupHtml(spot));
    if (isActive) {
      marker.openPopup();
    }
  });
}

function focusSpotOnMap(spot, zoom = 16) {
  if (!map || !window.L) return;
  const markerLatLng = window.L.latLng(spot.lat, spot.lng);
  const markerPoint = map.latLngToContainerPoint(markerLatLng);
  const offsetY = getPanelCoverOffsetPx();
  const adjustedPoint = window.L.point(markerPoint.x, markerPoint.y - offsetY);
  const adjustedLatLng = map.containerPointToLatLng(adjustedPoint);
  map.flyTo(adjustedLatLng, Math.max(zoom, map.getZoom()), { duration: 0.55 });
}

function getPanelCoverOffsetPx() {
  const panelHeight = panelSection.getBoundingClientRect().height || 0;
  return Math.round(panelHeight * 0.45);
}

function createSpotIcon(spot, isActive, isVisible, isNavigatingTarget) {
  const classes = ["map-spot-marker", spot.type];
  if (isActive) classes.push("active");
  if (!isVisible) classes.push("dimmed");
  if (isNavigatingTarget) classes.push("navigating");

  const crowdHtml = spot.type === "canteen" ? buildMapCrowdPack(spot.occupancy) : "";
  const labelHtml = spot.type === "canteen" ? '<span class="dot-pin-label">食</span>' : "";
  const html = `<div class="${classes.join(" ")}">${crowdHtml}<span class="dot-pin">${labelHtml}</span></div>`;

  return window.L.divIcon({
    className: "spot-div-icon",
    html,
    iconSize: spot.type === "canteen" ? [52, 34] : [24, 24],
    iconAnchor: spot.type === "canteen" ? [26, 26] : [12, 20],
    popupAnchor: [0, -20],
  });
}

function buildMapCrowdPack(occupancy) {
  const crowd = getCanteenCrowdDisplay(occupancy);
  let persons = "";
  for (let i = 0; i < 5; i += 1) {
    const cls = i < crowd.coloredCount ? `map-crowd-person ${crowd.levelClass}` : "map-crowd-person";
    persons += `<span class="${cls}"></span>`;
  }
  return `<div class="crowd-pack">${persons}</div>`;
}

function buildPopupHtml(spot) {
  const topStalls = (spot.stalls || [])
    .map((stall) => ({
      stall,
      score: getStallRatings(stall, spot.id).good + getStallPopularDishes(stall)[0].popularity,
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 2);
  const dishTags = topStalls
    .map((item) => {
      const dish = getStallPopularDishes(item.stall).sort((a, b) => b.popularity - a.popularity)[0];
      return `<span class="popup-dish-tag">${dish.emoji} ${dish.name}</span>`;
    })
    .join("");
  return `<div class="spot-popup">
    <div class="title">${spot.name}</div>
    <div>${getCampusName(spot.campusId)} · 食堂</div>
    <div>评分 ${spot.rating} · 距离 ${spot.distance}m · 🚶步行${getWalkMinutes(spot.distance)}分钟 · ${
    spot.open ? "营业中" : "休息中"
  }</div>
    <div class="popup-dishes">${dishTags}</div>
  </div>`;
}

function getFilteredSpots() {
  return getAvailableSpots().filter((spot) => {
    const normalizedKeyword = normalizeKeyword(state.keyword);
    const byKeyword = matchesSpotKeyword(spot, normalizedKeyword);
    const byCampus = state.campus === "all" || spot.campusId === state.campus;
    const byDistance = state.distance === "all" || spot.distance <= Number(state.distance);
    const byStatus = state.status === "all" || (state.status === "open" && spot.open);
    const byPrice = state.price === "all" || getSpotAveragePrice(spot) <= Number(state.price);
    return byKeyword && byCampus && byDistance && byStatus && byPrice;
  });
}

function matchesSpotKeyword(spot, normalizedKeyword) {
  if (!normalizedKeyword) return true;
  const corpus = getSpotSearchCorpus(spot);
  const variants = expandKeywordVariants(normalizedKeyword);
  return variants.some((variant) => corpus.some((word) => roughMatch(word, variant)));
}

function matchesStallKeyword(stall, normalizedKeyword) {
  if (!normalizedKeyword) return true;
  const variants = expandKeywordVariants(normalizedKeyword);
  const terms = [stall?.name, stall?.cuisine, stall?.signature]
    .filter(Boolean)
    .map((item) => normalizeKeyword(item));
  return variants.some((variant) => terms.some((word) => roughMatch(word, variant)));
}

function getSpotSearchCorpus(spot) {
  const campusKeywords = getCampusSearchTerms(spot.campusId);
  const stalls = Array.isArray(spot.stalls) ? spot.stalls : [];
  const stallTerms = stalls.flatMap((stall) => [stall.name, stall.cuisine, stall.signature]);
  return [spot.name, spot.cuisine, ...campusKeywords, ...stallTerms]
    .filter(Boolean)
    .map((x) => normalizeKeyword(x));
}

function expandKeywordVariants(normalizedKeyword) {
  const dict = {
    面: ["面", "面食", "拉面", "粉面", "米线"],
    轻食: ["轻食", "健康", "健康餐", "沙拉", "低脂", "能量碗"],
    饭: ["饭", "盖饭", "套餐", "简餐"],
    粥: ["粥", "砂锅粥"],
  };
  const variants = new Set([normalizedKeyword]);
  Object.entries(dict).forEach(([key, values]) => {
    if (normalizedKeyword.includes(key)) {
      values.forEach((value) => variants.add(normalizeKeyword(value)));
    }
  });
  return [...variants];
}

function roughMatch(word, query) {
  if (!word || !query) return false;
  if (word.includes(query) || query.includes(word)) return true;
  if (query.length <= 2) {
    return [...query].some((char) => word.includes(char));
  }
  let matched = 0;
  for (const char of query) {
    if (word.includes(char)) matched += 1;
  }
  return matched / query.length >= 0.6;
}

function renderSearchResults() {
  refreshSpotDistances();
  let list = getFilteredSpots().sort(sortBySceneStrategy);
  resultList.innerHTML = "";
  syncStallViewToggleText();
  renderCampusCenterPhone();
  const summary = document.getElementById("resultSummary");
  let relaxed = false;
  if (!list.length && state.keyword) {
    relaxed = true;
    const normalizedKeyword = normalizeKeyword(state.keyword);
    list = getAvailableSpots()
      .filter((spot) => (state.campus === "all" ? true : spot.campusId === state.campus))
      .filter((spot) => matchesSpotKeyword(spot, normalizedKeyword))
      .sort((a, b) => a.distance - b.distance);
  }
  summary.textContent = `当前场景：${getSceneLabel(state.scene)} · 匹配 ${list.length} 家${
    relaxed ? "（已放宽筛选）" : ""
  }`;
  if (list.length === 0) {
    const fallback = getAvailableSpots().slice().sort((a, b) => a.distance - b.distance).slice(0, 2);
    if (fallback.length) {
      resultList.innerHTML = `<p class="meta">没有精确匹配，先给你推荐最近食堂：</p>`;
      fallback.forEach((spot) => {
        try {
          const card = buildCard(spot, false);
          resultList.appendChild(card);
        } catch (err) {
          console.error("fallback buildCard failed:", err);
        }
      });
      updateMapMarkersState();
      renderMapFoodStrip();
      renderSmartRecommendationCard();
      return;
    }
    resultList.innerHTML = `<p class="meta">没有匹配结果，试试放宽距离或修改关键词。</p>`;
    renderSmartRecommendationCard();
    return;
  }
  let renderErrorCount = 0;
  list.forEach((spot) => {
    try {
      const card = buildCard(spot, false);
      resultList.appendChild(card);
    } catch (err) {
      renderErrorCount += 1;
      console.error("buildCard failed:", spot?.id, err);
    }
  });
  if (renderErrorCount > 0 && resultList.children.length === 0) {
    resultList.innerHTML = `<p class="meta">检索已命中，但卡片渲染异常。请刷新后重试。</p>`;
  }
  updateMapMarkersState();
  renderMapFoodStrip();
  renderSmartRecommendationCard();
}

function renderRanking() {
  refreshSpotDistances();
  const list = getRankedStalls().slice(0, 12);

  rankingList.innerHTML = "";
  if (!list.length) {
    rankingList.innerHTML = `<p class="meta">当前筛选下暂无档口，请切换高校或菜系。</p>`;
    return;
  }
  list.forEach((stall, idx) => rankingList.appendChild(buildRankingStallCard(stall, idx + 1)));
}

function getRankedStalls() {
  const metric = state.ranking;
  return getAvailableStalls()
    .filter((stall) => (state.rankingCampus === "all" ? true : stall.campusId === state.rankingCampus))
    .filter((stall) => (state.rankingCuisine === "all" ? true : stall.cuisine === state.rankingCuisine))
    .slice()
    .sort((a, b) => {
      if (metric === "distance") return a.distance - b.distance;
      if (metric === "serveMins") return a.serveMins - b.serveMins;
      if (metric === "rating") return b.ratingScore - a.ratingScore || b.ratings.good - a.ratings.good;
      return b.popularityScore - a.popularityScore;
    });
}

function buildRankingStallCard(stall, rank) {
  const campusTone = getCampusToneClass(stall.campusId);
  const ratingLevel = getRatingLevel(stall.ratingScore);
  const myVote = getMyStallVote(stall.spotId, stall.name);
  const node = document.createElement("article");
  node.className = `item-card ranking-stall-card ${campusTone}`;
  node.innerHTML = `
    <div class="card-head">
      <h3><span class="rank-no">#${rank}</span>【${stall.campusName}】${stall.name}</h3>
      <span class="badge">${stall.cuisine}</span>
    </div>
    <p class="meta"><span class="status-dot ${stall.open ? "open" : "closed"}"></span>${stall.spotName} · ${
    stall.open ? "营业中" : "休息中"
  } · 人均¥${stall.avgPrice}</p>
    <p class="metrics">档口评分 <span class="score-highlight ${ratingLevel.className}">${ratingLevel.label} ${
    stall.ratingScore
  }</span> · 距离 <span class="distance-highlight">${stall.distance}m</span> · 🚶步行${getWalkMinutes(
    stall.distance
  )}分钟 · 出餐约${stall.serveMins}分钟</p>
    <div class="stall-rating-row">
      <span class="rating-badge good">😀 ${stall.ratings.good}</span>
      <span class="rating-badge ok">OK ${stall.ratings.ok}</span>
      <span class="rating-badge bad">😢 ${stall.ratings.bad}</span>
    </div>
    <div class="stall-vote-row">
      <button class="vote-btn ${myVote === "good" ? "active" : ""}" data-vote="good" data-spot-id="${
        stall.spotId
      }" data-stall-name="${stall.name}">😀 好评</button>
      <button class="vote-btn ${myVote === "ok" ? "active" : ""}" data-vote="ok" data-spot-id="${
        stall.spotId
      }" data-stall-name="${stall.name}">🙂 一般</button>
      <button class="vote-btn ${myVote === "bad" ? "active" : ""}" data-vote="bad" data-spot-id="${
        stall.spotId
      }" data-stall-name="${stall.name}">😢 差评</button>
    </div>
    <p class="meta">推荐菜：${stall.topDish?.emoji || "🍽️"} ${stall.topDish?.name || "招牌菜"}</p>
    <div class="actions">
      <button class="nav-btn">去这个档口</button>
      <button class="share-btn">分享</button>
    </div>
  `;

  node.querySelector(".nav-btn").addEventListener("click", () => {
    const spot = getAvailableSpots().find((x) => x.id === stall.spotId);
    if (!spot) return;
    startNavigationToStall(spot, stall.name);
    showToast(`进入导航：${stall.name}`);
  });

  node.querySelector(".share-btn").addEventListener("click", async () => {
    const shareUrl = buildStallShareUrl(stall.spotId, stall.name);
    const msg = `推荐档口：${stall.name}\n高校：${stall.campusName}\n食堂：${stall.spotName}\n${shareUrl}`;
    try {
      await navigator.clipboard.writeText(msg);
      showToast("已复制档口分享链接");
    } catch {
      showToast("分享失败，请手动复制");
    }
  });

  node.querySelectorAll(".vote-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const mood = btn.getAttribute("data-vote");
      const spotId = btn.getAttribute("data-spot-id");
      const stallName = btn.getAttribute("data-stall-name");
      if (!mood || !spotId || !stallName) return;
      addStallVote(spotId, stallName, mood);
      renderSearchResults();
      renderRanking();
    });
  });

  return node;
}

function getCampusToneClass(campusId) {
  if (campusId === "c1") return "campus-tone-1";
  if (campusId === "c2") return "campus-tone-2";
  return "campus-tone-3";
}

function getRatingLevel(score) {
  if (score >= 4.2) return { label: "S", className: "lv-s" };
  if (score >= 3.6) return { label: "A", className: "lv-a" };
  return { label: "B", className: "lv-b" };
}

function buildCard(spot, ranking = false, rank = 0) {
  const node = template.content.firstElementChild.cloneNode(true);
  node.dataset.spotId = spot.id;
  const head = node.querySelector("h3");
  const badge = node.querySelector(".badge");
  const meta = node.querySelector(".meta");
  const metrics = node.querySelector(".metrics");
  const signalRow = node.querySelector(".signal-row");
  const crowdRow = node.querySelector(".crowd-row");
  const stallSection = node.querySelector(".stall-section");
  const stallToggle = node.querySelector(".stall-toggle");
  const stallList = node.querySelector(".stall-list");

  head.textContent = ranking ? `#${rank} ${spot.name}` : spot.name;
  badge.textContent = "食堂";
  meta.textContent = `${getCampusName(spot.campusId)} | ${spot.cuisine} | ${
    spot.open ? "营业中" : "休息中"
  } (${spot.openHours})`;
  const walkMins = getWalkMinutes(spot.distance);
  metrics.textContent = `评分 ${spot.rating}(${spot.scoreCount}) · 距离 ${spot.distance}m · 🚶步行${walkMins}分钟 · 导航 ${
    spot.navCount
  } · 食堂均价¥${getSpotAveragePrice(spot)} · 出餐约${spot.serveMins}分钟`;
  signalRow.innerHTML = `
    <span class="signal-pill ${spot.open ? "open" : "closed"}">${spot.open ? "营业中" : "休息中"}</span>
    <span class="signal-pill distance">距我 ${spot.distance}m</span>
    <span class="signal-pill speed">🚶约${walkMins}分钟</span>
    <span class="signal-pill speed">出餐 ${spot.serveMins}min</span>
  `;

  const crowd = getCanteenCrowdDisplay(spot.occupancy);
  crowdRow.innerHTML = `
    <span class="crowd-label">拥挤程度 ${crowd.label}</span>
    <span class="crowd-icons">${crowd.iconsHtml}</span>
  `;

  const stalls = Array.isArray(spot.stalls) ? spot.stalls : [];
  const normalizedKeyword = normalizeKeyword(state.keyword);
  const matchedStalls = normalizedKeyword ? stalls.filter((stall) => matchesStallKeyword(stall, normalizedKeyword)) : [];
  const orderedStalls = matchedStalls.length
    ? [...matchedStalls, ...stalls.filter((stall) => !matchedStalls.includes(stall))]
    : stalls;
  const forceExpandByKeyword = Boolean(normalizedKeyword && matchedStalls.length);
  if (stalls.length) {
    if (state.collapseStallsInSearch && !forceExpandByKeyword) {
      const topStall = getTopStall(orderedStalls, spot.id);
      const topRatings = getStallRatings(topStall, spot.id);
      const topDishes = getStallPopularDishes(topStall).sort((a, b) => b.popularity - a.popularity);
      const hotDish = topDishes[0];
      const topAddress = getStallAddress(spot, topStall);
      stallSection.innerHTML = `
        <article class="stall-summary">
          <div class="title">【${getCampusName(spot.campusId)}】最受欢迎档口：${topStall.name}</div>
          <p class="meta">人均¥${topStall.avgPrice} · 排队${topStall.queue} · 好评😀${topRatings.good} · 招牌${hotDish?.name || topStall.signature}</p>
          <p class="stall-address">📍 ${topAddress}</p>
          <div class="stall-summary-actions">
            <button type="button" class="summary-go-btn" data-spot-id="${spot.id}" data-stall-name="${topStall.name}">去这个档口</button>
            <button type="button" class="summary-copy-btn" data-address="${topAddress}">复制地址</button>
          </div>
        </article>
      `;
    } else {
      let expanded = state.autoExpandSpotId === spot.id || forceExpandByKeyword;
      renderStallList(stallList, spot, orderedStalls, expanded);
      stallToggle.textContent = `查看档口（${stalls.length}）`;
      stallToggle.addEventListener("click", () => {
        expanded = !expanded;
        renderStallList(stallList, spot, orderedStalls, expanded);
        stallToggle.textContent = expanded ? "收起档口" : `查看档口（${stalls.length}）`;
      });
      if (expanded) {
        stallToggle.textContent = "收起档口";
      }
    }
  } else {
    stallSection.style.display = "none";
  }

  if (state.activeSpotId === spot.id) node.style.outline = "2px solid var(--primary)";

  node.querySelectorAll(".summary-go-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const spotId = btn.getAttribute("data-spot-id");
      const stallName = btn.getAttribute("data-stall-name");
      if (!spotId || !stallName) return;
      const targetSpot = getAvailableSpots().find((item) => item.id === spotId);
      if (!targetSpot) return;
      startNavigationToStall(targetSpot, stallName);
      showToast(`进入导航：${stallName}`);
    });
  });
  node.querySelectorAll(".summary-copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const address = btn.getAttribute("data-address");
      if (!address) return;
      const ok = await copyText(address);
      showToast(ok ? "已复制档口地址" : "复制失败，请手动复制");
    });
  });

  node.querySelector(".nav-btn").addEventListener("click", () => {
    const preferredStall = getPreferredShareStall(spot);
    startNavigationToStall(spot, preferredStall?.name || "");
    showToast(`进入导航：${spot.name}`);
  });

  node.querySelector(".fav-btn").addEventListener("click", (e) => {
    if (state.favorites.has(spot.id)) {
      state.favorites.delete(spot.id);
      e.target.textContent = "收藏";
      showToast(`已取消收藏 ${spot.name}`);
      return;
    }
    state.favorites.add(spot.id);
    e.target.textContent = "已收藏";
    showToast(`已收藏 ${spot.name}`);
  });

  node.querySelector(".share-btn").addEventListener("click", async () => {
    const sharedStall = getPreferredShareStall(spot);
    const shareUrl = buildStallShareUrl(spot.id, sharedStall?.name || "");
    const msg = `${spot.name}（${getCampusName(spot.campusId)}）\n推荐档口：${
      sharedStall?.name || "档口A"
    }\n${shareUrl}`;
    try {
      await navigator.clipboard.writeText(msg);
      showToast("已复制档口分享链接");
    } catch {
      showToast("分享失败，请手动复制");
    }
  });

  return node;
}

function renderStallList(container, spot, stalls, expanded) {
  const visibleStalls = expanded ? stalls : stalls.slice(0, 3);
  container.innerHTML = visibleStalls
    .map(
      (stall) => {
        const stallKey = `${spot.id}:${stall.name}`;
        const isRecommended = state.recommendedStallKey === stallKey;
        const ratings = getStallRatings(stall, spot.id);
        const dishes = getStallPopularDishes(stall).sort((a, b) => b.popularity - a.popularity).slice(0, 3);
        return `
      <article class="stall-item ${isRecommended ? "recommended" : ""}">
        <div class="stall-title">
          <span>${stall.name}</span>
          <span class="stall-price">人均¥${stall.avgPrice}</span>
        </div>
        <p class="stall-meta">${stall.cuisine} · 排队${stall.queue} · 招牌：${stall.signature}</p>
        <p class="stall-address">📍 ${getStallAddress(spot, stall)}</p>
        ${isRecommended ? '<p class="stall-reco-tag">✨ 今日不纠结推荐档口</p>' : ""}
        <div class="stall-rating-row">
          <span class="rating-badge good">😀 ${ratings.good}</span>
          <span class="rating-badge ok">OK ${ratings.ok}</span>
          <span class="rating-badge bad">😢 ${ratings.bad}</span>
        </div>
        <div class="stall-vote-title">你的评价（单选，可再次点击撤回）：</div>
        <div class="stall-vote-row">
          <button type="button" class="vote-btn ${
            getMyStallVote(spot.id, stall.name) === "good" ? "active" : ""
          }" data-vote="good" data-spot-id="${spot.id}" data-stall-name="${stall.name}">😀 好评</button>
          <button type="button" class="vote-btn ${
            getMyStallVote(spot.id, stall.name) === "ok" ? "active" : ""
          }" data-vote="ok" data-spot-id="${spot.id}" data-stall-name="${stall.name}">🙂 一般</button>
          <button type="button" class="vote-btn ${
            getMyStallVote(spot.id, stall.name) === "bad" ? "active" : ""
          }" data-vote="bad" data-spot-id="${spot.id}" data-stall-name="${stall.name}">😢 差评</button>
        </div>
        <div class="dish-emoji-row">
          ${dishes
            .map(
              (dish) => `
            <span class="dish-emoji-pill">${dish.emoji} ${dish.name} · 热度${dish.popularity}</span>
          `
            )
            .join("")}
        </div>
        <div class="menu-emoji-line">
          <div class="menu-emoji-list">
            ${getStallMenuItems(stall)
              .map((item) => `<span class="menu-emoji-pill">📋 ${item.name} ¥${item.price}</span>`)
              .join("")}
          </div>
        </div>
        <div class="stall-actions">
          <button type="button" class="stall-go-btn" data-spot-id="${spot.id}" data-stall-name="${stall.name}">去这个档口</button>
          <button type="button" class="stall-copy-btn" data-address="${getStallAddress(spot, stall)}">复制地址</button>
        </div>
      </article>
    `;
      }
    )
    .join("");
  container.querySelectorAll(".vote-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const mood = btn.getAttribute("data-vote");
      const spotId = btn.getAttribute("data-spot-id");
      const stallName = btn.getAttribute("data-stall-name");
      if (!mood || !spotId || !stallName) return;
      addStallVote(spotId, stallName, mood);
      state.autoExpandSpotId = spotId;
      renderSearchResults();
      renderRanking();
    });
  });
  container.querySelectorAll(".stall-go-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const spotId = btn.getAttribute("data-spot-id");
      const stallName = btn.getAttribute("data-stall-name");
      if (!spotId || !stallName) return;
      const targetSpot = getAvailableSpots().find((item) => item.id === spotId);
      if (!targetSpot) return;
      startNavigationToStall(targetSpot, stallName);
      showToast(`进入导航：${stallName}`);
    });
  });
  container.querySelectorAll(".stall-copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const address = btn.getAttribute("data-address");
      if (!address) return;
      const ok = await copyText(address);
      showToast(ok ? "已复制档口地址" : "复制失败，请手动复制");
    });
  });
}

function getStallRatings(stall, spotId = "") {
  const seed = hashString(stall.name);
  const baseGood = 25 + (seed % 38);
  const baseOk = 14 + (seed % 25);
  const baseBad = 3 + (seed % 11);
  const resolvedSpotId = spotId || stall.spotId || "";
  const delta = getStallVoteDelta(resolvedSpotId, stall.name);
  const good = baseGood + delta.good;
  const ok = baseOk + delta.ok;
  const bad = baseBad + delta.bad;
  return { good, ok, bad };
}

function getStallPopularDishes(stall) {
  const templates = {
    面食: [
      { name: "牛肉面", emoji: "🍜" },
      { name: "炸酱面", emoji: "🥢" },
      { name: "酸辣粉", emoji: "🌶️" },
    ],
    粉面: [
      { name: "牛腩河粉", emoji: "🍲" },
      { name: "鸡汤米粉", emoji: "🍜" },
      { name: "云吞面", emoji: "🥣" },
    ],
    粤菜: [
      { name: "叉烧饭", emoji: "🍛" },
      { name: "白切鸡饭", emoji: "🍗" },
      { name: "腊味双拼", emoji: "🥓" },
    ],
    川湘: [
      { name: "水煮牛肉", emoji: "🥘" },
      { name: "回锅肉", emoji: "🍖" },
      { name: "酸菜鱼", emoji: "🐟" },
    ],
    川味: [
      { name: "麻辣香锅", emoji: "🥘" },
      { name: "冒菜", emoji: "🍲" },
      { name: "口水鸡", emoji: "🍗" },
    ],
    轻食: [
      { name: "鸡胸沙拉", emoji: "🥗" },
      { name: "牛油果碗", emoji: "🥑" },
      { name: "藜麦能量碗", emoji: "🍱" },
    ],
    饮品: [
      { name: "水果茶", emoji: "🧋" },
      { name: "拿铁", emoji: "☕" },
      { name: "酸奶杯", emoji: "🥛" },
    ],
    综合: [
      { name: "双拼饭", emoji: "🍱" },
      { name: "鸡排饭", emoji: "🍗" },
      { name: "套餐A", emoji: "🍛" },
    ],
  };
  const base = templates[stall.cuisine] || templates.综合;
  const seed = hashString(stall.name);
  const palette = [
    "linear-gradient(135deg,#f9e8ff,#ecd9ff)",
    "linear-gradient(135deg,#e7f8ff,#d6eef9)",
    "linear-gradient(135deg,#fff2d8,#ffe3b3)",
    "linear-gradient(135deg,#e6f9ea,#d1f0db)",
  ];
  return base.map((dish, idx) => ({
    name: dish.name || `招牌菜${idx + 1}`,
    emoji: dish.emoji || "🍽️",
    color: dish.color || palette[(seed + idx) % palette.length],
    popularity: 70 + ((seed + idx * 17) % 29),
  }));
}

function getStallMenuItems(stall) {
  const dishes = getStallPopularDishes(stall).slice(0, 4);
  const anchor = Math.max(8, Number(stall?.avgPrice || 16));
  return dishes.map((dish) => {
    const drift = (hashString(`${stall?.name || ""}-${dish.name}`) % 7) - 2;
    return {
      name: dish.name,
      price: Math.max(6, anchor + drift),
    };
  });
}

function hashString(value) {
  let hash = 0;
  const text = String(value || "");
  for (let i = 0; i < text.length; i += 1) {
    hash = (hash * 31 + text.charCodeAt(i)) % 1000003;
  }
  return hash;
}

function getTopStall(stalls, spotId = "") {
  return stalls
    .map((stall) => {
      const ratings = getStallRatings(stall, spotId || stall.spotId || "");
      const topDish = getStallPopularDishes(stall).sort((a, b) => b.popularity - a.popularity)[0];
      const score = ratings.good * 2 + ratings.ok - ratings.bad + (topDish?.popularity || 0);
      return { stall, score };
    })
    .sort((a, b) => b.score - a.score)[0].stall;
}

function getCanteenCrowdDisplay(occupancy) {
  if (occupancy >= 80) {
    return {
      label: "很拥挤",
      coloredCount: 5,
      levelClass: "level-high",
      iconsHtml: buildCrowdIconsHtml(5, "level-high"),
    };
  }
  if (occupancy >= 40) {
    return {
      label: "一般拥挤",
      coloredCount: 3,
      levelClass: "level-mid",
      iconsHtml: buildCrowdIconsHtml(3, "level-mid"),
    };
  }
  return {
    label: "不拥挤",
    coloredCount: 1,
    levelClass: "level-low",
    iconsHtml: buildCrowdIconsHtml(1, "level-low"),
  };
}

function buildCrowdIconsHtml(coloredCount, levelClass) {
  let html = "";
  for (let i = 0; i < 5; i += 1) {
    const cls = i < coloredCount ? `crowd-person ${levelClass}` : "crowd-person";
    html += `<span class="${cls}"></span>`;
  }
  return html;
}

function getCampusName(id) {
  return campuses.find((c) => c.id === id)?.name ?? "未知高校";
}

function getCampusSearchTerms(id) {
  const campus = campuses.find((c) => c.id === id);
  if (!campus) return [];
  const aliases = Array.isArray(campus.aliases) ? campus.aliases : [];
  return [campus.name, ...aliases].map((x) => normalizeKeyword(x));
}

function normalizeKeyword(value) {
  return String(value || "").trim().toLowerCase().replace(/\s+/g, "");
}

function resetFilters() {
  state.keyword = "";
  state.campus = "all";
  state.distance = "all";
  state.status = "all";
  state.price = "all";
  state.scene = "default";
  state.recommendedStallKey = "";
  state.autoExpandSpotId = "";
  state.collapseStallsInSearch = false;
  state.smartRecommendation = null;
  searchInput.value = "";
  campusFilter.value = "all";
  distanceFilter.value = "all";
  statusFilter.value = "all";
  priceFilter.value = "all";
  syncSceneButtons();
  syncStallViewToggleText();
  renderSmartRecommendationCard();
}

function applyScene(scene) {
  state.scene = scene;
  state.smartRecommendation = null;
  syncSceneButtons();
  if (scene === "default") {
    state.distance = "all";
    state.status = "all";
    state.price = "all";
  } else if (scene === "fast") {
    state.distance = "1000";
    state.status = "open";
  } else if (scene === "noQueue") {
    state.status = "open";
    state.distance = "1500";
  } else if (scene === "budget") {
    state.status = "open";
    state.price = "30";
    state.distance = "1500";
  }
  distanceFilter.value = state.distance;
  statusFilter.value = state.status;
  priceFilter.value = state.price;
}

function syncSceneButtons() {
  document.querySelectorAll(".scene-btn[data-scene]").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.scene === state.scene);
  });
}

function getSceneLabel(scene) {
  if (scene === "fast") return "赶时间";
  if (scene === "noQueue") return "不想排队";
  if (scene === "budget") return "省预算";
  return "默认推荐";
}

function sortBySceneStrategy(a, b) {
  if (state.scene === "fast") {
    return a.distance - b.distance || a.serveMins - b.serveMins;
  }
  if (state.scene === "noQueue") {
    return a.occupancy - b.occupancy || a.distance - b.distance;
  }
  if (state.scene === "budget") {
    return a.avgPrice - b.avgPrice || a.distance - b.distance;
  }
  return a.distance - b.distance;
}

function pickBestStallRecommendation(excludedKeys = new Set()) {
  const candidates = getFilteredSpots().filter((x) => x.open && Array.isArray(x.stalls) && x.stalls.length > 0);
  if (!candidates.length) return null;
  const hasAnyMainMeal = candidates.some((spot) => spot.stalls.some((stall) => isMainMealStall(stall)));
  const scored = [];
  candidates.forEach((spot) => {
    const spotBase =
      spot.distance * 0.0025 + spot.serveMins * 1.1 + spot.occupancy * 0.04 + spot.avgPrice * 0.12 - spot.rating * 3.8;
    const primaryStalls = spot.stalls.filter((stall) => isMainMealStall(stall));
    const pool = hasAnyMainMeal ? primaryStalls : spot.stalls;
    pool.forEach((stall) => {
      const ratings = getStallRatings(stall, spot.id);
      const dishes = getStallPopularDishes(stall).sort((a, b) => b.popularity - a.popularity).slice(0, 2);
      const dishBoost = dishes.reduce((sum, d) => sum + d.popularity, 0) / 2;
      const queuePenalty = getQueuePenalty(stall.queue);
      const score =
        spotBase +
        stall.avgPrice * 0.15 +
        queuePenalty -
        ratings.good * 0.06 +
        ratings.bad * 0.2 -
        dishBoost * 0.08;
      const key = `${spot.id}:${stall.name}`;
      if (!excludedKeys.has(key)) {
        scored.push({ spot, stall, score });
      }
    });
  });
  if (!scored.length) return null;
  scored.sort((a, b) => a.score - b.score);
  return scored[0];
}

function runSmartPick(excludeCurrent) {
  const excluded = new Set();
  if (excludeCurrent && state.smartRecommendation) {
    excluded.add(`${state.smartRecommendation.spot.id}:${state.smartRecommendation.stall.name}`);
  }
  const picked = pickBestStallRecommendation(excluded);
  if (!picked) {
    showToast("当前筛选下无可推荐档口");
    return;
  }
  state.smartRecommendation = picked;
  state.activeSpotId = picked.spot.id;
  state.autoExpandSpotId = picked.spot.id;
  state.recommendedStallKey = `${picked.spot.id}:${picked.stall.name}`;
  snapSheetTo(58);
  renderMap();
  renderSearchResults();
  renderSmartRecommendationCard();
  showToast(`已推荐：${picked.stall.name}`);
}

function startNavigationToStall(spot, stallName) {
  state.navigationTarget = { spotId: spot.id, stallName };
  state.activeSpotId = spot.id;
  state.autoExpandSpotId = spot.id;
  if (stallName) {
    state.recommendedStallKey = `${spot.id}:${stallName}`;
  }
  snapSheetTo(34);
  renderMap();
  renderSearchResults();
  focusNavigationRoute(spot);
  if (state.tab === "search") {
    scrollToSpotCard(spot.id);
  }
  updateNavigationModeUi();
}

function updateNavigationModeUi() {
  if (!navModeBar || !navModeText) return;
  if (!state.navigationTarget) {
    navModeBar.classList.add("hidden");
    resetDirectionTag();
    return;
  }
  const targetSpot = getAvailableSpots().find((x) => x.id === state.navigationTarget.spotId);
  const spotName = targetSpot?.name || "目标食堂";
  const stallName = state.navigationTarget.stallName || "目标档口";
  const distance = targetSpot?.distance || 0;
  const direction = targetSpot ? getCardinalDirection(myLocation, [targetSpot.lat, targetSpot.lng]) : "前方";
  navModeText.textContent = `导航中：图书馆南门 → ${spotName}·${stallName}（${distance}m，${direction}）`;
  if (directionTag) {
    directionTag.textContent = `🧭 我的方向：${direction} · 目的地：${spotName}${stallName ? `-${stallName}` : ""}`;
  }
  if (myMarker) myMarker.openPopup();
  const marker = targetSpot ? spotMarkers.get(targetSpot.id) : null;
  if (marker) marker.openPopup();
  navModeBar.classList.remove("hidden");
}

function renderSmartRecommendationCard() {
  if (!smartResultCard) return;
  const picked = state.smartRecommendation;
  if (picked) {
    smartResultTitle.classList.remove("hidden");
    smartResultReason.classList.remove("hidden");
    if (smartDetailActions) smartDetailActions.classList.remove("hidden");
    smartChangeBtn.style.display = "";
    smartCloseBtn.style.display = "";
    smartGoBtn.textContent = "去这个档口";
    smartResultTitle.textContent = `推荐档口：${picked.stall.name}（${picked.spot.name}）`;
    smartResultReason.textContent = `下一步：点击“去这个档口”。理由：距你${picked.spot.distance}m，出餐约${picked.spot.serveMins}分钟，人均¥${picked.stall.avgPrice}。`;
    return;
  }

  const scenePicked = pickSceneRecommendation();
  if (!scenePicked) {
    smartResultTitle.textContent = "";
    smartResultReason.textContent = "";
    smartResultTitle.classList.add("hidden");
    smartResultReason.classList.add("hidden");
    if (smartDetailActions) smartDetailActions.classList.add("hidden");
    return;
  }

  smartResultTitle.classList.remove("hidden");
  smartResultReason.classList.remove("hidden");
  if (smartDetailActions) smartDetailActions.classList.remove("hidden");
  smartChangeBtn.style.display = "none";
  smartCloseBtn.style.display = "none";
  smartGoBtn.textContent = "去推荐档口";
  smartResultTitle.textContent = `场景推荐：${scenePicked.stall.name}（${scenePicked.spot.name}）`;
  smartResultReason.textContent = scenePicked.reason;
}

function pickSceneRecommendation() {
  const list = getFilteredSpots().sort(sortBySceneStrategy);
  const spot = list.find((item) => Array.isArray(item.stalls) && item.stalls.length > 0);
  if (!spot) return null;
  const stall = getTopStall(spot.stalls, spot.id);
  const reasonByScene = {
    default: `综合推荐：距你${spot.distance}m，评分${spot.rating}，档口人均约¥${stall.avgPrice}。`,
    fast: `赶时间优先：距你${spot.distance}m，步行约${getWalkMinutes(spot.distance)}分钟，出餐约${spot.serveMins}分钟。`,
    noQueue: `不想排队优先：当前拥挤度更友好，排队${stall.queue}，步行约${getWalkMinutes(spot.distance)}分钟。`,
    budget: `省预算优先：档口人均约¥${stall.avgPrice}，距离${spot.distance}m。`,
  };
  return {
    spot,
    stall,
    reason: reasonByScene[state.scene] || reasonByScene.default,
  };
}

function syncStallViewToggleText() {
  if (!toggleStallViewBtn) return;
  toggleStallViewBtn.textContent = state.collapseStallsInSearch ? "展开高校-档口" : "收起高校-档口";
}

function getQueuePenalty(queueText) {
  if (queueText.includes("较快")) return 0.5;
  if (queueText.includes("中等")) return 1.8;
  if (queueText.includes("较慢")) return 3.2;
  return 1.5;
}

function isMainMealStall(stall) {
  const text = normalizeKeyword(`${stall?.name || ""} ${stall?.cuisine || ""} ${stall?.signature || ""}`);
  const nonMealKeywords = ["饮品", "奶茶", "咖啡", "果汁", "甜品", "糖水", "小吃", "零食", "酸奶", "水果"];
  return !nonMealKeywords.some((word) => text.includes(normalizeKeyword(word)));
}

function renderMapFoodStrip() {
  if (!mapFoodStrip) return;
  if (state.listFocusMode) {
    mapFoodStrip.innerHTML = "";
    return;
  }
  const candidates = getFilteredSpots()
    .filter((spot) => Array.isArray(spot.stalls) && spot.stalls.length)
    .sort((a, b) => a.distance - b.distance)
    .slice(0, 3);
  if (!candidates.length) {
    mapFoodStrip.innerHTML = "";
    return;
  }
  mapFoodStrip.innerHTML = candidates
    .map((spot) => {
      const topStall = getTopStall(spot.stalls, spot.id);
      const topDish = getStallPopularDishes(topStall).sort((a, b) => b.popularity - a.popularity)[0];
      return `
        <article class="map-food-card" data-spot-id="${spot.id}" data-stall-name="${topStall.name}">
          <div class="map-food-title">${topDish.emoji} ${topDish.name}</div>
          <div class="map-food-meta">${spot.name} · ${topStall.name} · 🚶${getWalkMinutes(spot.distance)}分钟</div>
        </article>
      `;
    })
    .join("");
  mapFoodStrip.querySelectorAll(".map-food-card").forEach((card) => {
    card.addEventListener("click", () => {
      const spotId = card.getAttribute("data-spot-id");
      const stallName = card.getAttribute("data-stall-name");
      const spot = getAvailableSpots().find((x) => x.id === spotId);
      if (!spot) return;
      state.activeSpotId = spot.id;
      state.autoExpandSpotId = spot.id;
      state.recommendedStallKey = `${spot.id}:${stallName}`;
      snapSheetTo(58);
      renderMap();
      renderSearchResults();
      focusSpotOnMap(spot, 16);
      if (state.tab === "search") {
        scrollToSpotCard(spot.id);
      }
      showToast(`已选菜：${stallName}`);
    });
  });
}

function getSpotAveragePrice(spot) {
  const stalls = Array.isArray(spot.stalls) ? spot.stalls : [];
  if (!stalls.length) return spot.avgPrice || 0;
  const avg = stalls.reduce((sum, item) => sum + (item.avgPrice || 0), 0) / stalls.length;
  return Math.round(avg);
}

function scrollToSpotCard(spotId) {
  const card = resultList.querySelector(`[data-spot-id="${spotId}"]`);
  if (!card) return;
  card.scrollIntoView({ behavior: "smooth", block: "center" });
  card.classList.remove("flash-focus");
  void card.offsetWidth;
  card.classList.add("flash-focus");
}

function buildStallShareUrl(spotId, stallName) {
  const url = new URL(window.location.href);
  url.searchParams.set("spot", spotId);
  if (stallName) {
    url.searchParams.set("stall", stallName);
  } else {
    url.searchParams.delete("stall");
  }
  return url.toString();
}

function applySharedStateFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const spotId = params.get("spot");
  const stallName = params.get("stall");
  if (!spotId) return;
  const spot = getAvailableSpots().find((x) => x.id === spotId);
  if (!spot) return;
  state.activeSpotId = spotId;
  state.autoExpandSpotId = spotId;
  if (stallName) {
    const matched = (spot.stalls || []).find((x) => x.name === stallName);
    if (matched) {
      state.recommendedStallKey = `${spotId}:${matched.name}`;
    }
  }
}

function getPreferredShareStall(spot) {
  const stalls = Array.isArray(spot.stalls) ? spot.stalls : [];
  if (!stalls.length) return null;
  const prefix = `${spot.id}:`;
  if (state.recommendedStallKey.startsWith(prefix)) {
    const currentName = state.recommendedStallKey.slice(prefix.length);
    const current = stalls.find((x) => x.name === currentName);
    if (current) return current;
  }
  return stalls[0];
}

function showToast(message) {
  const old = document.getElementById("toast");
  if (old) old.remove();
  const toast = document.createElement("div");
  toast.id = "toast";
  toast.textContent = message;
  Object.assign(toast.style, {
    position: "fixed",
    bottom: "20px",
    left: "50%",
    transform: "translateX(-50%)",
    background: "var(--text)",
    color: "var(--panel)",
    padding: "9px 14px",
    borderRadius: "10px",
    fontSize: "12px",
    zIndex: "9999",
  });
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 1500);
}

function getWalkMinutes(distanceMeters) {
  return Math.max(1, Math.round(Number(distanceMeters || 0) / WALK_METERS_PER_MIN));
}

function focusNavigationRoute(spot) {
  if (!map || !window.L) return;
  const bounds = window.L.latLngBounds([myLocation, [spot.lat, spot.lng]]);
  const panelHeight = panelSection.getBoundingClientRect().height || 0;
  const topPadding = 72;
  const sidePadding = 38;
  const bottomPadding = Math.max(40, Math.round(panelHeight * 0.6));
  map.fitBounds(bounds.pad(0.35), {
    paddingTopLeft: [sidePadding, topPadding],
    paddingBottomRight: [sidePadding, bottomPadding],
    animate: true,
    duration: 0.6,
  });
}

function getCardinalDirection(fromLatLng, toLatLng) {
  const [lat1, lng1] = fromLatLng.map((x) => (x * Math.PI) / 180);
  const [lat2, lng2] = toLatLng.map((x) => (x * Math.PI) / 180);
  const y = Math.sin(lng2 - lng1) * Math.cos(lat2);
  const x = Math.cos(lat1) * Math.sin(lat2) - Math.sin(lat1) * Math.cos(lat2) * Math.cos(lng2 - lng1);
  const bearing = ((Math.atan2(y, x) * 180) / Math.PI + 360) % 360;
  if (bearing >= 337.5 || bearing < 22.5) return "正北";
  if (bearing < 67.5) return "东北";
  if (bearing < 112.5) return "正东";
  if (bearing < 157.5) return "东南";
  if (bearing < 202.5) return "正南";
  if (bearing < 247.5) return "西南";
  if (bearing < 292.5) return "正西";
  return "西北";
}

function resetDirectionTag() {
  if (!directionTag) return;
  directionTag.textContent = "🧭 我的方向：向东南食堂区";
}

function buildStallVoteKey(spotId, stallName) {
  return `${spotId}::${stallName}`;
}

function initStallVotes() {
  try {
    const raw = localStorage.getItem(STALL_VOTES_STORAGE_KEY);
    if (!raw) {
      state.stallVotes = {};
      return;
    }
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") {
      state.stallVotes = {};
      return;
    }
    const normalized = {};
    Object.entries(parsed).forEach(([key, value]) => {
      const vote = normalizeStoredVote(value);
      if (vote) normalized[key] = vote;
    });
    state.stallVotes = normalized;
  } catch {
    state.stallVotes = {};
  }
}

function persistStallVotes() {
  localStorage.setItem(STALL_VOTES_STORAGE_KEY, JSON.stringify(state.stallVotes));
}

function getStallVoteDelta(spotId, stallName) {
  if (!spotId || !stallName) {
    return { good: 0, ok: 0, bad: 0 };
  }
  const key = buildStallVoteKey(spotId, stallName);
  const vote = state.stallVotes[key];
  return {
    good: vote === "good" ? 1 : 0,
    ok: vote === "ok" ? 1 : 0,
    bad: vote === "bad" ? 1 : 0,
  };
}

function addStallVote(spotId, stallName, mood) {
  const key = buildStallVoteKey(spotId, stallName);
  const current = state.stallVotes[key] || "";
  if (current === mood) {
    delete state.stallVotes[key];
    persistStallVotes();
    showToast(`已撤回对 ${stallName} 的评价`);
    return;
  }
  state.stallVotes[key] = mood;
  persistStallVotes();
  showToast(`已更新 ${stallName} 的评价`);
}

function getMyStallVote(spotId, stallName) {
  if (!spotId || !stallName) return "";
  return state.stallVotes[buildStallVoteKey(spotId, stallName)] || "";
}

function normalizeStoredVote(value) {
  if (value === "good" || value === "ok" || value === "bad") return value;
  if (!value || typeof value !== "object") return "";
  const good = Number(value.good || 0);
  const ok = Number(value.ok || 0);
  const bad = Number(value.bad || 0);
  const entries = [
    { mood: "good", score: good },
    { mood: "ok", score: ok },
    { mood: "bad", score: bad },
  ].sort((a, b) => b.score - a.score);
  return entries[0].score > 0 ? entries[0].mood : "";
}

function getStallAddress(spot, stall) {
  const campusName = getCampusName(spot.campusId);
  const lat = Number(spot.lat || 0).toFixed(4);
  const lng = Number(spot.lng || 0).toFixed(4);
  return `${campusName}·${spot.name}·${stall.name}（${lat}, ${lng}）`;
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const area = document.createElement("textarea");
      area.value = text;
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      const ok = document.execCommand("copy");
      area.remove();
      return Boolean(ok);
    } catch {
      return false;
    }
  }
}

function renderCampusCenterPhone() {
  const selectedCampus =
    state.campus === "all" ? null : campuses.find((campus) => campus.id === state.campus) || null;
  if (selectedCampus) {
    if (hotlineChip) {
      hotlineChip.textContent = `高校食堂中心电话：${selectedCampus.name} ${selectedCampus.centerPhone}`;
    }
    return;
  }
  const allSummary = campuses
    .map((campus) => `${campus.name.replace("大学", "").replace("学院", "")} ${campus.centerPhone}`)
    .join(" ｜ ");
  if (hotlineChip) {
    hotlineChip.textContent = `高校食堂中心电话：${allSummary}`;
  }
}

boot();
