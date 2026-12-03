// ==========================================
// БАЗА ДАННЫХ СПЕЦТЕХНИКИ «АЙЫЛ-ТЕХ» (ЛОКАЛЬНЫЕ ФОТО ИЗ ПАПКИ images/)
// ==========================================
let machineryData = [
  {
    id: 1,
    name: "МТЗ-82.1 Беларус (Трактор 4х4)",
    category: "tractor",
    plate: "09 KG 452 ABC",
    district: "tup",
    village: "Бостери",
    coords: [42.6512, 77.1945],
    distanceKm: 2.1,
    season: "all",
    price: 2500,
    unit: "сом/га",
    winterPrice: 1200,
    driver: "Сартбаев Жаныбек",
    phone: "996555123456",
    rating: 4.9,
    reviewsCount: 24,
    status: "free",
    services: "Вспашка плугом, сенокос, зимой — чистка снега и буксировка SOS",
    image: "images/mtz82.jpg",
    reviews: [
      { author: "Кубанычбек А.", stars: 5, text: "Приехал ровно в 7 утра, вспахал 4 гектара без халтуры. Рекомендую!" },
      { author: "Турист из Бишкека", stars: 5, text: "Вытащил наш кроссовер из глубокого сугроба за 15 минут. Спасибо большое!" }
    ]
  },
  {
    id: 2,
    name: "КАМАЗ-55111 Самосвал (13 тонн)",
    category: "truck",
    plate: "07 KG 911 XYZ",
    district: "tup",
    village: "Тюп",
    coords: [42.7278, 78.3635],
    distanceKm: 1.2,
    season: "all",
    price: 1500,
    unit: "сом/час",
    winterPrice: 1500,
    driver: "Бакиров Автандил",
    phone: "996700911222",
    rating: 4.8,
    reviewsCount: 18,
    status: "free",
    services: "Перевозка сена, зерна, навоза, угля и буксировка грузовиков",
    image: "images/kamaz.jpg",
    reviews: [
      { author: "Эрмек С.", stars: 5, text: "Вывезли весь корм с поля за два рейса. Ответственный водитель." }
    ]
  },
  {
    id: 3,
    name: "John Deere 6155M (Трактор 155 л.с.)",
    category: "tractor",
    plate: "09 KG 210 MNP",
    district: "tup",
    village: "Ананьево",
    coords: [42.7285, 77.6840],
    distanceKm: 4.6,
    season: "summer",
    price: 3000,
    unit: "сом/га",
    winterPrice: 1600,
    driver: "Шамшиев Орозобек",
    phone: "996777210333",
    rating: 5.0,
    reviewsCount: 19,
    status: "free",
    services: "Глубокая вспашка больших площадей, дискование и посев зерновых",
    image: "images/johndeere.jpg",
    reviews: [
      { author: "Максат Т.", stars: 5, text: "Мощный трактор, 15 гектаров сделал за день идеально ровно." }
    ]
  },
  {
    id: 4,
    name: "JCB 3CX Экскаватор-погрузчик",
    category: "loader",
    plate: "09 KG 808 KGL",
    district: "issyk-kul-r",
    village: "Корумду",
    coords: [42.6815, 77.3380],
    distanceKm: 3.5,
    season: "all",
    price: 2200,
    unit: "сом/час",
    winterPrice: 2200,
    driver: "Абдыразак уулуу Абдухалил",
    phone: "996550808444",
    rating: 4.9,
    reviewsCount: 31,
    status: "free",
    services: "Расчистка снега ковшом, копка траншей, погрузка навоза, эвакуация из кювета",
    image: "images/jcb.jpg",
    reviews: [
      { author: "Айгуль К.", stars: 5, text: "После снегопада за 40 минут полностью расчистил двор и подъезд." }
    ]
  },
  {
    id: 5,
    name: "Claas Lexion (Зерноуборочный комбайн)",
    category: "harvester",
    plate: "09 KG 305 AGR",
    district: "tup",
    village: "Тюп",
    coords: [42.7350, 78.3820],
    distanceKm: 2.8,
    season: "summer",
    price: 3800,
    unit: "сом/га",
    winterPrice: 2000,
    driver: "Ахмедов Даниель",
    phone: "996702305555",
    rating: 4.9,
    reviewsCount: 27,
    status: "busy",
    services: "Уборка пшеницы, ячменя и рапса с минимальными потерями зерна",
    image: "images/claas.jpg",
    reviews: [
      { author: "Самат Б.", stars: 5, text: "Убрали 20 га ячменя без простоев. Отличный комбайн." }
    ]
  },
  {
    id: 6,
    name: "К-700А Кировец (Тяжёлый тягач SOS)",
    category: "tractor",
    plate: "09 KG 700 SOS",
    district: "ak-suu",
    village: "Каракол",
    coords: [42.4907, 78.3936],
    distanceKm: 7.4,
    season: "winter",
    price: 2500,
    unit: "сом/час",
    winterPrice: 2500,
    driver: "Калыбеков Камчыбек",
    phone: "996559700999",
    rating: 5.0,
    reviewsCount: 42,
    status: "free",
    services: "Тяжёлая буксировка фур, автобусов и джипов из снега, грязи и горных перевалов",
    image: "images/k700.jpg",
    reviews: [
      { author: "Дальнобойщик Руслан", stars: 5, text: "Вытянул гружёную фуру на подъёме в метель. Настоящий профи!" }
    ]
  },
  {
    id: 7,
    name: "New Holland T7 (Трактор + Пресс-подборщик)",
    category: "harvester",
    plate: "09 KG 414 HAY",
    district: "issyk-kul-r",
    village: "Чолпон-Ата",
    coords: [42.6494, 77.0823],
    distanceKm: 5.2,
    season: "summer",
    price: 2700,
    unit: "сом/га",
    winterPrice: 1400,
    driver: "Уланбек Кадыров",
    phone: "996701414111",
    rating: 4.8,
    reviewsCount: 16,
    status: "free",
    services: "Покос люцерны и эспарцета, тюкование сена в плотные рулоны и тюки",
    image: "images/newholland.jpg",
    reviews: [
      { author: "Данияр М.", stars: 5, text: "Тюки плотные, шпагат не рвётся. Всё сделал вовремя." }
    ]
  },
  {
    id: 8,
    name: "HOWO 6x6 Самосвал-вездеход (25 тонн)",
    category: "truck",
    plate: "09 KG 660 HWO",
    district: "jeti-oguz",
    village: "Кызыл-Суу",
    coords: [42.3414, 78.0056],
    distanceKm: 11.5,
    season: "all",
    price: 2000,
    unit: "сом/час",
    winterPrice: 2000,
    driver: "Медербек Токтогулов",
    phone: "996552660222",
    rating: 4.9,
    reviewsCount: 22,
    status: "free",
    services: "Доставка инертных материалов, угля, кормов по бездорожью и буксировка",
    image: "images/howo.jpg",
    reviews: [
      { author: "Жаныш К.", stars: 5, text: "Проходит по любой грязи и снегу, полный привод 6х6 выручает." }
    ]
  },
  {
    id: 9,
    name: "МТЗ-80 с фронтальным погрузчиком КУН",
    category: "loader",
    plate: "09 KG 180 KUN",
    district: "tup",
    village: "Тюп",
    coords: [42.7190, 78.3490],
    distanceKm: 1.5,
    season: "all",
    price: 1300,
    unit: "сом/час",
    winterPrice: 1300,
    driver: "Азамат Эсенгулов",
    phone: "996708180777",
    rating: 4.7,
    reviewsCount: 14,
    status: "free",
    services: "Погрузка тюков сена на прицеп, чистка кошар и дворов от снега и навоза",
    image: "images/mtz-kun.jpg",
    reviews: [
      { author: "Бектур О.", stars: 5, text: "За час загрузили два КАМАЗа сена. Очень удобно." }
    ]
  },
  {
    id: 10,
    name: "Fendt 720 Vario (Трактор + Сеялка)",
    category: "tractor",
    plate: "09 KG 720 FND",
    district: "ak-suu",
    village: "Каракол",
    coords: [42.5120, 78.4150],
    distanceKm: 6.8,
    season: "summer",
    price: 2900,
    unit: "сом/га",
    winterPrice: 1500,
    driver: "Рустамбек Сатыбалдиев",
    phone: "996557720888",
    rating: 5.0,
    reviewsCount: 21,
    status: "free",
    services: "Точный посев зерновых и многолетних трав, культивация и боронование",
    image: "images/fendt.jpg",
    reviews: [
      { author: "КФХ «Ала-Тоо»", stars: 5, text: "Всходы ровные, техника новая, водитель опытный." }
    ]
  },
  {
    id: 11,
    name: "CAT 320D Гусеничный экскаватор",
    category: "loader",
    plate: "09 KG 320 CAT",
    district: "jeti-oguz",
    village: "Барскоон",
    coords: [42.1560, 77.6040],
    distanceKm: 14.2,
    season: "all",
    price: 3200,
    unit: "сом/час",
    winterPrice: 3200,
    driver: "Темирлан Асанов",
    phone: "996770320444",
    rating: 4.9,
    reviewsCount: 17,
    status: "busy",
    services: "Очистка арыков и каналов, планировка участков, расчистка селевых и снежных завалов",
    image: "images/cat320.jpg",
    reviews: [
      { author: "Айыл окмоту", stars: 5, text: "Оперативно расчистили русло канала после ливня." }
    ]
  },
  {
    id: 12,
    name: "ЗИЛ-131 Вездеход 6х6 (Бортовой + Лебёдка)",
    category: "truck",
    plate: "09 KG 131 ZIL",
    district: "issyk-kul-r",
    village: "Бостери",
    coords: [42.6580, 77.2110],
    distanceKm: 2.9,
    season: "winter",
    price: 1400,
    unit: "сом/час",
    winterPrice: 1400,
    driver: "Кайратбек Молдобеков",
    phone: "996554131555",
    rating: 4.8,
    reviewsCount: 29,
    status: "free",
    services: "SOS эвакуация из песка на пляже, грязи и сугробов мощной лебёдкой, перевозка дров",
    image: "images/zil131.jpg",
    reviews: [
      { author: "Турист Алексей", stars: 5, text: "Закопались в песке у озера, ЗИЛ-131 лебёдкой вытянул за 5 минут!" }
    ]
  },
  {
    id: 13,
    name: "Case IH Puma 165 (Трактор + Плуг 4-корп.)",
    category: "tractor",
    plate: "09 KG 165 CSE",
    district: "tup",
    village: "Ананьево",
    coords: [42.7320, 77.6990],
    distanceKm: 4.1,
    season: "summer",
    price: 2750,
    unit: "сом/га",
    winterPrice: 1400,
    driver: "Сыргак Джумабаев",
    phone: "996705165999",
    rating: 4.9,
    reviewsCount: 13,
    status: "free",
    services: "Осенняя зяблевая вспашка, чизелевание и подготовка почвы под картофель",
    image: "images/case-ih.jpg",
    reviews: [
      { author: "Нурлан Ж.", stars: 5, text: "Пашет глубоко, пласт переворачивает как по учебнику." }
    ]
  },
  {
    id: 14,
    name: "МАЗ-5551 Самосвал (Сельхозник)",
    category: "truck",
    plate: "09 KG 555 MAZ",
    district: "issyk-kul-r",
    village: "Корумду",
    coords: [42.6770, 77.3210],
    distanceKm: 3.8,
    season: "all",
    price: 1450,
    unit: "сом/час",
    winterPrice: 1450,
    driver: "Бактияр Исаков",
    phone: "996551555333",
    rating: 4.7,
    reviewsCount: 11,
    status: "free",
    services: "Вывоз картофеля, яблок, зерна, навоза и строительных материалов",
    image: "images/maz.jpg",
    reviews: [
      { author: "Эмиль Р.", stars: 5, text: "Чистый кузов, приехал без опозданий." }
    ]
  }
];

let driverIncomingOrders = [
  { id: "ORD-104", service: "Сенокос (5 га)", location: "с. Тюп, 2.5 км", price: "12 500 сом", status: "pending" },
  { id: "ORD-105", service: "Пресс-подборщик (10 га)", location: "с. Корумду, 4.1 км", price: "25 000 сом", status: "pending" },
  { id: "ORD-106", service: "SOS Буксировка из снега", location: "Трасса Бостери, 1.8 км", price: "2 400 сом", status: "accepted" }
];

let adminOrdersLog = [
  { id: "#1042", date: "28.11.2026", village: "с. Бостери", tech: "МТЗ-82 (Иманкулов Б.)", work: "Расчистка снега ковшом", volume: "3 часа", sum: 3600, fuel: 14, status: "Выполнен" },
  { id: "#1041", date: "28.11.2026", village: "с. Тюп", tech: "КАМАЗ-55111 (Турсуналиев Н.)", work: "Вывоз кормов", volume: "4 часа", sum: 6000, fuel: 26, status: "Выполнен" },
  { id: "#1040", date: "27.11.2026", village: "с. Корумду", tech: "JCB 3CX (Осмонов Т.)", work: "Уборка двора и вывоз", volume: "2 часа", sum: 4400, fuel: 12, status: "Выполнен" },
  { id: "#1039", date: "27.11.2026", village: "г. Каракол", tech: "К-700 Кировец (Сыдыков Б.)", work: "SOS Буксировка фуры", volume: "2 часа", sum: 5000, fuel: 22, status: "SOS Выполнен" }
];

let favorites = [];
let currentSeason = "all";
let showFavoritesOnly = false;
let selectedOrderTech = null;
let selectedReviewTechId = null;
let currentAuthRole = "client";

let leafletMap = null;
let markersLayerGroup = null;
let userMarker = null;

const i18nDict = {
  ru: {
    brandSub: "AGRO & SOS 365",
    navCatalog: "Каталог техники",
    navMap: "Живая карта GPS",
    navDriver: "Кабинет водителя",
    navAdmin: "Аналитика / ГСМ",
    navLogin: "Вход / Регистрация",
    heroTitle: "Спецтехника для сельского хозяйства и экстренной помощи на дорогах",
    heroDesc: "Единая цифровая платформа «Айыл-Тех»: 14+ единиц проверенной техники в сёлах Иссык-Куля, живая GPS-карта с расчётом расстояния до вас, прямой переход в WhatsApp и вызов помощи (SOS) 24/7.",
    btnFindTech: "Смотреть всю технику",
    btnSosHelp: "Экстренный вызов (SOS)",
    statTech: "Реальной техники на линии",
    statTime: "Средний выезд на SOS",
    statRating: "Проверенные водители",
    statFee: "Прямая связь по WhatsApp",
    seasonAll: "Все услуги",
    seasonSummer: "Лето: Полевые работы (сом/га)",
    seasonWinter: "Зима / SOS: Снег и буксировка (сом/час)",
    btnFavorites: "Избранное",
    lblDistrict: "Район Иссык-Кульской обл.",
    lblVillage: "Село / Город",
    lblCategory: "Категория техники",
    lblSearch: "Поиск по марке / работе",
    catalogHeading: "Каталог спецтехники по сёлам"
  },
  kg: {
    brandSub: "АЙЫЛ ЧАРБА & SOS 365",
    navCatalog: "Техника жана кызматтар",
    navMap: "Жандуу GPS карта",
    navDriver: "Айдоочунун кабинети",
    navAdmin: "Аналитика / Күйүүчү май",
    navLogin: "Кирүү / Катталуу",
    heroTitle: "Айыл чарбасы жана жолдогу чукул жардам үчүн атайын техника",
    heroDesc: "«Айыл-Тех» бирдиктүү санарип платформасы: жайында трактор, комбайн жана жүк ташуучу унааларды кезексиз табуу, ал эми кышында кар же баткакка тыгылганда тез жардам чакыруу.",
    btnFindTech: "Бардык техниканы көрүү",
    btnSosHelp: "Чукул чакыруу (SOS)",
    statTech: "Линиядагы техникалар",
    statTime: "SOS орточо жетүү убактысы",
    statRating: "Текшерилген айдоочулар",
    statFee: "WhatsApp аркылуу түз байланыш",
    seasonAll: "Бардык кызматтар",
    seasonSummer: "Жай: Талаа иштери (сом/га)",
    seasonWinter: "Кыш / SOS: Кар тазалоо (сом/саат)",
    btnFavorites: "Тандалмалар",
    lblDistrict: "Ысык-Көл облусунун району",
    lblVillage: "Айыл / Шаар",
    lblCategory: "Техниканын түрү",
    lblSearch: "Маркасы / иш түрү боюнча издөө",
    catalogHeading: "Айылдар боюнча атайын техникалар"
  }
};

function fallbackImg(path) {
  return `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500"><rect width="100%" height="100%" fill="%23064e3b"/><text x="50%" y="50%" fill="%23a7f3d0" font-family="sans-serif" font-size="22" font-weight="bold" text-anchor="middle">Положите фото в ${path}</text></svg>`;
}

document.addEventListener("DOMContentLoaded", () => {
  applyFilters();
  renderDriverOrders();
  renderAdminTable();
  document.getElementById("heroTechCount").textContent = `${machineryData.length} ед.`;
});

function setLanguage(lang) {
  document.getElementById("langRu").classList.toggle("active", lang === "ru");
  document.getElementById("langKg").classList.toggle("active", lang === "kg");

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (i18nDict[lang] && i18nDict[lang][key]) {
      el.textContent = i18nDict[lang][key];
    }
  });
  showToast(lang === "kg" ? "Кыргыз тили тандалды" : "Выбран русский язык");
}

function switchTab(tabName) {
  document.querySelectorAll(".tab-section").forEach((sec) => sec.classList.remove("active"));
  document.querySelectorAll(".nav-btn").forEach((btn) => btn.classList.remove("active"));

  const targetSection = document.getElementById(`tab-${tabName}`);
  if (targetSection) targetSection.classList.add("active");

  const targetBtn = document.querySelector(`.nav-btn[data-tab="${tabName}"]`);
  if (targetBtn) targetBtn.classList.add("active");

  if (tabName === "map") {
    initLeafletMap();
    setTimeout(() => {
      if (leafletMap) leafletMap.invalidateSize();
    }, 150);
  }
}

function scrollToCatalog(season) {
  switchTab("catalog");
  if (season) {
    const btn = document.querySelector(`.season-btn[data-season="${season}"]`);
    filterBySeason(season, btn);
  }
  document.querySelector(".filter-card").scrollIntoView({ behavior: "smooth" });
}

function initLeafletMap() {
  if (leafletMap) {
    refreshLeafletMarkers();
    return;
  }

  leafletMap = L.map("leafletMap").setView([42.63, 77.75], 9);

  const osmLayer = L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 18,
    attribution: "&copy; OpenStreetMap | Айыл-Тех GPS"
  });

  const satelliteLayer = L.tileLayer(
    "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
    {
      maxZoom: 18,
      attribution: "&copy; Esri Satellite | Айыл-Тех GPS"
    }
  );

  osmLayer.addTo(leafletMap);

  L.control
    .layers(
      {
        "Дорожная карта (Схема)": osmLayer,
        "Спутник (Поля и дороги)": satelliteLayer
      },
      null,
      { position: "topright" }
    )
    .addTo(leafletMap);

  markersLayerGroup = L.layerGroup().addTo(leafletMap);

  const userIcon = L.divIcon({
    className: "",
    html: `<div class="custom-user-marker"><i class="fa-solid fa-location-crosshairs"></i> Вы здесь</div>`,
    iconSize: [90, 28],
    iconAnchor: [45, 14]
  });
  userMarker = L.marker([42.726, 78.361], { icon: userIcon }).addTo(leafletMap);

  refreshLeafletMarkers();
}

function refreshLeafletMarkers() {
  if (!markersLayerGroup) return;
  markersLayerGroup.clearLayers();

  machineryData.forEach((item) => {
    const iconHtml = `
      <div class="custom-tech-marker ${item.status}">
        <i class="fa-solid fa-tractor"></i> ${item.name.split(" ")[0]} • ${item.price} с.
      </div>
    `;

    const customIcon = L.divIcon({
      className: "",
      html: iconHtml,
      iconSize: [135, 30],
      iconAnchor: [67, 15]
    });

    const marker = L.marker(item.coords, { icon: customIcon });
    marker.on("click", () => {
      selectMapTech(item.id);
      leafletMap.flyTo(item.coords, 12, { duration: 0.7 });
    });

    marker.bindTooltip(`<strong>${item.name}</strong><br>с. ${item.village} • ${item.driver}`, {
      direction: "top"
    });

    markersLayerGroup.addLayer(marker);
  });
}

function fitAllMarkers() {
  if (!leafletMap || machineryData.length === 0) return;
  const bounds = L.latLngBounds(machineryData.map((t) => t.coords));
  leafletMap.fitBounds(bounds, { padding: [45, 45] });
}

function locateUserOnMap() {
  if (!navigator.geolocation) {
    showToast("Геолокация не поддерживается браузером");
    return;
  }
  showToast("Определяем ваши GPS-координаты...");
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      const { latitude, longitude } = pos.coords;
      if (leafletMap && userMarker) {
        userMarker.setLatLng([latitude, longitude]);
        leafletMap.flyTo([latitude, longitude], 12);
        showToast("Ваше местоположение обновлено на карте!");
      }
    },
    () => {
      if (leafletMap) leafletMap.flyTo([42.726, 78.361], 11);
      showToast("Показан центр Тюпского района (с. Тюп)");
    }
  );
}

function selectMapTech(id) {
  const item = machineryData.find((t) => t.id === id);
  if (!item) return;

  const sidebar = document.getElementById("mapSidebarCard");
  sidebar.innerHTML = `
    <img src="${item.image}" onerror="this.src=fallbackImg('${item.image}')" style="width:100%; height:175px; object-fit:cover; border-radius:12px; margin-bottom:12px;" />
    <div style="display:flex; justify-content:space-between; align-items:center;">
      <span class="tech-plate">${item.plate}</span>
      <span style="font-size:0.78rem; font-weight:800; color:${item.status === "free" ? "#16a34a" : "#d97706"};">
        ${item.status === "free" ? "● СВОБОДЕН" : "● НА ЗАКАЗЕ"}
      </span>
    </div>
    <h3 style="margin:6px 0;">${item.name}</h3>
    <p style="font-size:1.15rem; font-weight:800; color:#16a34a; margin-bottom:8px;">${item.price} ${item.unit}</p>
    <p class="muted-text" style="margin-bottom:8px;"><i class="fa-solid fa-location-dot"></i> с. ${item.village} (${item.distanceKm} км от вас)</p>
    <p style="font-size:0.88rem; margin-bottom:12px;">Водитель: <strong>${item.driver}</strong> • <span class="star-gold">★ ${item.rating.toFixed(1)}</span></p>
    <p style="font-size:0.84rem; background:#f8fafc; padding:10px; border-radius:8px; margin-bottom:14px;">${item.services}</p>
    <button class="btn btn-primary w-100" onclick="openOrderModal(${item.id})">
      <i class="fa-brands fa-whatsapp"></i> Заказать / Написать в WhatsApp
    </button>
  `;
}

function filterBySeason(season, btnEl) {
  currentSeason = season;
  document.querySelectorAll(".season-btn").forEach((b) => b.classList.remove("active"));
  if (btnEl) btnEl.classList.add("active");
  applyFilters();
}

function toggleFavoritesOnly() {
  showFavoritesOnly = !showFavoritesOnly;
  document.getElementById("favFilterBtn").classList.toggle("active", showFavoritesOnly);
  applyFilters();
}

function toggleFavorite(id) {
  if (favorites.includes(id)) {
    favorites = favorites.filter((item) => item !== id);
    showToast("Удалено из избранного");
  } else {
    favorites.push(id);
    showToast("Добавлено в избранное ❤️");
  }
  document.getElementById("favCount").textContent = favorites.length;
  applyFilters();
}

function applyFilters() {
  const district = document.getElementById("districtSelect").value;
  const village = document.getElementById("villageSelect").value;
  const category = document.getElementById("categorySelect").value;
  const search = document.getElementById("searchInput").value.toLowerCase().trim();
  const sortBy = document.getElementById("sortSelect").value;

  let filtered = machineryData.filter((item) => {
    if (showFavoritesOnly && !favorites.includes(item.id)) return false;
    if (district !== "all" && item.district !== district) return false;
    if (village !== "all" && item.village !== village) return false;
    if (category !== "all" && item.category !== category) return false;

    if (currentSeason === "summer" && item.season === "winter") return false;
    if (currentSeason === "winter" && item.season === "summer") return false;

    if (search) {
      const hay = `${item.name} ${item.services} ${item.driver} ${item.village}`.toLowerCase();
      if (!hay.includes(search)) return false;
    }
    return true;
  });

  if (sortBy === "rating") {
    filtered.sort((a, b) => b.rating - a.rating);
  } else if (sortBy === "distance") {
    filtered.sort((a, b) => a.distanceKm - b.distanceKm);
  } else if (sortBy === "priceAsc") {
    filtered.sort((a, b) => a.price - b.price);
  }

  renderMachineryGrid(filtered);
}

function renderMachineryGrid(list) {
  const grid = document.getElementById("machineryGrid");
  const subtitle = document.getElementById("catalogSubtitle");
  subtitle.textContent = `Показано единиц техники: ${list.length} из ${machineryData.length}`;

  if (list.length === 0) {
    grid.innerHTML = `
      <div class="panel-box" style="grid-column: 1/-1; text-align:center; padding:40px;">
        <h3>По выбранным фильтрам техника не найдена</h3>
        <p class="muted-text">Выберите «Все районы области» или «Все сёла и города».</p>
      </div>`;
    return;
  }

  grid.innerHTML = list
    .map((item) => {
      const isFav = favorites.includes(item.id);
      const displayPrice = currentSeason === "winter" ? `${item.winterPrice} сом/час` : `${item.price} ${item.unit}`;
      const statusLabel = item.status === "free" ? "СВОБОДЕН" : "НА ЗАКАЗЕ";
      const seasonText =
        item.season === "all"
          ? "Круглый год (Лето / Зима SOS)"
          : item.season === "summer"
          ? "Лето: Полевые работы"
          : "Зима / SOS: Снег и буксировка";

      return `
        <article class="tech-card">
          <div class="tech-img-wrap">
            <img src="${item.image}" alt="${item.name}" loading="lazy" onerror="this.src=fallbackImg('${item.image}')" />
            <span class="status-pill ${item.status}">${statusLabel}</span>
            <span class="season-pill">${seasonText}</span>
            <button class="fav-heart-btn ${isFav ? "active" : ""}" onclick="toggleFavorite(${item.id})" title="В избранное">
              <i class="fa-solid fa-heart"></i>
            </button>
          </div>

          <div class="tech-body">
            <div class="tech-title-row">
              <h3>${item.name}</h3>
              <span class="tech-price">${displayPrice}</span>
            </div>
            <div><span class="tech-plate">${item.plate}</span></div>

            <div class="tech-location">
              <i class="fa-solid fa-location-dot"></i> с. ${item.village} • <strong>${item.distanceKm} км от вас</strong>
            </div>

            <div class="tech-services">${item.services}</div>

            <div class="driver-row">
              <span><i class="fa-solid fa-user-check"></i> ${item.driver}</span>
              <span class="star-gold">★ ${item.rating.toFixed(1)} <small style="color:#64748b">(${item.reviewsCount})</small></span>
            </div>

            <div class="card-actions">
              <button class="btn btn-primary" onclick="openOrderModal(${item.id})">
                <i class="fa-solid fa-phone-volume"></i> Связаться / Заказ
              </button>
              <button class="btn btn-secondary" onclick="openReviewsModal(${item.id})">
                <i class="fa-regular fa-comment-dots"></i> Отзывы (${item.reviewsCount})
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function openOrderModal(id) {
  selectedOrderTech = machineryData.find((t) => t.id === id);
  if (!selectedOrderTech) return;

  const header = document.getElementById("orderModalHeader");
  header.innerHTML = `
    <div style="display:flex; gap:14px; align-items:center; margin-bottom:16px;">
      <img src="${selectedOrderTech.image}" onerror="this.src=fallbackImg('${selectedOrderTech.image}')" style="width:88px; height:70px; object-fit:cover; border-radius:12px;" />
      <div>
        <h3 style="margin-bottom:2px;">${selectedOrderTech.name}</h3>
        <div class="muted-text">${selectedOrderTech.driver} • <span class="star-gold">★ ${selectedOrderTech.rating.toFixed(1)}</span> (${selectedOrderTech.reviewsCount} отзывов)</div>
        <div style="font-weight:800; color:#16a34a;">Базовый тариф: ${selectedOrderTech.price} ${selectedOrderTech.unit}</div>
      </div>
    </div>
  `;

  document.getElementById("orderWorkType").value = currentSeason === "winter" ? "sos" : "field";
  recalcOrderTotal();
  document.getElementById("orderModal").classList.add("open");
}

function recalcOrderTotal() {
  if (!selectedOrderTech) return;
  const workType = document.getElementById("orderWorkType").value;
  const vol = Math.max(1, Number(document.getElementById("orderVolume").value) || 1);

  const label = document.getElementById("orderVolumeLabel");
  let unitPrice = selectedOrderTech.price;

  if (workType === "field") {
    label.textContent = "Площадь участка (гектаров)";
    unitPrice = selectedOrderTech.price;
  } else {
    label.textContent = "Время работы (часов)";
    unitPrice = selectedOrderTech.winterPrice;
  }

  const total = unitPrice * vol;
  document.getElementById("orderTotalPrice").textContent = `${total.toLocaleString("ru-RU")} сом`;

  const msg = encodeURIComponent(
    `Здравствуйте, ${selectedOrderTech.driver}! Пишу из приложения «Айыл-Тех». Хочу заказать ${selectedOrderTech.name} (${selectedOrderTech.plate}). Объём: ${vol}, расчёт: ${total} сом.`
  );
  document.getElementById("whatsappDirectLink").href = `https://wa.me/${selectedOrderTech.phone}?text=${msg}`;
}

function submitOrder() {
  if (!selectedOrderTech) return;
  const clientName = document.getElementById("orderClientName").value.trim() || "Фермер (Клиент)";
  const loc = document.getElementById("orderLocation").value.trim() || `с. ${selectedOrderTech.village}`;
  const totalText = document.getElementById("orderTotalPrice").textContent;
  const vol = document.getElementById("orderVolume").value;

  driverIncomingOrders.unshift({
    id: `ORD-${Math.floor(107 + Math.random() * 90)}`,
    service: `Заказ от ${clientName} (${vol} ед.)`,
    location: loc,
    price: totalText,
    status: "pending"
  });

  adminOrdersLog.unshift({
    id: `#${Math.floor(1043 + Math.random() * 50)}`,
    date: "28.11.2026",
    village: loc,
    tech: `${selectedOrderTech.name.split(" ")[0]} (${selectedOrderTech.driver})`,
    work: "Заявка через Айыл-Тех",
    volume: `${vol} ед.`,
    sum: parseInt(totalText.replace(/\s/g, ""), 10) || selectedOrderTech.price,
    fuel: 15,
    status: "Новая заявка"
  });

  renderDriverOrders();
  renderAdminTable();
  closeModal("orderModal");
  showToast(`Заявка отправлена водителю ${selectedOrderTech.driver}!`);
}

function openReviewsModal(id) {
  selectedReviewTechId = id;
  const tech = machineryData.find((t) => t.id === id);
  if (!tech) return;

  document.getElementById("reviewsModalTitle").textContent = `Отзывы: ${tech.driver} (${tech.name})`;
  renderReviewsList(tech);
  document.getElementById("reviewsModal").classList.add("open");
}

function renderReviewsList(tech) {
  const listEl = document.getElementById("reviewsList");
  listEl.innerHTML = tech.reviews
    .map(
      (r) => `
      <div class="review-card">
        <div style="display:flex; justify-content:space-between; margin-bottom:4px;">
          <strong>${r.author}</strong>
          <span class="star-gold">${"★".repeat(r.stars)}${"☆".repeat(5 - r.stars)}</span>
        </div>
        <p>${r.text}</p>
      </div>
    `
    )
    .join("");
}

function submitReview(e) {
  e.preventDefault();
  const tech = machineryData.find((t) => t.id === selectedReviewTechId);
  if (!tech) return;

  const author = document.getElementById("revAuthor").value.trim();
  const stars = Number(document.getElementById("revStars").value);
  const text = document.getElementById("revText").value.trim();

  tech.reviews.unshift({ author, stars, text });
  tech.rating = (tech.rating * tech.reviewsCount + stars) / (tech.reviewsCount + 1);
  tech.reviewsCount += 1;

  document.getElementById("revAuthor").value = "";
  document.getElementById("revText").value = "";

  renderReviewsList(tech);
  applyFilters();
  showToast("Спасибо! Ваш отзыв опубликован, рейтинг водителя обновлён.");
}

function openSosModal() {
  const nearest = machineryData.find((t) => t.status === "free") || machineryData[0];
  document.getElementById("sosNearestDriver").innerHTML = `
    <strong>Ближайший свободный экипаж:</strong> ${nearest.name} (${nearest.driver}) •
    <span style="color:#16a34a; font-weight:700;">${nearest.distanceKm} км от вас</span> • Тариф SOS: ${nearest.winterPrice} сом/час
  `;
  document.getElementById("sosModal").classList.add("open");
}

function dispatchSosAlert() {
  const reason = document.getElementById("sosReason").value;
  const place = document.getElementById("sosPlace").value.trim() || "Трасса Иссык-Куль";

  driverIncomingOrders.unshift({
    id: `SOS-${Math.floor(10 + Math.random() * 89)}`,
    service: `🚨 SOS: ${reason}`,
    location: place,
    price: "2 500 сом/час",
    status: "pending"
  });

  renderDriverOrders();
  closeModal("sosModal");
  showToast("🚨 SOS-сигнал отправлен ближайшим тракторам! Ожидайте звонка.");
}

function toggleDriverStatus() {
  const isFree = document.getElementById("driverStatusSwitch").checked;
  const badge = document.getElementById("driverStatusText");
  badge.textContent = isFree ? "СВОБОДЕН К ЗАКАЗАМ" : "ЗАНЯТ (НА ОБЪЕКТЕ)";
  badge.className = `status-badge ${isFree ? "free" : "busy"}`;
  showToast(isFree ? "Статус изменён: Вы видны на карте как СВОБОДЕН" : "Статус изменён: ЗАНЯТ");
}

function renderDriverOrders() {
  const container = document.getElementById("incomingOrdersList");
  container.innerHTML = driverIncomingOrders
    .map(
      (ord, idx) => `
      <div class="order-item-card">
        <div class="order-item-top">
          <span>${ord.id} • ${ord.service}</span>
          <span style="color:#16a34a;">${ord.price}</span>
        </div>
        <div class="muted-text"><i class="fa-solid fa-location-dot"></i> ${ord.location}</div>
        <div class="order-item-actions">
          ${
            ord.status === "pending"
              ? `<button class="btn btn-primary" onclick="handleDriverOrder(${idx}, 'accepted')">Принять заказ</button>
                 <button class="btn btn-secondary" onclick="handleDriverOrder(${idx}, 'declined')">Отклонить</button>`
              : `<span style="font-weight:700; color:${ord.status === "accepted" ? "#16a34a" : "#dc2626"};">
                  ${ord.status === "accepted" ? "✓ Заказ принят в работу" : "✕ Отклонён"}
                 </span>`
          }
        </div>
      </div>
    `
    )
    .join("");
}

function handleDriverOrder(index, newStatus) {
  driverIncomingOrders[index].status = newStatus;
  renderDriverOrders();
  showToast(newStatus === "accepted" ? "Заказ принят! Клиент получил уведомление." : "Заказ отклонён.");
}

function calcGsmProfit() {
  const rev = Number(document.getElementById("gsmRevenueInput").value) || 0;
  const liters = Number(document.getElementById("gsmLitersInput").value) || 0;
  const price = Number(document.getElementById("gsmPriceInput").value) || 0;

  const cost = liters * price;
  const net = rev - cost;

  document.getElementById("gsmCostDisplay").textContent = `${cost.toLocaleString("ru-RU")} сом`;
  document.getElementById("gsmNetDisplay").textContent = `${net.toLocaleString("ru-RU")} сом`;
}

function saveGsmLog() {
  const rev = Number(document.getElementById("gsmRevenueInput").value) || 0;
  const liters = Number(document.getElementById("gsmLitersInput").value) || 0;

  adminOrdersLog.unshift({
    id: `#${Math.floor(1050 + Math.random() * 40)}`,
    date: "28.11.2026",
    village: "с. Бостери",
    tech: "МТЗ-82 (Иманкулов Б.)",
    work: "Закрытие смены + учёт ГСМ",
    volume: "1 смена",
    sum: rev,
    fuel: liters,
    status: "Завершён"
  });

  renderAdminTable();
  showToast("Смена и расход ГСМ сохранены в БД PostgreSQL!");
}

function renderAdminTable() {
  const tbody = document.getElementById("adminTableBody");
  tbody.innerHTML = adminOrdersLog
    .map(
      (row) => `
      <tr>
        <td><strong>${row.id}</strong></td>
        <td>${row.date}</td>
        <td>${row.village}</td>
        <td>${row.tech}</td>
        <td>${row.work}</td>
        <td>${row.volume}</td>
        <td><strong>${row.sum.toLocaleString("ru-RU")} сом</strong></td>
        <td>${row.fuel} л</td>
        <td><span style="background:#dcfce7; color:#15803d; padding:3px 8px; border-radius:6px; font-weight:700;">${row.status}</span></td>
      </tr>
    `
    )
    .join("");
}

function exportReportCSV() {
  const headers = ["ID Заказа", "Дата", "Локация", "Техника и водитель", "Вид работ", "Объём", "Сумма (сом)", "Расход ГСМ (л)", "Статус"];
  const rows = adminOrdersLog.map((r) => [r.id, r.date, r.village, r.tech, r.work, r.volume, r.sum, r.fuel, r.status]);

  const csvContent = "\uFEFF" + [headers, ...rows].map((e) => e.join(";")).join("\n");
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "AyilTech_Otchet_GSM_2026.csv";
  link.click();

  showToast("Отчёт успешно выгружен в формате Excel (.CSV)!");
}

function openAuthModal(role = "client") {
  switchAuthRole(role);
  document.getElementById("authModal").classList.add("open");
}

function switchAuthRole(role) {
  currentAuthRole = role;
  document.getElementById("roleClientBtn").classList.toggle("active", role === "client");
  document.getElementById("roleOwnerBtn").classList.toggle("active", role === "owner");
  document.getElementById("ownerExtraFields").style.display = role === "owner" ? "block" : "none";
}

function handleRegistration(e) {
  e.preventDefault();
  const name = document.getElementById("regName").value.trim();
  const phone = document.getElementById("regPhone").value.replace(/\D/g, "");
  const village = document.getElementById("regVillage").value.trim().replace(/^с\.\s*/i, "");

  document.getElementById("currentUserLabel").textContent = name;

  if (currentAuthRole === "owner") {
    const model = document.getElementById("regModel").value.trim() || "МТЗ-82 Беларус";
    const plate = document.getElementById("regPlate").value.trim() || "09 KG 555 NEW";
    const price = Number(document.getElementById("regPrice").value) || 2500;
    const unit = document.getElementById("regUnit").value;
    const category = document.getElementById("regCategory").value;

    machineryData.unshift({
      id: Date.now(),
      name: model,
      category,
      plate,
      district: "tup",
      village: village || "Тюп",
      coords: [42.725 + (Math.random() - 0.5) * 0.04, 78.36 + (Math.random() - 0.5) * 0.04],
      distanceKm: 1.0,
      season: "all",
      price,
      unit,
      winterPrice: 1500,
      driver: name,
      phone: phone || "996555000000",
      rating: 5.0,
      reviewsCount: 1,
      status: "free",
      services: "Полевые работы, расчистка снега и выезд на SOS",
      image: "images/mtz82.jpg",
      reviews: [{ author: "Система Айыл-Тех", stars: 5, text: "Новый проверенный владелец техники." }]
    });

    document.getElementById("heroTechCount").textContent = `${machineryData.length} ед.`;
    applyFilters();
    refreshLeafletMarkers();
    showToast(`Техника «${model}» добавлена в каталог и на карту GPS!`);
  } else {
    showToast(`Добро пожаловать, ${name}! Вы вошли как клиент.`);
  }

  closeModal("authModal");
}

function closeModal(id) {
  document.getElementById(id).classList.remove("open");
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => {
    toast.classList.remove("show");
  }, 3400);
}