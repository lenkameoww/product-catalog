// Получаем контейнер для товаров
const container = document.getElementById("products-container");

// Функция отрисовки карточек
export const renderProducts = (productsToRender) => {
  container.innerHTML = ""; // Очищаем экран

  // Если ничего не найдено
  if (productsToRender.length === 0) {
    const message = document.createElement("p");
    message.className = "empty-message";
    message.textContent = "Товары не найдены";
    container.appendChild(message);
    return;
  }

  // Создаем карточки
  productsToRender.forEach(product => {
    const card = document.createElement("div");
    card.className = "product-card";

    const title = document.createElement("h3");
    title.textContent = product.name;

    const category = document.createElement("span");
    category.className = "category";
    category.textContent = product.category;

    const price = document.createElement("span");
    price.className = "price";
    // Форматируем цену (например, 65000 -> 65 000 ₽)
    price.textContent = `${product.price.toLocaleString("ru-RU")} ₽`;

    card.append(title, category, price);
    container.appendChild(card);
  });
};

// Функция для заполнения выпадающего списка категорий
export const renderCategories = (categories) => {
  const select = document.getElementById("category-select");
  
  categories.forEach(category => {
    const option = document.createElement("option");
    option.value = category;
    option.textContent = category;
    select.appendChild(option);
  });
};