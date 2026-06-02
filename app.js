const FAMILY_SEED_VERSION = "family_recipes_v3";

const baseRecipes = [
  {
    title: "Голень индейки в специях",
    category: "птица",
    createdAt: "12.02.2026",
    ingredients: `Голени индейки
Соль розовая
Чёрный перец
Сушёный чеснок
Свежий чеснок для шпигования
Копчёная паприка
Фольга`,
    steps: `Смешать специи и натереть голени со всех сторон.

Сделать надрезы и нашпиговать кусочками чеснока.

Противень застелить фольгой внахлёст, выложить голени и плотно закрыть сверху.

Запекать при 200 °C — 1 час.

Потом убавить до 150 °C и томить ещё 4 часа.

Для корочки снять фольгу, смазать голени соком и запекать при 200 °C ещё 15–20 минут.

Подавать с салатом, овощами, грибами, картофельным пюре, в сэндвичах, лепёшках или боулах.`
  },
  {
    title: "Блинчики с припёком",
    category: "блины",
    createdAt: "16.02.2026",
    ingredients: `Тесто:
Яйца — 2 шт.
Молоко — 500 мл
Мука — 12 ст. л.
Сахар — 2 ст. л.
Соль — 1 ч. л.
Масло — 3 ст. л.
Кипяток — 150 мл

Начинка:
Ветчина или колбаса — 150 г
Сыр — 100 г
Зелень — пучок`,
    steps: `Яйца перемешать с солью и сахаром.

Влить молоко.

В три этапа добавить муку, каждый раз хорошо перемешивая.

Влить кипяток — тесто станет эластичнее.

Добавить масло.

Вмешать нарезанную ветчину, тёртый сыр и зелень.

Жарить на разогретой сковороде с двух сторон до румяности.`
  },
  {
    title: "Финский блин с креветками",
    category: "блины",
    createdAt: "17.02.2026",
    ingredients: `Тесто:
Яйца — 2 шт.
Молоко — 400 мл
Сахар — 1 ст. л.
Мука — 130 г
Масло — 2 ст. л.
Соль — щепотка

Начинка:
Креветки — 20 шт.
Оливки — 8 шт.
Укроп — по вкусу
Творожный сыр — 150 г
Оливковое масло — 1 ст. л.`,
    steps: `Смешать блинное тесто: яйца, молоко, сахар, соль, муку и масло.

Вылить на противень, застеленный пергаментом.

Выпекать при 210 °C — 15–20 минут, пока блин не вздуется и не станет румяным.

Достать, немного остудить и разрезать на части.

Смазать начинкой.

Свернуть рулетом или конвертом.`
  },
  {
    title: "Финский блин с вишней",
    category: "десерт",
    createdAt: "18.02.2026",
    ingredients: `Готовый финский блин

Начинка:
Замороженная вишня — 300 г
Сахар — 4 ст. л.
Крахмал — 1 ст. л.
Творожный сыр — 100 г
Сахарная пудра — 1 ч. л.`,
    steps: `К вишне добавить сахар и поставить на небольшой огонь.

Когда сахар растворится, добавить крахмал.

Довести до загустения, снять с огня и полностью остудить.

Отдельно смешать творожный сыр с сахарной пудрой.

На готовый финский блин нанести слой творожного сыра.

Сверху распределить вишнёвую начинку.

Свернуть в рулет.`
  },
  {
    title: "Куриная пастрома пикантная",
    category: "птица",
    createdAt: "16.03.2026",
    ingredients: `Куриное филе — 4 шт.
Соевый соус — 30 мл
Соль — примерно 1/3 ч. л.
Сладкая паприка — 1/2 ч. л.
Оливковое масло — 4–5 ст. л.
Чеснок — 2 зубчика
Сладкий чили — 3 ст. л. по желанию`,
    steps: `Замариновать куриное филе со всеми ингредиентами, лучше с вечера.

Убрать в холодильник на ночь.

На следующий день взять по два филе и плотно обвязать кулинарной нитью вдоль и поперёк.

Выложить на пергамент на противень или в форму.

Запекать при 220 °C — 30 минут.

Выключить духовку и не доставать пастрому. Дать полностью остыть внутри 3–4 часа.

Использовать только в холодном виде.`
  },
  {
    title: "Бублики на греческом йогурте",
    category: "выпечка",
    createdAt: "16.03.2026",
    ingredients: `Густой греческий йогурт — 2 баночки, примерно 460–500 г
Мука — 360–400 г
Соль — 1 ч. л.
Разрыхлитель — 1 ч. л.
Растительное масло — 2 ст. л.
Желток — 1 шт. для смазывания`,
    steps: `Смешать греческий йогурт, соль, разрыхлитель и растительное масло.

Постепенно добавить муку и замесить тесто.

Тесто должно быть мягким, но не липким.

Хорошо вымесить и оставить отдохнуть на 20 минут.

Разделить тесто на 8 частей.

Каждый кусочек раскатать в длинный овальный пласт, свернуть в жгут и сформировать бублик.

Выложить на противень с пергаментом.

Смазать желтком.

Выпекать при 180 °C — 25–30 минут до румяной корочки.

Можно посыпать кунжутом, маком или сыром.`
  },
  {
    title: "Котлеты с запечённым перцем и брынзой",
    category: "котлеты",
    createdAt: "22.03.2026",
    ingredients: `Фарш курица/свинина 2:1 — 750 г
Болгарский перец — запечь заранее
Панировочные сухари — 4 ст. л. в фарш + для обвалки
Чеснок — 2 зубчика
Лук — 1 крупный
Брынза — 100 г
Соль и перец — по вкусу`,
    steps: `Болгарский перец очистить от семян, сбрызнуть маслом и запечь при 200 °C — 30 минут.

Достать и накрыть плёнкой, чтобы легче снять кожу.

Нарезать перец мелко.

Лук обжарить до мягкости.

В фарш добавить перец, лук, сухари, чеснок, соль, перец и брынзу кубиками.

Хорошо перемешать.

Сформировать котлеты и обвалять в сухарях.

Можно сразу жарить на сковороде или заморозить и приготовить позже.`
  },
  {
    title: "Помидоры с базиликом",
    category: "закуска",
    createdAt: "25.03.2026",
    ingredients: `Базилик — примерно 50 г
Чеснок — 3–4 зубчика
Оливковое масло — 3 ст. л.
Соль — 0,5 ч. л.
Сахар — 0,5 ч. л.
Сок половины лайма или лимона
Помидоры — сколько хочется`,
    steps: `В блендере измельчить базилик, чеснок, масло, соль, сахар и сок лайма.

Помидоры нарезать кружочками.

Полить зелёным соусом.

Можно есть сразу, но если дать постоять пару часов, вкус станет насыщеннее.`
  },
  {
    title: "Маринованный лук",
    category: "заготовки",
    createdAt: "26.03.2026",
    ingredients: `Лук — 4 крупные луковицы
Уксус столовый или яблочный — 60 мл
Сахар — 4 ст. л.
Соль — 1/3 ч. л.
Хлопья чили — щепотка по желанию
Зелень — по желанию
Кипяток — чтобы полностью покрыть`,
    steps: `Лук нарезать очень тонко.

Сложить в банку.

Добавить уксус, сахар, соль и чили по желанию.

Залить кипятком до верха и перемешать.

Оставить минимум на 30 минут.

Если хранить дольше — лучше оставить лук в маринаде.`
  },
  {
    title: "Хрустящие корн-доги",
    category: "перекус",
    createdAt: "28.03.2026",
    ingredients: `Сосиски — 10 шт.
Мука — 240 г
Яйцо — 1 шт.
Молоко — 150 мл
Разрыхлитель — 1 ч. л.
Сахар — 1 ч. л.
Соль — щепотка
Панировочные сухари — 70 г
Растительное масло — для сбрызгивания
Соусы — по вкусу`,
    steps: `Замесить тесто: к муке добавить яйцо, соль, сахар, разрыхлитель и молоко.

Хорошо перемешать. Тесто должно быть гладким и густым.

Сосиски насадить на шпажки.

Перелить тесто в высокий стакан.

Окунуть сосиску в тесто, затем обвалять в сухарях.

Готовить в аэрогриле при 170 °C — 15 минут или в духовке при 180 °C — 20 минут.

Через 5–7 минут сбрызнуть растительным маслом и готовить до румяной корочки.`
  },
  {
    title: "Кулич Синнабон",
    category: "пасха",
    createdAt: "02.04.2026",
    ingredients: `Тесто:
Молоко — 200 мл
Сахар — 150 г
Яйца — 3 шт.
Мука — 600 г
Сливочное масло — 130 г
Дрожжи — 8 г

Начинка:
Сливочное масло — 100 г
Корица — 4 ст. л.
Сахар — 100 г`,
    steps: `Сделать опару: в тёплое молоко добавить 2 ст. л. сахара, 4 ст. л. муки и дрожжи из общей массы.

Накрыть и оставить на 20 минут до пенной шапочки.

Добавить остальные ингредиенты комнатной температуры и замесить слегка липкое тесто.

Оставить тесто в тёплом месте на 1 час.

Разделить тесто на 4 части.

Каждую раскатать толщиной примерно 6 мм.

Смазать начинкой из масла, сахара и корицы.

Нарезать на полоски и свернуть одну за другой в большой ролл по размеру формы.

Переложить в формы, заполняя не больше половины.

Дать подняться ещё 30–40 минут.

Выпекать при 160 °C — 30–40 минут.

Остывшие куличи покрыть глазурью или кремом. Хороший вариант: творожный сыр + 2 ст. л. карамели.`
  },
  {
    title: "Начинка для буррито в заморозку",
    category: "заготовки",
    createdAt: "06.04.2026",
    ingredients: `Лук
Перец
Фасоль — 1 банка
Кукуруза — 1 банка
Томаты в собственном соку — 1/2 банки
Чеснок — по вкусу
Соль и сахар — по щепотке
Специи — по настроению`,
    steps: `Обжарить лук и перец до мягкости.

Добавить томаты, фасоль, кукурузу и специи.

Выдавить чеснок и перемешать.

Немного потушить.

Остудить.

Разложить по контейнерам и заморозить.

Использовать в лаваш, к рису или как готовую начинку.`
  },
  {
    title: "Чана масала в заморозку",
    category: "заготовки",
    createdAt: "06.04.2026",
    ingredients: `Лук
Перец
Томаты в собственном соку — 1/2 банки
Нут отварной или консервированный
Кокосовое молоко — примерно 125 мл
Карри и специи — по вкусу
Соль и сахар — по щепотке
Кукурузный крахмал — немного`,
    steps: `Обжарить лук и перец.

Добавить томаты, нут, специи и карри.

Влить кокосовое молоко.

Добавить немного крахмала.

Прогреть до лёгкого загустения.

Остудить и отправить в заморозку.

Подавать с рисом или лепёшкой.`
  },
  {
    title: "Лепёшка из 2,5 ингредиентов",
    category: "лепёшки",
    createdAt: "07.04.2026",
    ingredients: `Греческий йогурт — 140 г
Мука — 140 г
Соль — щепотка`,
    steps: `Смешать йогурт с мукой.

Добавить соль.

Замесить эластичное тесто.

Убрать тесто в холодильник на 10 минут.

Разделить на 3 части и раскатать в тонкие лепёшки.

Обжарить на сухой сковороде по 2–3 минуты с каждой стороны.

Пока лепёшки горячие, можно смазать маслом или добавить начинку.`
  },
  {
    title: "Идеальный кулич",
    category: "пасха",
    createdAt: "08.04.2026",
    ingredients: `Тесто:
Молоко — 200 мл
Сахар — 250 г
Яйца — 3 шт.
Мука — 600 г
Сливочное масло — 130 г
Дрожжи — 1 пачка

Начинки:
Изюм
Цукаты
Шоколад

Глазурь:
Сгущёнка — 235 мл
Сухое молоко — 100 г
Сок лимона или лайма — 25 мл`,
    steps: `Сделать опару: в тёплое молоко добавить 2 ст. л. сахара, 4 ст. л. муки и дрожжи из общей массы.

Оставить на 20 минут до пенной шапочки.

Добавить остальные ингредиенты комнатной температуры и замесить тесто.

Тесто должно быть слегка липким.

Оставить в тёплом месте на 1 час.

Разделить тесто на 4 части и вмешать начинки.

Разложить по формам примерно на половину высоты.

Накрыть и дать подняться ещё 30–40 минут.

Выпекать при 160 °C около 30 минут.

Для глазури смешать сгущёнку, сухое молоко и сок лимона.

Покрыть остывшие куличи и убрать в холодильник на 30 минут.`
  },
  {
    title: "Закуска из пасхальных яиц с моцареллой",
    category: "закуска",
    createdAt: "14.04.2026",
    ingredients: `Отварные яйца
Моцарелла
Любимый соус — по желанию`,
    steps: `Моцареллу натереть на крупной тёрке.

Выложить сыр на сухую сковороду без масла.

Яйца разрезать пополам.

Положить яйца желтком вниз прямо на сыр.

Обжарить до хрустящей золотистой корочки снизу.

Подавать с любимым соусом.`
  },
  {
    title: "Оладьи на кефире",
    category: "оладьи",
    createdAt: "29.05.2026",
    ingredients: `Кефир — 300 мл
Сода — 0,5–1 ч. л.
Сахар — 1,5 ст. л.
Соль — щепотка
Мука — 210 г
Ваниль — немного`,
    steps: `Венчиком смешать кефир и соду.

Добавить сахар, соль, ваниль и смешать.

В три этапа добавить муку.

Жарить сразу на среднем огне в сковороде с маслом без запаха.

Когда с одной стороны оладьи зарумянятся, переворачиваем и жарим под крышкой.

Подавать с ягодным или фруктовым вареньем, мёдом, сгущёнкой или сметаной.`
  },
  {
    title: "Блины на завтрак",
    category: "блины",
    createdAt: "29.05.2026",
    ingredients: `Яйца крупные — 4 шт. / 240 г
Сахар — 1 ст. л. / 30 г
Соль — щепотка / 2 г
Мука — 2 стакана / 300 г
Молоко — 1 л
Растительное масло — 2 ст. л.`,
    steps: `Яйца смешать с сахаром и солью.

Постепенно добавить муку.

Влить молоко и растительное масло.

Через 5 минут начать жарить блинчики.

Готовый блинчик положить на тарелку и сверху накрыть второй тарелкой — так блины получатся более нежными, без сухих краёв.

Жарим стопку блинов.

В зависимости от диаметра сковороды получается 20–27 тонких блинов.

Можно подавать с мясом, клубничным соусом, вареньем, мёдом, сгущёнкой или сметаной.`
  }
];

function seedFamilyRecipes() {
  if (localStorage.getItem(FAMILY_SEED_VERSION) === "yes") {
    return;
  }

  const users = [
    { id: "papa", name: "папа" },
    { id: "mama", name: "мама" },
    { id: "son", name: "сын" }
  ];

  const recipes = [];

  users.forEach(user => {
    baseRecipes.forEach((recipe, index) => {
      recipes.push({
        id: user.id + "_" + index + "_" + Date.now(),
        userId: user.id,
        title: recipe.title,
        category: recipe.category,
        createdAt: recipe.createdAt,
        ingredients: recipe.ingredients,
        steps: recipe.steps
      });
    });
  });

  localStorage.setItem("recipeUsers", JSON.stringify(users));
  localStorage.setItem("recipeItems", JSON.stringify(recipes));
  localStorage.setItem("currentRecipeUser", "papa");
  localStorage.setItem(FAMILY_SEED_VERSION, "yes");
}

seedFamilyRecipes();

let users = JSON.parse(localStorage.getItem("recipeUsers")) || [];
let recipes = JSON.parse(localStorage.getItem("recipeItems")) || [];
let currentUserId = localStorage.getItem("currentRecipeUser") || "papa";

function saveAll() {
  localStorage.setItem("recipeUsers", JSON.stringify(users));
  localStorage.setItem("recipeItems", JSON.stringify(recipes));
  localStorage.setItem("currentRecipeUser", currentUserId || "papa");
}

function getCurrentUser() {
  return users.find(user => user.id === currentUserId);
}

function addUser() {
  const input = document.getElementById("newUserName");
  const name = input.value.trim();

  if (!name) {
    alert("Введите имя пользователя");
    return;
  }

  const exists = users.some(user => user.name.toLowerCase() === name.toLowerCase());

  if (exists) {
    alert("Такой пользователь уже есть");
    return;
  }

  const user = {
    id: "user_" + Date.now(),
    name
  };

  users.push(user);
  currentUserId = user.id;
  input.value = "";

  saveAll();
  renderUsers();
  renderRecipes();
}

function selectUser(id) {
  currentUserId = id;
  saveAll();
  renderUsers();
  renderRecipes();
}

function deleteUser(id) {
  if (["papa", "mama", "son"].includes(id)) {
    alert("Папу, маму и сына лучше не удалять 🙂");
    return;
  }

  const user = users.find(u => u.id === id);

  if (!confirm("Удалить пользователя " + user.name + " и все его рецепты?")) {
    return;
  }

  users = users.filter(u => u.id !== id);
  recipes = recipes.filter(r => r.userId !== id);

  if (currentUserId === id) {
    currentUserId = users[0] ? users[0].id : "papa";
  }

  saveAll();
  renderUsers();
  renderRecipes();
}

function renderUsers() {
  const list = document.getElementById("usersList");
  const current = getCurrentUser();

  if (document.getElementById("currentUserTitle")) {
    document.getElementById("currentUserTitle").innerText = current ? current.name : "Выбери пользователя";
  }

  list.innerHTML = users.map(user => `
    <div class="user-item ${user.id === currentUserId ? "active" : ""}" onclick="selectUser('${user.id}')">
      <span>${escapeHtml(user.name)}</span>
      <button class="user-delete" onclick="event.stopPropagation(); deleteUser('${user.id}')">×</button>
    </div>
  `).join("");
}

function addRecipe() {
  const current = getCurrentUser();

  if (!current) {
    alert("Сначала выбери пользователя");
    return;
  }

  const title = document.getElementById("title").value.trim();
  const ingredients = document.getElementById("ingredients").value.trim();
  const steps = document.getElementById("steps").value.trim();
  const category = document.getElementById("category").value.trim();

  if (!title || !ingredients || !steps) {
    alert("Заполни название, ингредиенты и приготовление");
    return;
  }

  recipes.unshift({
    id: "recipe_" + Date.now(),
    userId: currentUserId,
    title,
    ingredients,
    steps,
    category: category || "Без категории",
    createdAt: new Date().toLocaleDateString("ru-RU")
  });

  document.getElementById("title").value = "";
  document.getElementById("ingredients").value = "";
  document.getElementById("steps").value = "";
  document.getElementById("category").value = "";

  saveAll();
  renderRecipes();
}

function deleteRecipe(id) {
  if (!confirm("Удалить рецепт?")) return;

  recipes = recipes.filter(recipe => recipe.id !== id);
  saveAll();
  renderRecipes();
}

function updateCategoryFilter(userRecipes) {
  const select = document.getElementById("categoryFilter");
  if (!select) return;

  const currentValue = select.value;
  const categories = [...new Set(userRecipes.map(r => r.category))];

  select.innerHTML = '<option value="">Все категории</option>' + categories.map(category => {
    return `<option value="${escapeHtml(category)}">${escapeHtml(category)}</option>`;
  }).join("");

  select.value = currentValue;
}

function renderRecipes() {
  const container = document.getElementById("recipes");
  const searchInput = document.getElementById("search");
  const categorySelect = document.getElementById("categoryFilter");

  const search = searchInput ? searchInput.value.toLowerCase() : "";
  const categoryFilter = categorySelect ? categorySelect.value : "";

  const current = getCurrentUser();

  if (!current) {
    container.innerHTML = `<div class="empty"><h3>Нет пользователя</h3></div>`;
    return;
  }

  let userRecipes = recipes.filter(recipe => recipe.userId === currentUserId);
  updateCategoryFilter(userRecipes);

  let filtered = userRecipes.filter(recipe => {
    const matchesSearch =
      recipe.title.toLowerCase().includes(search) ||
      recipe.ingredients.toLowerCase().includes(search) ||
      recipe.steps.toLowerCase().includes(search) ||
      recipe.category.toLowerCase().includes(search);

    const matchesCategory = !categoryFilter || recipe.category === categoryFilter;

    return matchesSearch && matchesCategory;
  });

  const countEl = document.getElementById("recipeCount");
  if (countEl) {
    countEl.innerText = filtered.length + " " + getRecipeWord(filtered.length);
  }

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="empty">
        <h3>🍽 Рецептов пока нет</h3>
        <p>Добавь первый рецепт для пользователя ${escapeHtml(current.name)}.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = filtered.map(recipe => `
    <article class="recipe-card">
      <h3>${escapeHtml(recipe.title)}</h3>
      <span class="category">${escapeHtml(recipe.category)}</span>
      <p class="date">Добавлено: ${escapeHtml(recipe.createdAt)}</p>

      <h4>🧺 Ингредиенты</h4>
      <pre>${escapeHtml(recipe.ingredients)}</pre>

      <h4>👨‍🍳 Приготовление</h4>
      <pre>${escapeHtml(recipe.steps)}</pre>

      <button class="delete-btn" onclick="deleteRecipe('${recipe.id}')">Удалить</button>
    </article>
  `).join("");
}

function getRecipeWord(number) {
  if (number % 10 === 1 && number % 100 !== 11) return "рецепт";
  if ([2,3,4].includes(number % 10) && ![12,13,14].includes(number % 100)) return "рецепта";
  return "рецептов";
}

function escapeHtml(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function installApp() {
  alert("На iPhone: Поделиться → На экран «Домой». На Android: меню браузера → Добавить на главный экран.");
}

renderUsers();
renderRecipes();


// ===== СКАЧАТЬ ВСЮ КНИГУ РЕЦЕПТОВ В ФАЙЛ =====
function exportData() {
  const data = {
    app: "recipe-book",
    version: 1,
    exportedAt: new Date().toISOString(),
    users: JSON.parse(localStorage.getItem("recipeUsers")) || [],
    recipes: JSON.parse(localStorage.getItem("recipeItems")) || [],
    currentUserId: localStorage.getItem("currentRecipeUser") || "papa"
  };

  const json = JSON.stringify(data, null, 2);
  const blob = new Blob([json], { type: "application/json;charset=utf-8" });
  const url = URL.createObjectURL(blob);

  const date = new Date().toISOString().slice(0, 10);
  const a = document.createElement("a");
  a.href = url;
  a.download = "kniga-receptov-" + date + ".json";
  document.body.appendChild(a);
  a.click();
  a.remove();

  URL.revokeObjectURL(url);
}

// ===== ЗАГРУЗИТЬ КНИГУ РЕЦЕПТОВ ИЗ ФАЙЛА =====
function importData(event) {
  const file = event.target.files[0];

  if (!file) {
    return;
  }

  const reader = new FileReader();

  reader.onload = function () {
    try {
      const data = JSON.parse(reader.result);

      if (!data.users || !data.recipes) {
        alert("Это не файл книги рецептов");
        return;
      }

      if (!confirm("Заменить текущие рецепты данными из файла?")) {
        return;
      }

      localStorage.setItem("recipeUsers", JSON.stringify(data.users));
      localStorage.setItem("recipeItems", JSON.stringify(data.recipes));
      localStorage.setItem("currentRecipeUser", data.currentUserId || data.users[0].id);

      users = data.users;
      recipes = data.recipes;
      currentUserId = data.currentUserId || data.users[0].id;

      renderUsers();
      renderRecipes();

      alert("Рецепты загружены");
    } catch (error) {
      alert("Не получилось прочитать файл");
      console.error(error);
    }
  };

  reader.readAsText(file);
}

// ===== СБРОСИТЬ И СНОВА СОЗДАТЬ БАЗОВЫЕ РЕЦЕПТЫ =====
function resetSeed() {
  if (!confirm("Вернуть базовые рецепты для папы, мамы и сына? Текущие данные будут заменены.")) {
    return;
  }

  localStorage.removeItem("family_recipes_v3");
  localStorage.removeItem("recipeUsers");
  localStorage.removeItem("recipeItems");
  localStorage.removeItem("currentRecipeUser");

  location.reload();
}

// ===== ПОДСКАЗКА ПО УСТАНОВКЕ =====
function installApp() {
  alert("На iPhone: Поделиться → На экран «Домой». На Android: меню браузера → Добавить на главный экран. На компьютере лучше открыть через локальный сервер.");
}


// ===== УДАЛЯЕМ ДУБЛИ РЕЦЕПТОВ У КАЖДОГО ПОЛЬЗОВАТЕЛЯ =====
function removeDuplicateRecipesOnce() {
  const key = "duplicates_removed_v1";

  if (localStorage.getItem(key) === "yes") {
    return;
  }

  let allRecipes = JSON.parse(localStorage.getItem("recipeItems")) || [];
  const unique = [];
  const seen = new Set();

  allRecipes.forEach(recipe => {
    const recipeKey = [
      recipe.userId,
      String(recipe.title).trim().toLowerCase(),
      String(recipe.category).trim().toLowerCase()
    ].join("|");

    if (!seen.has(recipeKey)) {
      seen.add(recipeKey);
      unique.push(recipe);
    }
  });

  localStorage.setItem("recipeItems", JSON.stringify(unique));
  localStorage.setItem(key, "yes");
}

removeDuplicateRecipesOnce();
