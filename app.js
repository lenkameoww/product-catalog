// 1. Импортируем данные и функции интерфейса
import { products } from "./data.js";
import { renderProducts, renderCategories } from "./ui.js";

// 2. Получаем элементы управления
const searchInput = document.getElementById("search-input");
const categorySelect = document.getElementById("category-select");
const sortSelect = document.getElementById("sort-select");

// 3. Состояние интерфейса
let searchQuery = "";
let selectedCategory = "all";
let sortOrder = "default";

// 4. Главная функция обновления каталога (связывает поиск, фильтр и сортировку)
const updateCatalog = () => {
  // Копируем массив, чтобы не мутировать исходный
  let result = [...products];

  // А) Поиск по названию (без учета регистра)
  if (searchQuery) {
    result = result.filter(product => 
      product.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }

  // Б) Фильтр по категории
  if (selectedCategory !== "all") {
    result = result.filter(product => product.category === selectedCategory);
  }

  // В) Сортировка по цене
  if (sortOrder === "asc") {
    result.sort((a, b) => a.price - b.price);
  } else if (sortOrder === "desc") {
    result.sort((a, b) => b.price - a.price);
  }

  // Г) Отрисовка результата
  renderProducts(result);
};

// 5. Инициализация при загрузке страницы
const init = () => {
  // Получаем уникальные категории из массива товаров
  const categories = [...new Set(products.map(p => p.category))];
  
  // Заполняем список категорий и выводим товары
  renderCategories(categories);
  updateCatalog();
};

// 6. Обработчики событий
searchInput.addEventListener("input", (e) => {
  searchQuery = e.target.value.trim();
  updateCatalog();
});

categorySelect.addEventListener("change", (e) => {
  selectedCategory = e.target.value;
  updateCatalog();
});

sortSelect.addEventListener("change", (e) => {
  sortOrder = e.target.value;
  updateCatalog();
});

// Запуск приложения
init();