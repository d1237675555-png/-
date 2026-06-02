// ===== FEATURES UPGRADE =====
// Избранное, редактирование, печать, улучшенные карточки

let editingRecipeId = null;
let showFavoritesOnly = localStorage.getItem("showFavoritesOnly") === "yes";

function ensureRecipeMeta() {
  recipes = JSON.parse(localStorage.getItem("recipeItems")) || [];

  let changed = false;

  recipes = recipes.map(recipe => {
    if (typeof recipe.favorite === "undefined") {
      changed = true;
      return {
        ...recipe,
        favorite: false,
        updatedAt: recipe.updatedAt || ""
      };
    }

    return recipe;
  });

  if (changed) {
    localStorage.setItem("recipeItems", JSON.stringify(recipes));
  }
}

function enhanceToolbar() {
  const toolbar = document.querySelector(".toolbar");

  if (!toolbar || document.getElementById("favoriteFilterBtn")) {
    return;
  }

  const favoriteBtn = document.createElement("button");
  favoriteBtn.id = "favoriteFilterBtn";
  favoriteBtn.className = "toolbar-btn";
  favoriteBtn.onclick = toggleFavoritesFilter;

  const clearBtn = document.createElement("button");
  clearBtn.id = "clearSearchBtn";
  clearBtn.className = "toolbar-btn light";
  clearBtn.innerText = "🧹 Очистить";
  clearBtn.onclick = clearSearchAndFilters;

  toolbar.appendChild(favoriteBtn);
  toolbar.appendChild(clearBtn);

  updateFavoriteButtonText();
}

function updateFavoriteButtonText() {
  const btn = document.getElementById("favoriteFilterBtn");
  if (!btn) return;

  btn.innerText = showFavoritesOnly ? "⭐ Все рецепты" : "⭐ Избранное";
}

function toggleFavoritesFilter() {
  showFavoritesOnly = !showFavoritesOnly;
  localStorage.setItem("showFavoritesOnly", showFavoritesOnly ? "yes" : "no");
  updateFavoriteButtonText();
  renderRecipes();
}

function clearSearchAndFilters() {
  const search = document.getElementById("search");
  const category = document.getElementById("categoryFilter");

  if (search) search.value = "";
  if (category) category.value = "";

  showFavoritesOnly = false;
  localStorage.setItem("showFavoritesOnly", "no");

  updateFavoriteButtonText();
  renderRecipes();
}

function toggleFavorite(id) {
  recipes = recipes.map(recipe => {
    if (String(recipe.id) === String(id)) {
      return {
        ...recipe,
        favorite: !recipe.favorite
      };
    }

    return recipe;
  });

  saveAll();
  renderRecipes();
}

function editRecipe(id) {
  const recipe = recipes.find(recipe => String(recipe.id) === String(id));

  if (!recipe) {
    alert("Рецепт не найден");
    return;
  }

  editingRecipeId = recipe.id;

  document.getElementById("title").value = recipe.title;
  document.getElementById("category").value = recipe.category;
  document.getElementById("ingredients").value = recipe.ingredients;
  document.getElementById("steps").value = recipe.steps;

  const btn = document.querySelector(".main-btn");
  if (btn) {
    btn.innerText = "💾 Сохранить изменения";
    btn.classList.add("editing");
  }

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

function cancelEdit() {
  editingRecipeId = null;

  document.getElementById("title").value = "";
  document.getElementById("category").value = "";
  document.getElementById("ingredients").value = "";
  document.getElementById("steps").value = "";

  const btn = document.querySelector(".main-btn");
  if (btn) {
    btn.innerText = "Сохранить рецепт";
    btn.classList.remove("editing");
  }

  const cancelBtn = document.getElementById("cancelEditBtn");
  if (cancelBtn) {
    cancelBtn.remove();
  }
}

function ensureCancelEditButton() {
  const mainBtn = document.querySelector(".main-btn");

  if (!mainBtn || document.getElementById("cancelEditBtn")) {
    return;
  }

  const cancelBtn = document.createElement("button");
  cancelBtn.id = "cancelEditBtn";
  cancelBtn.className = "cancel-edit-btn";
  cancelBtn.innerText = "Отменить редактирование";
  cancelBtn.onclick = cancelEdit;

  mainBtn.after(cancelBtn);
}

function printRecipe(id) {
  const recipe = recipes.find(recipe => String(recipe.id) === String(id));

  if (!recipe) {
    alert("Рецепт не найден");
    return;
  }

  const owner = typeof getUserNameById === "function"
    ? getUserNameById(recipe.userId)
    : "";

  const html = `
    <!DOCTYPE html>
    <html lang="ru">
    <head>
      <meta charset="UTF-8">
      <title>${escapeHtml(recipe.title)}</title>
      <style>
        body {
          font-family: Arial, sans-serif;
          padding: 30px;
          color: #2e241d;
        }

        h1 {
          font-size: 34px;
          margin-bottom: 5px;
        }

        .meta {
          color: #777;
          margin-bottom: 25px;
        }

        h2 {
          margin-top: 28px;
          border-bottom: 2px solid #f4ad55;
          padding-bottom: 8px;
        }

        pre {
          white-space: pre-wrap;
          font-family: Arial, sans-serif;
          font-size: 17px;
          line-height: 1.5;
        }
      </style>
    </head>
    <body>
      <h1>${escapeHtml(recipe.title)}</h1>
      <div class="meta">
        Категория: ${escapeHtml(recipe.category)}<br>
        Дата: ${escapeHtml(recipe.createdAt || "")}<br>
        Пользователь: ${escapeHtml(owner)}
      </div>

      <h2>Ингредиенты</h2>
      <pre>${escapeHtml(recipe.ingredients)}</pre>

      <h2>Приготовление</h2>
      <pre>${escapeHtml(recipe.steps)}</pre>

      <script>
        window.onload = function () {
          window.print();
        };
      </script>
    </body>
    </html>
  `;

  const printWindow = window.open("", "_blank");
  printWindow.document.open();
  printWindow.document.write(html);
  printWindow.document.close();
}

// Переписываем добавление рецепта: теперь умеет редактировать
addRecipe = function () {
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

  if (editingRecipeId) {
    recipes = recipes.map(recipe => {
      if (String(recipe.id) === String(editingRecipeId)) {
        return {
          ...recipe,
          title,
          ingredients,
          steps,
          category: category || "Без категории",
          updatedAt: new Date().toLocaleDateString("ru-RU")
        };
      }

      return recipe;
    });

    cancelEdit();
  } else {
    recipes.unshift({
      id: "recipe_" + Date.now(),
      userId: currentUserId,
      title,
      ingredients,
      steps,
      category: category || "Без категории",
      createdAt: new Date().toLocaleDateString("ru-RU"),
      updatedAt: "",
      favorite: false
    });

    document.getElementById("title").value = "";
    document.getElementById("ingredients").value = "";
    document.getElementById("steps").value = "";
    document.getElementById("category").value = "";
  }

  saveAll();
  renderRecipes();
};

// Новая отрисовка рецептов
renderRecipes = function () {
  ensureRecipeMeta();
  enhanceToolbar();
  ensureCancelEditButton();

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

  if (current.role === "admin" && typeof adminViewAll !== "undefined" && adminViewAll) {
    visibleRecipes = recipes;
  } else {
    visibleRecipes = recipes.filter(recipe => recipe.userId === currentUserId);
  }

  updateCategoryFilter(visibleRecipes);

  let filtered = visibleRecipes.filter(recipe => {
    const ownerName = typeof getUserNameById === "function"
      ? getUserNameById(recipe.userId).toLowerCase()
      : "";

    const matchesSearch =
      String(recipe.title).toLowerCase().includes(search) ||
      String(recipe.ingredients).toLowerCase().includes(search) ||
      String(recipe.steps).toLowerCase().includes(search) ||
      String(recipe.category).toLowerCase().includes(search) ||
      ownerName.includes(search);

    const matchesCategory = !categoryFilter || recipe.category === categoryFilter;
    const matchesFavorite = !showFavoritesOnly || recipe.favorite;

    return matchesSearch && matchesCategory && matchesFavorite;
  });

  const countEl = document.getElementById("recipeCount");

  if (countEl) {
    countEl.innerText = filtered.length + " " + getRecipeWord(filtered.length);
  }

  let adminButton = "";

  if (typeof renderAdminToggleButton === "function") {
    adminButton = renderAdminToggleButton();
  }

  if (filtered.length === 0) {
    container.innerHTML = `
      ${adminButton}
      <div class="empty">
        <h3>🍽 Рецептов пока нет</h3>
        <p>Попробуй очистить поиск или добавить новый рецепт.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = `
    ${adminButton}

    ${filtered.map(recipe => {
      const owner = typeof getUserNameById === "function"
        ? getUserNameById(recipe.userId)
        : "";

      const ownerBadge = current.role === "admin" && typeof adminViewAll !== "undefined" && adminViewAll
        ? `<span class="owner-badge">👤 ${escapeHtml(owner)}</span>`
        : "";

      const favClass = recipe.favorite ? "favorite-on" : "";
      const favText = recipe.favorite ? "⭐ В избранном" : "☆ В избранное";

      return `
        <article class="recipe-card premium-card ${recipe.favorite ? "is-favorite" : ""}">
          <div class="recipe-topline">
            <span class="category">${escapeHtml(recipe.category)}</span>
            ${ownerBadge}
          </div>

          <h3>${escapeHtml(recipe.title)}</h3>

          <p class="date">
            Добавлено: ${escapeHtml(recipe.createdAt || "")}
            ${recipe.updatedAt ? `<br>Изменено: ${escapeHtml(recipe.updatedAt)}` : ""}
          </p>

          <h4>🧺 Ингредиенты</h4>
          <pre>${escapeHtml(recipe.ingredients)}</pre>

          <h4>👨‍🍳 Приготовление</h4>
          <pre>${escapeHtml(recipe.steps)}</pre>

          <div class="card-actions">
            <button class="mini-btn ${favClass}" onclick="toggleFavorite('${recipe.id}')">${favText}</button>
            <button class="mini-btn" onclick="editRecipe('${recipe.id}')">✏️ Изменить</button>
            <button class="mini-btn" onclick="printRecipe('${recipe.id}')">🖨 Печать</button>
            <button class="mini-btn danger" onclick="deleteRecipe('${recipe.id}')">Удалить</button>
          </div>
        </article>
      `;
    }).join("")}
  `;

  updateFavoriteButtonText();
};

ensureRecipeMeta();
renderRecipes();


// ===== ССЫЛКА ДЛЯ МАМЫ =====
function copyShareLink() {
  const url = window.location.href;

  if (url.startsWith("file://")) {
    alert(
      "Сейчас сайт открыт как файл. Такую ссылку маме отправить нельзя.\n\n" +
      "Нужно открыть сайт через локальный сервер:\n\n" +
      "cd /Users/danya/recipe-book/recipe-book\n" +
      "python3 -m http.server 8080\n\n" +
      "Потом открыть http://localhost:8080"
    );
    return;
  }

  navigator.clipboard.writeText(url).then(() => {
    alert("Ссылка скопирована. Теперь её можно отправить маме:\n\n" + url);
  }).catch(() => {
    prompt("Скопируй ссылку вручную:", url);
  });
}
