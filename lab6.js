// === ЧАСТИНА 1. КОНВЕРТЕР ВЕЛИЧИН (Варіант № 3 — Маса) ===
const units = {
  "г": 0.001,
  "кг": 1,
  "т": 1000,
  "унція": 0.028349523125,
  "фунт": 0.45359237
};

function convert(value, from, to) {
  const inBase = value * units[from];
  return inBase / units[to];
}

console.log("Тест конвертера 1:", convert(2, "кг", "г"));
console.log("Тест конвертера 2:", convert(1, "кг", "фунт"));

function parseValue(text) {
  const normalized = text.trim().replace(",", ".");
  if (normalized === "") {
    return { error: "Введіть значення." };
  }
  const number = Number(normalized);
  if (!Number.isFinite(number)) {
    return { error: "Введіть коректне число, наприклад 5,5." };
  }
  if (number < 0) {
    return { error: "Значення не може бути від'ємним." };
  }
  return { number: number };
}

console.log('parseValue("5,5"):', parseValue("5,5"));
console.log('parseValue(""):', parseValue(""));
console.log('parseValue("abc"):', parseValue("abc"));
console.log('parseValue("-3"):', parseValue("-3"));
console.log('parseValue(" 12 "):', parseValue(" 12 "));

const form = document.querySelector("#converter");
const valueInput = document.querySelector("#value");
const fromSelect = document.querySelector("#from");
const toSelect = document.querySelector("#to");
const resultBox = document.querySelector("#conv-result");

for (const name in units) {
  fromSelect.add(new Option(name, name));
  toSelect.add(new Option(name, name));
}
toSelect.selectedIndex = 1;

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const parsed = parseValue(valueInput.value);
  if (parsed.error) {
    resultBox.textContent = parsed.error;
    return;
  }
  const result = convert(parsed.number, fromSelect.value, toSelect.value);
  const pretty = result.toLocaleString("uk-UA", { maximumFractionDigits: 4 });
  resultBox.textContent = `${parsed.number} ${fromSelect.value} = ${pretty} ${toSelect.value}`;
});

// === ЧАСТИНА 2. КАТАЛОГ ТОВАРІВ (Варіант № 3 — Книги та подарункові видання) ===
const PRICE_LIMIT = 500;
const DISCOUNT = 15;
const LOW_STOCK = 5;

const products = [
  { id: 1, name: "Кобзар. Подарункове видання у шкіряній палітурці", category: "Подарункові видання", price: 1450, qty: 3, rating: 5.0 },
  { id: 2, name: "Тіні забутих предків", category: "Українська класика", price: 320, qty: 14, rating: 4.9 },
  { id: 3, name: "Маленький принц (ілюстроване видання)", category: "Дитяча література", price: 410, qty: 0, rating: 4.8 },
  { id: 4, name: "Історія України. Великий ілюстрований атлас", category: "Подарункові видання", price: 980, qty: 4, rating: 4.9 },
  { id: 5, name: "Захар Беркут", category: "Українська класика", price: 290, qty: 19, rating: 4.7 },
  { id: 6, name: "Sapiens. Людина розумна", category: "Нон-фікшн", price: 560, qty: 8, rating: 4.8 },
  { id: 7, name: "Атомні звички", category: "Нон-фікшн", price: 470, qty: 5, rating: 4.7 },
  { id: 8, name: "Антологія сучасної української поезії", category: "Сучасна література", price: 520, qty: 0, rating: 4.6 },
  { id: 9, name: "Подарунковий набір закладок та екслібрисів", category: "Книжкові аксесуари", price: 240, qty: 22, rating: 4.5 },
  { id: 10, name: "Світова архітектура: енциклопедія шедеврів", category: "Подарункові видання", price: 1190, qty: 2, rating: 4.9 }
];

function formatMoney(amount) {
  return amount.toLocaleString("uk-UA", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }) + " грн";
}

function priceWithDiscount(price) {
  return price * (100 - DISCOUNT) / 100;
}

function getStatus(qty) {
  if (qty === 0) {
    return "немає в наявності";
  } else if (qty <= LOW_STOCK) {
    return "закінчується";
  } else {
    return "є в наявності";
  }
}

function addDiscount(product) {
  return {
    id: product.id,
    name: product.name,
    category: product.category,
    price: product.price,
    qty: product.qty,
    rating: product.rating,
    discounted: priceWithDiscount(product.price)
  };
}

const catalog = products.map(addDiscount);
console.table(catalog);

const tbody = document.querySelector("#products-body");
const summary = document.querySelector("#summary");

function renderTable(list) {
  if (list.length === 0) {
    tbody.innerHTML = '<tr><td colspan="6">Нічого не знайдено</td></tr>';
    return;
  }
  let rows = "";
  for (const item of list) {
    rows += `<tr>
      <td>${item.name}</td>
      <td>${item.category}</td>
      <td>${formatMoney(item.price)}</td>
      <td>${formatMoney(item.discounted)}</td>
      <td>${item.qty}</td>
      <td>${getStatus(item.qty)}</td>
    </tr>`;
  }
  tbody.innerHTML = rows;
}

function renderSummary(list) {
  if (list.length === 0) {
    summary.textContent = "Немає товарів для розрахунку підсумків.";
    return;
  }
  const totalValue = list.reduce((sum, item) => sum + item.price * item.qty, 0);
  const avgRating = list.reduce((sum, item) => sum + item.rating, 0) / list.length;
  const maxPrice = list.reduce((max, item) => (item.price > max ? item.price : max), 0);

  summary.textContent =
    `Товарів: ${list.length}. ` +
    `Вартість залишків: ${formatMoney(totalValue)}. ` +
    `Середній рейтинг: ${avgRating.toFixed(2)}. ` +
    `Найвища ціна: ${formatMoney(maxPrice)}.`;
}

function show(list) {
  renderTable(list);
  renderSummary(list);
}

show(catalog);

const toolbar = document.querySelector(".toolbar");
toolbar.addEventListener("click", (event) => {
  const action = event.target.dataset.action;
  if (!action) return;

  let list = catalog;
  if (action === "expensive") {
    list = catalog.filter((item) => item.price > PRICE_LIMIT);
  } else if (action === "available") {
    list = catalog.filter((item) => item.qty > 0);
  } else if (action === "sort-asc") {
    list = catalog.slice().sort((a, b) => a.price - b.price);
  } else if (action === "sort-desc") {
    list = catalog.slice().sort((a, b) => b.price - a.price);
  }
  show(list);
});

const countByCategory = catalog.reduce((acc, item) => {
  acc[item.category] = (acc[item.category] || 0) + 1;
  return acc;
}, {});
console.log("Кількість товарів за категоріями:", countByCategory);