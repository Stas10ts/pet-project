/* =========================================================
   Быстрый билет — app.js
   Plain JavaScript, no libraries.
   Sections:
     1. Data (cities, classes, constants)
     2. State + helpers
     3. Search form (cities, dates, counters, validation)
     4. Mock flights generator (duration, price)
     5. Rendering flights
     6. Price charts (SVG)
     7. Cart
     8. Registration / login
     9. Currency + start of the app
   ========================================================= */

/* ---------- 1. DATA ---------- */

// Cities: lat/lon are used to count the distance, tz is the UTC offset in hours
// (winter time, the same for all dates - this is a mock). To add a city, add one line here.
const CITIES = [
  { name: "Алматы",          code: "ALA", lat: 43.24, lon: 76.89,  tz: 5 },
  { name: "Астана",          code: "NQZ", lat: 51.13, lon: 71.43,  tz: 5 },
  { name: "Москва",          code: "MOW", lat: 55.75, lon: 37.62,  tz: 3 },
  { name: "Санкт-Петербург", code: "LED", lat: 59.93, lon: 30.36,  tz: 3 },
  { name: "Сочи",            code: "AER", lat: 43.6,  lon: 39.72,  tz: 3 },
  { name: "Казань",          code: "KZN", lat: 55.8,  lon: 49.1,   tz: 3 },
  { name: "Екатеринбург",    code: "SVX", lat: 56.84, lon: 60.6,   tz: 5 },
  { name: "Новосибирск",     code: "OVB", lat: 55.01, lon: 82.93,  tz: 7 },
  { name: "Калининград",     code: "KGD", lat: 54.71, lon: 20.51,  tz: 2 },
  { name: "Владивосток",     code: "VVO", lat: 43.12, lon: 131.89, tz: 10 },
  { name: "Минск",           code: "MSQ", lat: 53.9,  lon: 27.57,  tz: 3 },
  { name: "Тбилиси",         code: "TBS", lat: 41.72, lon: 44.79,  tz: 4 },
  { name: "Баку",            code: "GYD", lat: 40.41, lon: 49.87,  tz: 4 },
  { name: "Стамбул",         code: "IST", lat: 41.0,  lon: 28.97,  tz: 3 },
  { name: "Дубай",           code: "DXB", lat: 25.25, lon: 55.36,  tz: 4 },

  // ---- added: Kazakhstan, Central Asia, Russia, Europe, Asia, Middle East, USA ----
  { name: "Шымкент", code: "CIT", lat: 42.36, lon: 69.48, tz: 5 },
  { name: "Актау", code: "SCO", lat: 43.86, lon: 51.09, tz: 5 },
  { name: "Атырау", code: "GUW", lat: 47.12, lon: 51.82, tz: 5 },
  { name: "Караганда", code: "KGF", lat: 49.67, lon: 73.33, tz: 5 },
  { name: "Ташкент", code: "TAS", lat: 41.26, lon: 69.28, tz: 5 },
  { name: "Самарканд", code: "SKD", lat: 39.7, lon: 66.98, tz: 5 },
  { name: "Бишкек", code: "FRU", lat: 43.06, lon: 74.48, tz: 6 },
  { name: "Душанбе", code: "DYU", lat: 38.54, lon: 68.82, tz: 5 },
  { name: "Ереван", code: "EVN", lat: 40.15, lon: 44.4, tz: 4 },
  { name: "Нижний Новгород", code: "GOJ", lat: 56.23, lon: 43.78, tz: 3 },
  { name: "Самара", code: "KUF", lat: 53.5, lon: 50.16, tz: 4 },
  { name: "Уфа", code: "UFA", lat: 54.56, lon: 55.88, tz: 5 },
  { name: "Челябинск", code: "CEK", lat: 55.31, lon: 61.5, tz: 5 },
  { name: "Омск", code: "OMS", lat: 54.97, lon: 73.31, tz: 6 },
  { name: "Красноярск", code: "KJA", lat: 56.17, lon: 92.49, tz: 7 },
  { name: "Иркутск", code: "IKT", lat: 52.27, lon: 104.39, tz: 8 },
  { name: "Хабаровск", code: "KHV", lat: 48.52, lon: 135.19, tz: 10 },
  { name: "Ростов-на-Дону", code: "ROV", lat: 47.49, lon: 39.92, tz: 3 },
  { name: "Краснодар", code: "KRR", lat: 45.03, lon: 39.17, tz: 3 },
  { name: "Париж", code: "CDG", lat: 49.01, lon: 2.55, tz: 1 },
  { name: "Лондон", code: "LHR", lat: 51.47, lon: -0.45, tz: 0 },
  { name: "Берлин", code: "BER", lat: 52.37, lon: 13.5, tz: 1 },
  { name: "Рим", code: "FCO", lat: 41.8, lon: 12.25, tz: 1 },
  { name: "Мадрид", code: "MAD", lat: 40.47, lon: -3.56, tz: 1 },
  { name: "Барселона", code: "BCN", lat: 41.3, lon: 2.08, tz: 1 },
  { name: "Амстердам", code: "AMS", lat: 52.31, lon: 4.76, tz: 1 },
  { name: "Прага", code: "PRG", lat: 50.1, lon: 14.26, tz: 1 },
  { name: "Вена", code: "VIE", lat: 48.11, lon: 16.57, tz: 1 },
  { name: "Афины", code: "ATH", lat: 37.94, lon: 23.94, tz: 2 },
  { name: "Варшава", code: "WAW", lat: 52.17, lon: 20.97, tz: 1 },
  { name: "Будапешт", code: "BUD", lat: 47.44, lon: 19.26, tz: 1 },
  { name: "Белград", code: "BEG", lat: 44.82, lon: 20.31, tz: 1 },
  { name: "Пекин", code: "PEK", lat: 40.08, lon: 116.58, tz: 8 },
  { name: "Шанхай", code: "PVG", lat: 31.14, lon: 121.81, tz: 8 },
  { name: "Гонконг", code: "HKG", lat: 22.31, lon: 113.91, tz: 8 },
  { name: "Сеул", code: "ICN", lat: 37.46, lon: 126.44, tz: 9 },
  { name: "Токио", code: "HND", lat: 35.55, lon: 139.78, tz: 9 },
  { name: "Бангкок", code: "BKK", lat: 13.69, lon: 100.75, tz: 7 },
  { name: "Пхукет", code: "HKT", lat: 8.11, lon: 98.32, tz: 7 },
  { name: "Сингапур", code: "SIN", lat: 1.36, lon: 103.99, tz: 8 },
  { name: "Куала-Лумпур", code: "KUL", lat: 2.75, lon: 101.71, tz: 8 },
  { name: "Хошимин", code: "SGN", lat: 10.82, lon: 106.66, tz: 7 },
  { name: "Бали", code: "DPS", lat: -8.75, lon: 115.17, tz: 8 },
  { name: "Дели", code: "DEL", lat: 28.56, lon: 77.1, tz: 5.5 },
  { name: "Мале (Мальдивы)", code: "MLE", lat: 4.19, lon: 73.53, tz: 5 },
  { name: "Доха", code: "DOH", lat: 25.27, lon: 51.61, tz: 3 },
  { name: "Абу-Даби", code: "AUH", lat: 24.43, lon: 54.65, tz: 4 },
  { name: "Тель-Авив", code: "TLV", lat: 32.01, lon: 34.88, tz: 2 },
  { name: "Каир", code: "CAI", lat: 30.12, lon: 31.41, tz: 2 },
  { name: "Хургада", code: "HRG", lat: 27.18, lon: 33.8, tz: 2 },
  { name: "Шарм-эш-Шейх", code: "SSH", lat: 27.98, lon: 34.39, tz: 2 },
  { name: "Анталья", code: "AYT", lat: 36.9, lon: 30.8, tz: 3 },
  { name: "Нью-Йорк", code: "JFK", lat: 40.64, lon: -73.78, tz: -5 },
  { name: "Лос-Анджелес", code: "LAX", lat: 33.94, lon: -118.41, tz: -8 },
  { name: "Майами", code: "MIA", lat: 25.79, lon: -80.29, tz: -5 },
];

// Cabin classes. multiplier = price compared with economy,
// bags = how many bags per passenger are already included in the ticket
const CABINS = {
  economy: {
    name: "Эконом",
    tagline: "Всё необходимое для спокойного перелёта",
    multiplier: 1,
    bags: 0,
    services: [
      { text: "Ручная кладь до 10 кг" },
      { text: "Стандартное кресло, шаг между рядами ~76 см" },
      { text: "Напитки на борту" },
      { text: "Багаж 23 кг — за доплату", paid: true },
      { text: "Горячее питание — за доплату", paid: true },
      { text: "Выбор места при регистрации — за доплату", paid: true },
    ],
  },
  business: {
    name: "Бизнес",
    tagline: "Больше места, комфорта и услуг",
    multiplier: 2.6,
    bags: 1,
    services: [
      { text: "Ручная кладь до 15 кг + личный предмет" },
      { text: "1 место багажа до 32 кг включено" },
      { text: "Широкое кресло с большим наклоном спинки" },
      { text: "Горячее питание и напитки" },
      { text: "Приоритетная регистрация и посадка" },
      { text: "Бесплатный выбор места" },
      { text: "Бизнес-зал в аэропорту" },
    ],
  },
  first: {
    name: "1 класс",
    tagline: "Максимум комфорта от двери до двери",
    multiplier: 4.5,
    bags: 2,
    services: [
      { text: "Ручная кладь до 15 кг + личный предмет" },
      { text: "2 места багажа до 32 кг включено" },
      { text: "Кресло-кровать, полностью раскладывается" },
      { text: "Меню от шеф-повара и напитки без ограничений" },
      { text: "Приоритетный проход (Fast Track) и посадка" },
      { text: "Персональный бортпроводник" },
      { text: "Бизнес-зал и трансфер до аэропорта" },
    ],
  },
};

const AIRLINES = ["AeroNord", "SkyWay", "Zeleny Air", "Altai Jet", "Silk Wings", "Baltic Lines"];

const BAG_PRICE = 3500;     // price of one extra bag, rubles

// Currencies. All prices inside the code are counted in rubles,
// and are converted only when shown on the screen.
// perRuble = how many units of this currency you get for 1 ruble.
// The rates are approximate (mock) - change them here if you need.
const CURRENCIES = {
  RUB: { symbol: "₽", perRuble: 1 },
  KZT: { symbol: "₸", perRuble: 6.25 },     // about 500 tenge = 1 dollar
  USD: { symbol: "$", perRuble: 0.0125 },   // about 80 rubles = 1 dollar
};
const MAX_PASSENGERS = 9;
const MAX_BAGS = 3;         // per passenger
const SPEED_KMH = 800;      // average speed of the plane

// Seasonal price factor for each month (January = index 0)
const SEASON = [0.9, 0.85, 0.9, 0.95, 1.0, 1.1, 1.3, 1.35, 1.1, 0.95, 0.85, 1.25];
const MONTH_FULL = ["январь", "февраль", "март", "апрель", "май", "июнь", "июль", "август", "сентябрь", "октябрь", "ноябрь", "декабрь"];
const MONTH_NAMES = ["янв", "фев", "мар", "апр", "май", "июн", "июл", "авг", "сен", "окт", "ноя", "дек"];

// How price depends on days left before departure: [days, factor]
const DAYS_BEFORE = [
  [1, 1.7], [3, 1.5], [7, 1.3], [14, 1.15], [21, 1.05],
  [30, 0.97], [45, 0.88], [60, 0.9], [90, 0.97], [120, 1.05],
];

/* ---------- 2. STATE + HELPERS ---------- */

// One object holds everything the app needs to remember
const state = {
  passengers: 1,
  bags: 0,
  charts: { months: [], days: [] },   // data of the two charts (for clicks)
  search: null,   // last valid search: { origin, destination, date, returnDate, ... }
  flights: [],    // flights found for the last search
  currency: loadJson("currency", "RUB"),
  cart: loadJson("cart", []),
  user: loadJson("session", null),
};

// Short helpers for getting elements
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => Array.from(document.querySelectorAll(selector));

// localStorage can be blocked by the browser, so we wrap it in try/catch
function loadJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    showToast("Не удалось сохранить данные в браузере", true);
  }
}

// Rubles -> number in the chosen currency
function convert(rubles) {
  return rubles * CURRENCIES[state.currency].perRuble;
}

// 12500 -> "12 500 ₽" (or "₸" / "$", depending on the chosen currency)
function formatPrice(rubles) {
  const { symbol } = CURRENCIES[state.currency];
  const text = Math.round(convert(rubles)).toLocaleString("ru-RU");
  return state.currency === "USD" ? `${symbol}${text}` : `${text} ${symbol}`;
}

// 125 -> "2 ч 05 мин"
function formatDuration(minutes) {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${h} ч ${String(m).padStart(2, "0")} мин`;
}

// Date -> "2026-12-31" (the format of <input type="date">)
function toInputDate(date) {
  return date.toISOString().slice(0, 10);
}

// Date -> "31.12.2026"
function formatDate(isoDate) {
  const [y, m, d] = isoDate.split("-");
  return `${d}.${m}.${y}`;
}

// Minutes since midnight -> "08:05"
function formatClock(totalMinutes) {
  const m = ((totalMinutes % 1440) + 1440) % 1440;
  return `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
}

// Small message at the bottom of the screen
let toastTimer;
function showToast(message, isError = false) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.toggle("is-error", isError);
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toast.hidden = true; }, 3200);
}

// Shows or clears the red error text under a field
function setError(input, message) {
  const error = $(`#${input.id}-error`);
  error.textContent = message;
  error.hidden = !message;
  input.setAttribute("aria-invalid", String(Boolean(message)));
}

// <dialog> opens with showModal(); very old browsers do not have it, so we have a fallback
function openDialog(dialog) {
  if (typeof dialog.showModal === "function") dialog.showModal();
  else dialog.setAttribute("open", "");
}

function closeDialog(dialog) {
  if (typeof dialog.close === "function") dialog.close();
  else dialog.removeAttribute("open");
}

// Prevents "<" and ">" from breaking our HTML when we insert user text
function escapeHtml(text) {
  return String(text).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

/* ---------- 3. SEARCH FORM ---------- */

const originInput = $("#origin");
const destinationInput = $("#destination");
const departureInput = $("#departure");
const returnInput = $("#return");

// "Москва (MOW)" is shown in the list of suggestions
function cityLabel(city) {
  return `${city.name} (${city.code})`;
}

// ---- City picker (own dropdown list, works in every browser and on phones) ----
// Every city field is: <div class="combo"> <input> <button> <ul class="combo-list"> </div>
function setupCityPicker(input) {
  const box = input.closest(".combo");
  const list = box.querySelector(".combo-list");
  const toggle = box.querySelector(".combo-toggle");
  let active = -1;                                  // index of the highlighted row

  const rows = () => Array.from(list.querySelectorAll("li[data-code]"));

  function close() {
    list.hidden = true;
    input.setAttribute("aria-expanded", "false");
    active = -1;
  }

  // Show cities that contain the typed text (name or code). Empty text = all cities.
  function open(showAll = false) {
    const query = input.value.trim().toLowerCase();
    const matches = CITIES.filter((c) =>
      showAll || !query || c.name.toLowerCase().includes(query) || c.code.toLowerCase().includes(query));

    list.innerHTML = matches.length
      ? matches.map((c) => `<li role="option" data-code="${c.code}"><span>${c.name}</span><small>${c.code}</small></li>`).join("")
      : `<li class="combo-empty">Такого города нет в списке</li>`;
    list.hidden = false;
    input.setAttribute("aria-expanded", "true");
    active = -1;
  }

  function choose(code) {
    const city = CITIES.find((c) => c.code === code);
    input.value = cityLabel(city);
    setError(input, "");
    close();
  }

  function highlight(index) {
    const items = rows();
    if (items.length === 0) return;
    active = (index + items.length) % items.length;
    items.forEach((li, i) => li.classList.toggle("is-active", i === active));
    items[active].scrollIntoView({ block: "nearest" });
  }

  input.addEventListener("focus", () => open(true));
  input.addEventListener("click", () => { if (list.hidden) open(true); });
  input.addEventListener("input", () => open(false));

  // mousedown (not click) so the input does not lose focus before we read the choice
  list.addEventListener("mousedown", (event) => {
    event.preventDefault();
    const row = event.target.closest("li[data-code]");
    if (row) choose(row.dataset.code);
  });

  toggle.addEventListener("click", () => {
    if (list.hidden) { input.focus(); open(true); } else { close(); }
  });

  input.addEventListener("keydown", (event) => {
    if (event.key === "ArrowDown") { event.preventDefault(); if (list.hidden) open(true); highlight(active + 1); }
    else if (event.key === "ArrowUp") { event.preventDefault(); highlight(active - 1); }
    else if (event.key === "Enter" && !list.hidden && active >= 0) { event.preventDefault(); choose(rows()[active].dataset.code); }
    else if (event.key === "Escape" || event.key === "Tab") { close(); }
  });

  // Click anywhere else closes the list
  document.addEventListener("mousedown", (event) => { if (!box.contains(event.target)) close(); });
}

function setupCityPickers() {
  setupCityPicker(originInput);
  setupCityPicker(destinationInput);
}

// Find a city by name, by code, or by the full label. Returns undefined if not found.
function findCity(text) {
  const query = text.trim().toLowerCase();
  if (!query) return undefined;
  return CITIES.find((c) =>
    c.name.toLowerCase() === query ||
    c.code.toLowerCase() === query ||
    cityLabel(c).toLowerCase() === query
  );
}

// Three class buttons (economy / business / first) inside the search form
function fillCabinButtons() {
  $("#cabin-group").innerHTML = Object.entries(CABINS).map(([id, cabin], index) => `
    <label>
      <input type="radio" name="cabin" value="${id}" ${index === 0 ? "checked" : ""}>
      <span>${cabin.name}</span>
    </label>`).join("");
}

function getSelectedValue(name) {
  return $(`input[name="${name}"]:checked`).value;
}

// "+" and "-" buttons for passengers and bags
function setupCounters() {
  const limits = { passengers: [1, MAX_PASSENGERS], bags: [0, MAX_BAGS] };

  $$(".counter-btn").forEach((button) => {
    button.addEventListener("click", () => {
      const key = button.dataset.counter;            // "passengers" or "bags"
      const [min, max] = limits[key];
      const next = state[key] + Number(button.dataset.delta);

      if (next < min || next > max) {
        showToast(key === "passengers"
          ? `Пассажиров может быть от ${min} до ${max}`
          : `Багажа может быть от ${min} до ${max} мест на человека`, true);
        return;
      }
      state[key] = next;
      $(`#${key}-value`).textContent = next;
    });
  });
}

// Dates: no past days, return date is not earlier than departure
function setupDates() {
  const today = toInputDate(new Date());
  departureInput.min = today;
  returnInput.min = today;

  departureInput.addEventListener("change", () => {
    returnInput.min = departureInput.value || today;
    if (returnInput.value && returnInput.value < returnInput.min) returnInput.value = "";
  });

  // The return field works only for round trips
  $$('input[name="tripType"]').forEach((radio) => {
    radio.addEventListener("change", () => {
      const isRound = getSelectedValue("tripType") === "round";
      returnInput.disabled = !isRound;
      if (!isRound) { returnInput.value = ""; setError(returnInput, ""); }
    });
  });
}

// Button "swap cities"
function setupSwap() {
  $("#swap-route").addEventListener("click", () => {
    [originInput.value, destinationInput.value] = [destinationInput.value, originInput.value];
    setError(originInput, "");
    setError(destinationInput, "");
  });
}

// Checks every field and returns a search object or null
function validateSearch() {
  let ok = true;
  const origin = findCity(originInput.value);
  const destination = findCity(destinationInput.value);
  const isRound = getSelectedValue("tripType") === "round";
  const today = toInputDate(new Date());

  setError(originInput, origin ? "" : (originInput.value.trim() ? "Выберите город из списка подсказок." : "Укажите город отправления."));
  setError(destinationInput, destination ? "" : (destinationInput.value.trim() ? "Выберите город из списка подсказок." : "Укажите город назначения."));
  if (!origin || !destination) ok = false;

  if (origin && destination && origin.code === destination.code) {
    setError(destinationInput, "Города отправления и назначения не должны совпадать.");
    ok = false;
  }

  if (!departureInput.value) {
    setError(departureInput, "Выберите дату вылета.");
    ok = false;
  } else if (departureInput.value < today) {
    setError(departureInput, "Нельзя выбрать прошедшую дату.");
    ok = false;
  } else {
    setError(departureInput, "");
  }

  if (isRound) {
    if (!returnInput.value) {
      setError(returnInput, "Выберите дату возвращения.");
      ok = false;
    } else if (returnInput.value < departureInput.value) {
      setError(returnInput, "Возврат не может быть раньше вылета.");
      ok = false;
    } else {
      setError(returnInput, "");
    }
  } else {
    setError(returnInput, "");
  }

  if (!ok) {
    const firstBad = $$(".search-form input[aria-invalid='true']")[0];
    if (firstBad) firstBad.focus();
    return null;
  }

  return {
    origin,
    destination,
    date: departureInput.value,
    returnDate: isRound ? returnInput.value : null,
    passengers: state.passengers,
    bags: state.bags,
    cabin: getSelectedValue("cabin"),
  };
}

function setupSearchForm() {
  $("#search-form").addEventListener("submit", (event) => {
    event.preventDefault();               // do not reload the page
    const search = validateSearch();
    if (!search) return;

    const button = $("#search-button");
    button.disabled = true;               // protection from double click
    button.textContent = "Ищем рейсы…";

    // Small pause imitates a real server request
    setTimeout(() => {
      state.search = search;
      state.flights = generateFlights(search);
      renderResults();
      renderCharts();
      button.disabled = false;
      button.textContent = "Найти билеты →";
      $("#results-section").scrollIntoView({ behavior: "smooth" });
    }, 700);
  });

  // "Change search" returns to the form with all data kept
  $("#change-search").addEventListener("click", () => {
    $("#search-section").scrollIntoView({ behavior: "smooth" });
    originInput.focus();
  });

  $$('input[name="sort"]').forEach((radio) => radio.addEventListener("change", renderFlights));
}

/* ---------- 4. MOCK FLIGHTS ---------- */

// Distance between two cities in km (haversine formula)
function distanceKm(a, b) {
  const rad = (deg) => (deg * Math.PI) / 180;
  const dLat = rad(b.lat - a.lat);
  const dLon = rad(b.lon - a.lon);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLon / 2) ** 2;
  return 2 * 6371 * Math.asin(Math.sqrt(h));
}

// Flight time = distance / speed + 30 min for take-off and landing + 2.5 h per stop
function flightMinutes(origin, destination, stops) {
  const base = (distanceKm(origin, destination) / SPEED_KMH) * 60 + 30 + stops * 150;
  return Math.round(base / 5) * 5;
}

// Price of one economy ticket on an "average" day
function basePrice(origin, destination) {
  return Math.round((2200 + distanceKm(origin, destination) * 4.5) / 100) * 100;
}

// Price factor from the number of days before departure
function daysFactor(days) {
  for (const [limit, factor] of DAYS_BEFORE) {
    if (days <= limit) return factor;
  }
  return 1.05;
}

function daysUntil(isoDate) {
  const today = new Date(toInputDate(new Date()));
  return Math.max(0, Math.round((new Date(isoDate) - today) / 86400000));
}

// Random numbers that are always the same for the same text (so results do not "jump")
function seededRandom(text) {
  let seed = 0;
  for (const char of text) seed = (seed * 31 + char.charCodeAt(0)) >>> 0;
  return () => {
    seed = (seed + 0x6d2b79f5) >>> 0;
    let t = seed;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Price of the tickets + baggage for chosen cabin
function calcPrice(flight, cabinId, passengers, bags) {
  const cabin = CABINS[cabinId];
  const trips = state.search.returnDate ? 2 : 1;                 // round trip = two flights
  const perPerson = flight.economyPrice * cabin.multiplier;
  const paidBags = Math.max(0, bags - cabin.bags);               // bags above the included ones
  const tickets = perPerson * passengers * trips;
  const baggage = paidBags * BAG_PRICE * passengers * trips;
  return { tickets, baggage, total: tickets + baggage, perPerson, paidBags };
}

function generateFlights(search) {
  const random = seededRandom(`${search.origin.code}-${search.destination.code}-${search.date}`);
  const month = new Date(search.date).getMonth();
  const factor = SEASON[month] * daysFactor(daysUntil(search.date));
  const base = basePrice(search.origin, search.destination);
  const flights = [];

  for (let i = 0; i < 6; i++) {
    const stops = random() < 0.35 ? 1 : 0;
    const duration = flightMinutes(search.origin, search.destination, stops);
    const departureMinutes = Math.floor(random() * 18 + 5) * 60 + Math.floor(random() * 4) * 15;
    // Arrival is shown in local time of the destination city
    const arrivalMinutes = departureMinutes + duration + (search.destination.tz - search.origin.tz) * 60;

    flights.push({
      id: `${search.origin.code}${search.destination.code}${search.date}-${i}`,
      airline: AIRLINES[Math.floor(random() * AIRLINES.length)],
      number: `${["SW", "AN", "ZA", "AJ"][i % 4]} ${100 + Math.floor(random() * 900)}`,
      departureMinutes,
      arrivalMinutes,
      duration,
      stops,
      economyPrice: Math.round((base * factor * (0.85 + random() * 0.4)) / 10) * 10,
      cabin: search.cabin,   // each flight card can change its own class
    });
  }
  return flights;
}

/* ---------- 5. RENDERING FLIGHTS ---------- */

// List of services as <li> items
function servicesHtml(cabinId) {
  return CABINS[cabinId].services
    .map((s) => `<li class="${s.paid ? "is-paid" : ""}">${s.text}</li>`)
    .join("");
}

// Cards in the "classes" section (shown right away, before any search)
function renderClassCards() {
  $("#classes-grid").innerHTML = Object.entries(CABINS).map(([id, cabin]) => `
    <article class="class-card ${id === "business" ? "is-featured" : ""}">
      <h3>${cabin.name}</h3>
      <p class="class-tagline">${cabin.tagline}</p>
      <p class="class-price">${cabin.multiplier === 1 ? "Базовая цена" : `Цена ×${String(cabin.multiplier).replace(".", ",")} от эконома`}</p>
      <ul class="service-list">${servicesHtml(id)}</ul>
    </article>`).join("");
}

function renderResults() {
  const s = state.search;
  $("#results-section").hidden = false;
  $("#charts-section").hidden = false;
  $("#results-summary").textContent =
    `${s.origin.name} → ${s.destination.name}, ${formatDate(s.date)}` +
    (s.returnDate ? `, обратно ${formatDate(s.returnDate)}` : "") +
    ` · пассажиров: ${s.passengers}, багаж: ${s.bags} на человека`;
  renderFlights();
}

function sortedFlights() {
  const sortBy = getSelectedValue("sort");
  const list = [...state.flights];
  if (sortBy === "duration") list.sort((a, b) => a.duration - b.duration);
  else if (sortBy === "departure") list.sort((a, b) => a.departureMinutes - b.departureMinutes);
  else list.sort((a, b) => calcPrice(a, a.cabin, state.search.passengers, state.search.bags).total
                         - calcPrice(b, b.cabin, state.search.passengers, state.search.bags).total);
  return list;
}

function renderFlights() {
  const s = state.search;
  const list = sortedFlights();
  const container = $("#flights-list");

  if (list.length === 0) {
    container.innerHTML = `<div class="empty-state">Рейсов на эти даты не найдено. Нажмите «Изменить поиск».</div>`;
    return;
  }

  const cheapestId = [...state.flights].sort((a, b) =>
    calcPrice(a, a.cabin, s.passengers, s.bags).total - calcPrice(b, b.cabin, s.passengers, s.bags).total)[0].id;

  container.innerHTML = list.map((flight) => {
    const price = calcPrice(flight, flight.cabin, s.passengers, s.bags);
    const stopsText = flight.stops === 0 ? "Без пересадок" : "1 пересадка";
    const cabinButtons = Object.entries(CABINS).map(([id, cabin]) => `
      <label>
        <input type="radio" name="cabin-${flight.id}" value="${id}" data-flight="${flight.id}" ${flight.cabin === id ? "checked" : ""}>
        <span>${cabin.name}</span>
      </label>`).join("");

    return `
      <article class="flight-card ${flight.id === cheapestId ? "is-cheapest" : ""}">
        <div class="flight-main">
          <div class="airline">${flight.airline}<small>Рейс ${flight.number}</small>
            ${flight.id === cheapestId ? '<span class="badge-cheapest">Самый выгодный</span>' : ""}
          </div>

          <div class="timeline">
            <div>
              <div class="time">${formatClock(flight.departureMinutes)}</div>
              <div class="airport">${s.origin.name} · ${s.origin.code}</div>
            </div>
            <div class="duration">
              <strong>В пути: ${formatDuration(flight.duration)}</strong>
              <div class="duration-line"></div>
              ${stopsText}
            </div>
            <div>
              <div class="time">${formatClock(flight.arrivalMinutes)}</div>
              <div class="airport">${s.destination.name} · ${s.destination.code}</div>
            </div>
          </div>

          <div class="flight-price">
            <strong>${formatPrice(price.total)}</strong>
            <small>за ${s.passengers} пасс.${s.returnDate ? ", туда-обратно" : ""}</small>
          </div>
        </div>

        <div class="flight-extra">
          <div class="segmented" role="radiogroup" aria-label="Класс для этого рейса">${cabinButtons}</div>
          <button class="btn btn-primary" type="button" data-add="${flight.id}">В корзину</button>
        </div>

        <details class="flight-details">
          <summary>Что входит в «${CABINS[flight.cabin].name}»</summary>
          <ul class="service-list">${servicesHtml(flight.cabin)}</ul>
          <p class="airport" style="margin-top:10px">
            Билеты: ${formatPrice(price.tickets)}${price.baggage ? ` · платный багаж: ${formatPrice(price.baggage)}` : ""}.
            Время прилёта указано местное.
          </p>
        </details>
      </article>`;
  }).join("");
}

// One listener for all flight cards (event delegation)
function setupFlightsList() {
  const container = $("#flights-list");

  container.addEventListener("change", (event) => {
    const radio = event.target.closest("input[data-flight]");
    if (!radio) return;
    const flight = state.flights.find((f) => f.id === radio.dataset.flight);
    flight.cabin = radio.value;
    renderFlights();
  });

  container.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-add]");
    if (button) addToCart(button.dataset.add);
  });
}

/* ---------- 6. PRICE CHARTS (SVG, drawn by hand) ---------- */

// 12500 -> "12.5k", 480 -> "480"
function axisLabel(value) {
  return value >= 1000 ? `${Math.round(value / 100) / 10}k` : String(Math.round(value));
}

// Bar or line chart as an SVG string. items = [{ label, value }]
function chartSvg(items, type) {
  const W = 560, H = 250, padL = 52, padR = 12, padT = 24, padB = 34;
  const values = items.map((i) => i.value);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const top = max * 1.08;
  const bottom = type === "line" ? Math.max(0, min * 0.85) : 0;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;
  const step = plotW / items.length;
  const yOf = (v) => padT + plotH - ((v - bottom) / (top - bottom)) * plotH;
  const xOf = (i) => padL + step * i + step / 2;

  // Horizontal grid lines with price labels
  let grid = "";
  for (let i = 0; i <= 4; i++) {
    const v = bottom + ((top - bottom) * i) / 4;
    grid += `<line class="grid-line" x1="${padL}" x2="${W - padR}" y1="${yOf(v)}" y2="${yOf(v)}"/>
             <text x="${padL - 6}" y="${yOf(v) + 4}" text-anchor="end">${axisLabel(convert(v))}</text>`;
  }

  const classOf = (v) => (v === min ? "is-best" : v === max ? "is-worst" : "");
  let shapes = "";

  if (type === "bar") {
    items.forEach((item, i) => {
      const barW = step * 0.62;
      shapes += `<rect class="bar ${classOf(item.value)}" data-i="${i}" tabindex="0" role="button" aria-label="${item.label}: ${formatPrice(item.value)}" x="${xOf(i) - barW / 2}" y="${yOf(item.value)}" width="${barW}" height="${yOf(0) - yOf(item.value)}" rx="4">
                   <title>${item.label}: ${formatPrice(item.value)}</title></rect>`;
    });
  } else {
    const points = items.map((item, i) => `${xOf(i)},${yOf(item.value)}`).join(" ");
    shapes += `<polyline class="line" points="${points}"/>`;
    items.forEach((item, i) => {
      shapes += `<circle class="dot ${classOf(item.value)}" data-i="${i}" tabindex="0" role="button" aria-label="${item.label}: ${formatPrice(item.value)}" cx="${xOf(i)}" cy="${yOf(item.value)}" r="6">
                   <title>${item.label}: ${formatPrice(item.value)}</title></circle>`;
    });
  }

  const labels = items.map((item, i) => `<text x="${xOf(i)}" y="${H - 12}" text-anchor="middle">${item.label}</text>`).join("");

  return `<svg class="chart-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="График цен">${grid}${shapes}${labels}</svg>`;
}

// Text under the chart after a click on a bar / dot
function monthDetail(item) {
  const cheapest = Math.min(...state.charts.months.map((m) => m.value));
  const diff = item.value - cheapest;
  const compare = diff === 0 ? "Это самый дешёвый месяц." : `Дороже самого дешёвого месяца на ${formatPrice(diff)}.`;
  return `${MONTH_FULL[item.month]} ${item.year}: ${formatPrice(item.value)} за 1 пассажира. ${compare}`;
}

function daysDetail(item) {
  const buyBy = new Date(state.search.date);
  buyBy.setDate(buyBy.getDate() - item.days);
  const buyDate = toInputDate(buyBy);
  const when = buyDate < toInputDate(new Date())
    ? "Эта дата уже прошла, до вылета осталось меньше дней."
    : `Чтобы успеть по этой цене, купите билет до ${formatDate(buyDate)}.`;
  return `За ${item.days} дн. до вылета: ${formatPrice(item.value)} за 1 пассажира. ${when}`;
}

// One handler per chart: works for mouse click and for Enter / Space on the keyboard
function setupChartClicks() {
  const charts = [
    { box: "#chart-months", detail: "#detail-months", items: () => state.charts.months, text: monthDetail },
    { box: "#chart-days",   detail: "#detail-days",   items: () => state.charts.days,   text: daysDetail },
  ];

  charts.forEach(({ box, detail, items, text }) => {
    const show = (target) => {
      const shape = target.closest("[data-i]");
      if (!shape) return;
      $$(`${box} .is-selected`).forEach((el) => el.classList.remove("is-selected"));
      shape.classList.add("is-selected");
      $(detail).textContent = text(items()[Number(shape.dataset.i)]);
    };
    $(box).addEventListener("click", (event) => show(event.target));
    $(box).addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") { event.preventDefault(); show(event.target); }
    });
  });
}

function renderCharts() {
  const s = state.search;
  const cabin = CABINS[s.cabin];
  const base = basePrice(s.origin, s.destination) * cabin.multiplier;
  const startMonth = new Date().getMonth();

  // Chart 1: next 12 months
  const months = Array.from({ length: 12 }, (_, i) => {
    const m = (startMonth + i) % 12;
    const year = new Date().getFullYear() + (startMonth + i >= 12 ? 1 : 0);
    return { label: MONTH_NAMES[m], value: Math.round(base * SEASON[m]), month: m, year };
  });

  // Chart 2: days before departure (uses the season of the chosen date)
  const season = SEASON[new Date(s.date).getMonth()];
  const days = DAYS_BEFORE.map(([d, factor]) => ({ label: `${d} дн.`, value: Math.round(base * season * factor), days: d }));
  state.charts = { months, days };

  $("#chart-months").innerHTML = chartSvg(months, "bar");
  $("#chart-days").innerHTML = chartSvg(days, "line");
  $("#detail-months").textContent = "Нажмите на столбик, чтобы увидеть цену и месяц.";
  $("#detail-days").textContent = "Нажмите на точку, чтобы увидеть цену и срок покупки.";

  const bestMonth = months.reduce((a, b) => (b.value < a.value ? b : a));
  const worstMonth = months.reduce((a, b) => (b.value > a.value ? b : a));
  const bestDay = days.reduce((a, b) => (b.value < a.value ? b : a));
  $("#charts-summary").textContent =
    `${s.origin.name} → ${s.destination.name}, класс «${cabin.name}», цена за 1 пассажира. ` +
    `Дешевле всего лететь в «${bestMonth.label}» (${formatPrice(bestMonth.value)}), дороже всего — в «${worstMonth.label}» (${formatPrice(worstMonth.value)}). ` +
    `Лучше покупать за ${bestDay.label.replace(" дн.", "")} дней до вылета.`;
}

/* ---------- 7. CART ---------- */

function addToCart(flightId) {
  const flight = state.flights.find((f) => f.id === flightId);
  const s = state.search;
  const price = calcPrice(flight, flight.cabin, s.passengers, s.bags);

  const item = {
    id: `${flight.id}-${flight.cabin}`,
    route: `${s.origin.name} → ${s.destination.name}`,
    date: s.date,
    returnDate: s.returnDate,
    airline: flight.airline,
    number: flight.number,
    time: `${formatClock(flight.departureMinutes)} – ${formatClock(flight.arrivalMinutes)}`,
    duration: formatDuration(flight.duration),
    cabinName: CABINS[flight.cabin].name,
    passengers: s.passengers,
    bags: s.bags,
    total: price.total,
  };

  // The same flight and class is replaced, not duplicated
  state.cart = state.cart.filter((i) => i.id !== item.id);
  state.cart.push(item);
  saveJson("cart", state.cart);
  renderCart();
  showToast("Рейс добавлен в корзину");
}

function renderCart() {
  $("#cart-count").textContent = state.cart.length;
  const total = state.cart.reduce((sum, item) => sum + item.total, 0);
  $("#cart-total").textContent = formatPrice(total);
  $("#checkout").disabled = state.cart.length === 0;
  $("#clear-cart").disabled = state.cart.length === 0;

  if (state.cart.length === 0) {
    $("#cart-items").innerHTML = `<div class="empty-state">Корзина пуста. Найдите рейс и нажмите «В корзину».</div>`;
    return;
  }

  $("#cart-items").innerHTML = state.cart.map((item) => `
    <div class="cart-item">
      <div class="cart-item-top"><span>${escapeHtml(item.route)}</span><span>${formatPrice(item.total)}</span></div>
      <small>${formatDate(item.date)}${item.returnDate ? ` – ${formatDate(item.returnDate)}` : ""} · ${item.time} · в пути ${item.duration}</small>
      <small>${escapeHtml(item.airline)} ${escapeHtml(item.number)} · ${item.cabinName} · пассажиров: ${item.passengers} · багаж: ${item.bags}/чел.</small>
      <button class="cart-remove" type="button" data-remove="${item.id}">Удалить</button>
    </div>`).join("");
}

function setupCart() {
  $("#open-cart").addEventListener("click", () => openDialog($("#cart-dialog")));

  $("#cart-items").addEventListener("click", (event) => {
    const button = event.target.closest("button[data-remove]");
    if (!button) return;
    state.cart = state.cart.filter((i) => i.id !== button.dataset.remove);
    saveJson("cart", state.cart);
    renderCart();
  });

  $("#clear-cart").addEventListener("click", () => {
    state.cart = [];
    saveJson("cart", state.cart);
    renderCart();
  });

  // Checkout: guests can buy too, logged-in users also get the order saved to their account
  $("#checkout").addEventListener("click", () => {
    if (state.cart.length === 0) return;
    const order = {
      id: "BB-" + Date.now().toString(36).toUpperCase(),
      email: state.user ? state.user.email : "гость",
      items: state.cart,
      total: state.cart.reduce((sum, item) => sum + item.total, 0),
      createdAt: new Date().toISOString(),
      status: "mock: оплата не проводилась",
    };
    saveJson("orders", [...loadJson("orders", []), order]);
    state.cart = [];
    saveJson("cart", state.cart);
    renderCart();
    closeDialog($("#cart-dialog"));
    showToast(`Заказ ${order.id} оформлен (демо, без оплаты)`);
  });
}

/* ---------- 8. REGISTRATION / LOGIN ---------- */

// We never store the plain password. We store a hash.
// Normal way: SHA-256 (needs https). If the browser has no crypto, a simple backup hash is used.
async function hashPassword(password, email) {
  const text = email.toLowerCase() + ":" + password;

  if (window.crypto && window.crypto.subtle) {
    const buffer = await window.crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
    return Array.from(new Uint8Array(buffer)).map((b) => b.toString(16).padStart(2, "0")).join("");
  }

  return hashPasswordBackup(password, email);
}

// Check a password against the stored hash (works for both hash types)
async function passwordMatches(password, email, storedHash) {
  const hash = storedHash.startsWith("f1:")
    ? await hashPasswordBackup(password, email)
    : await hashPassword(password, email);
  return hash === storedHash;
}

// Same backup hash as above, but used when the account was created without crypto
function hashPasswordBackup(password, email) {
  let hash = 2166136261;
  for (const char of email.toLowerCase() + ":" + password) {
    hash ^= char.charCodeAt(0);
    hash = Math.imul(hash, 16777619) >>> 0;
  }
  return "f1:" + hash.toString(16);
}

const NAME_RE = /^[A-Za-zА-Яа-яЁё][A-Za-zА-Яа-яЁё\s-]+$/;     // letters only, no digits, 2+ symbols
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function renderUser() {
  const loggedIn = Boolean(state.user);
  $("#open-auth").hidden = loggedIn;
  $("#logout").hidden = !loggedIn;
  $("#user-badge").hidden = !loggedIn;
  if (loggedIn) $("#user-badge").textContent = `👤 ${state.user.name}`;
}

// Switch between the "Регистрация" and "Вход" tabs
function showAuthTab(tab) {
  const isRegister = tab === "register";
  $("#register-form").hidden = !isRegister;
  $("#login-form").hidden = isRegister;
  $$(".auth-tab").forEach((button) => {
    const selected = button.dataset.tab === tab;
    button.classList.toggle("is-active", selected);
    button.setAttribute("aria-selected", String(selected));
  });
}

// Marks a field as wrong or right and remembers the result
function checkField(input, isOk, message) {
  setError(input, isOk ? "" : message);
  return isOk;
}

// Text on the top of a form, for the errors that do not belong to one field
function setFormMessage(id, message) {
  const box = $(id);
  box.textContent = message;
  box.hidden = !message;
}

function finishLogin(user, dialog, greeting) {
  state.user = { name: user.name, email: user.email };
  saveJson("session", state.user);
  closeDialog(dialog);
  renderUser();
  showToast(`${greeting}, ${user.name}!`);
}

function setupAuth() {
  const dialog = $("#auth-dialog");
  const registerForm = $("#register-form");
  const loginForm = $("#login-form");

  $("#open-auth").addEventListener("click", () => { showAuthTab("register"); openDialog(dialog); });
  $$(".auth-tab").forEach((button) => button.addEventListener("click", () => showAuthTab(button.dataset.tab)));

  // Buttons "Показать / Скрыть" near the password fields
  $$(".password-toggle").forEach((button) => button.addEventListener("click", () => {
    const input = document.getElementById(button.dataset.for);
    const show = input.type === "password";
    input.type = show ? "text" : "password";
    button.textContent = show ? "Скрыть" : "Показать";
  }));

  // --- Registration ---
  registerForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    setFormMessage("#register-message", "");

    const name = $("#reg-name");
    const email = $("#reg-email");
    const password = $("#reg-password");
    const password2 = $("#reg-password2");
    const cleanEmail = email.value.trim().toLowerCase();
    const users = loadJson("users", []);

    const results = [
      checkField(name, NAME_RE.test(name.value.trim()), "Имя: только буквы, минимум 2 символа, без цифр."),
      checkField(email, EMAIL_RE.test(cleanEmail), "Введите почту в формате name@example.com."),
      checkField(password, /^(?=.*[A-Za-zА-Яа-яЁё])(?=.*\d).{8,}$/.test(password.value), "Пароль: минимум 8 символов, буква и цифра."),
      checkField(password2, password.value === password2.value, "Пароли не совпадают."),
    ];
    if (EMAIL_RE.test(cleanEmail) && users.some((u) => u.email === cleanEmail)) {
      setError(email, "Эта почта уже зарегистрирована. Откройте вкладку «Вход».");
      results.push(false);
    }
    if (results.includes(false)) return;

    try {
      const user = { name: name.value.trim(), email: cleanEmail, hash: await hashPassword(password.value, cleanEmail) };
      users.push(user);
      saveJson("users", users);
      registerForm.reset();
      finishLogin(user, dialog, "Добро пожаловать");
    } catch (error) {
      console.error(error);
      setFormMessage("#register-message", "Не удалось создать аккаунт. Проверьте, что браузер разрешает сохранение данных сайта.");
    }
  });

  // --- Login ---
  loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    setFormMessage("#login-message", "");

    const email = $("#login-email");
    const password = $("#login-password");
    const cleanEmail = email.value.trim().toLowerCase();

    const results = [
      checkField(email, EMAIL_RE.test(cleanEmail), "Введите почту в формате name@example.com."),
      checkField(password, Boolean(password.value), "Введите пароль."),
    ];
    if (results.includes(false)) return;

    try {
      const user = loadJson("users", []).find((u) => u.email === cleanEmail);
      if (!user || !(await passwordMatches(password.value, cleanEmail, user.hash))) {
        setError(password, "Неверная почта или пароль.");
        return;
      }
      loginForm.reset();
      finishLogin(user, dialog, "С возвращением");
    } catch (error) {
      console.error(error);
      setFormMessage("#login-message", "Не удалось войти. Попробуйте ещё раз.");
    }
  });

  $("#logout").addEventListener("click", () => {
    state.user = null;
    saveJson("session", null);
    renderUser();
    showToast("Вы вышли из аккаунта");
  });
}

/* ---------- 9. CURRENCY + START ---------- */

// Changing the currency redraws every place where a price is shown
function setupCurrency() {
  const select = $("#currency");
  select.value = state.currency in CURRENCIES ? state.currency : "RUB";
  state.currency = select.value;

  select.addEventListener("change", () => {
    state.currency = select.value;
    saveJson("currency", state.currency);
    if (state.search) { renderFlights(); renderCharts(); }
    renderCart();
    showToast(`Валюта: ${select.options[select.selectedIndex].text}`);
  });
}


// Every "✕" button closes its own window
function setupDialogs() {
  $$("[data-close]").forEach((button) =>
    button.addEventListener("click", () => closeDialog(document.getElementById(button.dataset.close))));

  // Click on the dark background also closes the window
  $$("dialog").forEach((dialog) =>
    dialog.addEventListener("click", (event) => { if (event.target === dialog) closeDialog(dialog); }));
}

// Link "Графики цен" works only after the first search
function setupNavCharts() {
  $("#nav-charts").addEventListener("click", (event) => {
    if ($("#charts-section").hidden) {
      event.preventDefault();
      showToast("Сначала найдите билеты — графики построятся для вашего маршрута", true);
    }
  });
}

// Each step runs separately: if one of them breaks, the others still work
// (the error is printed in the browser console, key F12).
[
  fillCabinButtons, renderClassCards, setupCityPickers, setupCounters, setupDates, setupSwap,
  setupSearchForm, setupFlightsList, setupChartClicks, setupCart, setupAuth, setupCurrency,
  setupDialogs, setupNavCharts, renderCart, renderUser,
].forEach((step) => {
  try { step(); } catch (error) { console.error(`Ошибка в ${step.name}:`, error); }
});
