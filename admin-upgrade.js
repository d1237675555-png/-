// ===== ADMIN UPGRADE: СЫН = АДМИН =====

function ensureAdminRoles() {
  users = JSON.parse(localStorage.getItem("recipeUsers")) || [];
  recipes = JSON.parse(localStorage.getItem("recipeItems")) || [];
  currentUserId = localStorage.getItem("currentRecipeUser") || "papa";

  users = users.map(user => {
    const name = String(user.name).toLowerCase().trim();

    if (name === "сын" || user.id === "son") {
      return {
        ...user,
        id: user.id || "son",
        role: "admin"
      };
    }

    return {
      ...user,
      role: user.role || "user"
    };
  });

  let son = users.find(user => String(user.name).toLowerCase().trim() === "сын");

  if (!son) {
    son = {
      id: "son",
      name: "сын",
      role: "admin"
    };

    users.push(son);
  }

  localStorage.setItem("recipeUsers", JSON.stringify(users));
}

function isAdmin() {
  const current = users.find(user => user.id === currentUserId);
  return current && current.role === "admin";
}

function getUserNameById(id) {
  const user = users.find(u => u.id === id);
  return user ? user.name : "неизвестно";
}

function openAdminUser() {
  const son = users.find(user => user.role === "admin");
  if (!son) return;

  currentUserId = son.id;
  saveAll();
  renderUsers();
  renderRecipes();
}

// ===== ПЕРЕРИСОВКА ПОЛЬЗОВАТЕЛЕЙ С РОЛЯМИ =====
renderUsers = function () {
  const list = document.getElementById("usersList");
  const current = getCurrentUser();

  if (document.getElementById("currentUserTitle")) {
    document.getElementById("currentUserTitle").innerText = current ? current.name : "Выбери пользователя";
  }

  list.innerHTML = users.map(user => {
    const role = user.role === "admin" ? "Админ" : "Пользователь";
    const roleClass = user.role === "admin" ? "role-admin" : "role-user";

    return `
      <div class="user-item ${user.id === currentUserId ? "active" : ""}" onclick="selectUser('${user.id}')">
        <div>
          <span class="user-name">${escapeHtml(user.name)}</span>
          <span class="role-badge ${roleClass}">${role}</span>
        </div>
        <button class="user-delete" onclick="event.stopPropagation(); deleteUser('${user.id}')">×</button>
      </div>
    `;
  }).join("");

  renderAdminPanel();
};

// ===== АДМИН-ПАНЕЛЬ =====
function renderAdminPanel() {
  let oldPanel = document.getElementById("adminPanel");
  if (oldPanel) oldPanel.remove();

  const usersBox = document.querySelector(".panel");
  if (!usersBox) return;

  const current = getCurrentUser();
  const panel = document.createElement("div");
  panel.id = "adminPanel";
  panel.className = "admin-panel";

  const totalRecipes = recipes.length;
  const totalUsers = users.length;

  if (current && current.role === "admin") {
    panel.innerHTML = `
      <h2>🛡 Админ-панель</h2>
      <div class="admin-stat">
        <span>Пользователей</span>
        <b>${totalUsers}</b>
      </div>
      <div class="admin-stat">
        <span>Всего рецептов</span>
        <b>${totalRecipes}</b>
      </div>
      <p class="admin-note">
        Сейчас открыт режим администратора. Сын видит рецепты всех пользователей.
      </p>
    `;
  } else {
    panel.innerHTML = `
      <h2>🛡 Админ</h2>
      <p class="admin-note">
        Администратор: <b>сын</b>
      </p>
      <button class="side-btn admin-open-btn" onclick="openAdminUser()">Войти как сын-админ</button>
    `;
  }

  usersBox.after(panel);
}

// ===== УДАЛЕНИЕ ПОЛЬЗОВАТЕЛЕЙ =====
deleteUser = function (id) {
  const current = getCurrentUser();
  const user = users.find(u => u.id === id);

  if (!user) return;

  if (user.role === "admin") {
    alert("Админа удалить нельзя 🙂");
    return;
  }

  if (!current || current.role !== "admin") {
    alert("Удалять пользователей может только сын-админ");
    return;
  }

  if (!confirm("Удалить пользователя " + user.name + " и все его рецепты?")) {
    return;
  }

  users = users.filter(u => u.id !== id);
  recipes = recipes.filter(r => r.userId !== id);

  if (currentUserId === id) {
    currentUserId = current.id;
  }

  saveAll();
  renderUsers();
  renderRecipes();
};

// ===== РЕЦЕПТЫ: АДМИН ВИДИТ ВСЁ =====
renderRecipes = function () {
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

  let visibleRecipes = current.role === "admin"
    ? recipes
    : recipes.filter(recipe => recipe.userId === currentUserId);

  updateCategoryFilter(visibleRecipes);

  let filtered = visibleRecipes.filter(recipe => {
    const matchesSearch =
      String(recipe.title).toLowerCase().includes(search) ||
      String(recipe.ingredients).toLowerCase().includes(search) ||
      String(recipe.steps).toLowerCase().includes(search) ||
      String(recipe.category).toLowerCase().includes(search) ||
      getUserNameById(recipe.userId).toLowerCase().includes(search);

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

  container.innerHTML = filtered.map(recipe => {
    const owner = getUserNameById(recipe.userId);
    const ownerBadge = current.role === "admin"
      ? `<span class="owner-badge">👤 ${escapeHtml(owner)}</span>`
      : "";

    return `
      <article class="recipe-card premium-card">
        <div class="recipe-topline">
          <span class="category">${escapeHtml(recipe.category)}</span>
          ${ownerBadge}
        </div>

        <h3>${escapeHtml(recipe.title)}</h3>
        <p class="date">Добавлено: ${escapeHtml(recipe.createdAt)}</p>

        <h4>🧺 Ингредиенты</h4>
        <pre>${escapeHtml(recipe.ingredients)}</pre>

        <h4>👨‍🍳 Приготовление</h4>
        <pre>${escapeHtml(recipe.steps)}</pre>

        <button class="delete-btn" onclick="deleteRecipe('${recipe.id}')">Удалить</button>
      </article>
    `;
  }).join("");
};

// ===== ДОБАВЛЕНИЕ РЕЦЕПТА =====
// Если открыт сын-админ, рецепт добавляется сыну.
// Если открыт папа или мама, рецепт добавляется выбранному пользователю.

ensureAdminRoles();
renderUsers();
renderRecipes();


// ===== РЕЖИМ АДМИНА: МОИ / ВСЕ РЕЦЕПТЫ =====
let adminViewAll = localStorage.getItem("adminViewAll") === "yes";

function toggleAdminView() {
  adminViewAll = !adminViewAll;
  localStorage.setItem("adminViewAll", adminViewAll ? "yes" : "no");
  renderUsers();
  renderRecipes();
}

function renderAdminToggleButton() {
  const current = getCurrentUser();

  if (!current || current.role !== "admin") {
    return "";
  }

  return `
    <button class="admin-toggle-btn" onclick="toggleAdminView()">
      ${adminViewAll ? "👤 Показать только мои рецепты" : "🌍 Показать все рецепты"}
    </button>
  `;
}

// Перерисовываем рецепты: админ по умолчанию видит свои, по кнопке — все
renderRecipes = function () {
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

  let visibleRecipes;

  if (current.role === "admin" && adminViewAll) {
    visibleRecipes = recipes;
  } else {
    visibleRecipes = recipes.filter(recipe => recipe.userId === currentUserId);
  }

  updateCategoryFilter(visibleRecipes);

  let filtered = visibleRecipes.filter(recipe => {
    const ownerName = getUserNameById(recipe.userId).toLowerCase();

    const matchesSearch =
      String(recipe.title).toLowerCase().includes(search) ||
      String(recipe.ingredients).toLowerCase().includes(search) ||
      String(recipe.steps).toLowerCase().includes(search) ||
      String(recipe.category).toLowerCase().includes(search) ||
      ownerName.includes(search);

    const matchesCategory = !categoryFilter || recipe.category === categoryFilter;

    return matchesSearch && matchesCategory;
  });

  const countEl = document.getElementById("recipeCount");

  if (countEl) {
    countEl.innerText = filtered.length + " " + getRecipeWord(filtered.length);
  }

  const adminButton = renderAdminToggleButton();

  if (filtered.length === 0) {
    container.innerHTML = `
      ${adminButton}
      <div class="empty">
        <h3>🍽 Рецептов пока нет</h3>
        <p>Добавь первый рецепт для пользователя ${escapeHtml(current.name)}.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = `
    ${adminButton}
    ${filtered.map(recipe => {
      const owner = getUserNameById(recipe.userId);

      const ownerBadge = current.role === "admin" && adminViewAll
        ? `<span class="owner-badge">👤 ${escapeHtml(owner)}</span>`
        : "";

      return `
        <article class="recipe-card premium-card">
          <div class="recipe-topline">
            <span class="category">${escapeHtml(recipe.category)}</span>
            ${ownerBadge}
          </div>

          <h3>${escapeHtml(recipe.title)}</h3>
          <p class="date">Добавлено: ${escapeHtml(recipe.createdAt)}</p>

          <h4>🧺 Ингредиенты</h4>
          <pre>${escapeHtml(recipe.ingredients)}</pre>

          <h4>👨‍🍳 Приготовление</h4>
          <pre>${escapeHtml(recipe.steps)}</pre>

          <button class="delete-btn" onclick="deleteRecipe('${recipe.id}')">Удалить</button>
        </article>
      `;
    }).join("")}
  `;
};

renderRecipes();
