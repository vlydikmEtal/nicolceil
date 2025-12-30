// Drag & Scroll для горизонтального списка технологий
document.addEventListener("DOMContentLoaded", function () {
  const techList = document.querySelector(".technologies-list");
  const dragIndicator = document.querySelector(".drag-indicator");
  const scrollContainer = document.querySelector(
    ".technologies-scroll-container"
  );

  if (!techList) return;

  let isDragging = false;
  let startX;
  let scrollLeft;

  // Показываем индикатор перетаскивания при первом наведении
  let hasShownHint = false;

  techList.addEventListener("mouseenter", function () {
    if (!hasShownHint) {
      if (dragIndicator) {
        dragIndicator.classList.add("visible");
        setTimeout(() => {
          dragIndicator.classList.remove("visible");
        }, 2000);
      }
      hasShownHint = true;
    }
  });

  // Начало перетаскивания
  techList.addEventListener("mousedown", function (e) {
    isDragging = true;
    techList.classList.add("dragging");

    if (dragIndicator) {
      dragIndicator.classList.add("visible");
    }

    // Сохраняем начальную позицию
    startX = e.pageX || e.clientX;
    scrollLeft = techList.scrollLeft;

    // Предотвращаем выделение текста
    e.preventDefault();

    // Меняем курсор
    document.body.style.cursor = "grabbing";
    document.body.style.userSelect = "none";
  });

  // Движение мыши при перетаскивании
  document.addEventListener("mousemove", function (e) {
    if (!isDragging) return;

    // Вычисляем смещение
    const x = e.pageX || e.clientX;
    const walk = (x - startX) * 1.5; // множитель для скорости

    // Применяем скролл
    techList.scrollLeft = scrollLeft - walk;

    // Обновляем градиенты
    updateScrollGradients();
  });

  // Отпускание мыши
  document.addEventListener("mouseup", function () {
    if (!isDragging) return;

    isDragging = false;
    techList.classList.remove("dragging");

    if (dragIndicator) {
      dragIndicator.classList.remove("visible");
    }

    // Восстанавливаем курсор
    document.body.style.cursor = "";
    document.body.style.userSelect = "";
  });

  // Выход за пределы окна
  document.addEventListener("mouseleave", function (e) {
    if (!isDragging) return;

    // Проверяем, вышла ли мышь за пределы окна
    if (
      e.clientY <= 0 ||
      e.clientX <= 0 ||
      e.clientX >= window.innerWidth ||
      e.clientY >= window.innerHeight
    ) {
      isDragging = false;
      techList.classList.remove("dragging");

      if (dragIndicator) {
        dragIndicator.classList.remove("visible");
      }

      document.body.style.cursor = "";
      document.body.style.userSelect = "";
    }
  });

  // Функция обновления градиентов
  function updateScrollGradients() {
    if (!scrollContainer) return;

    const scrollLeft = techList.scrollLeft;
    const scrollWidth = techList.scrollWidth;
    const clientWidth = techList.clientWidth;

    // Удаляем все классы
    scrollContainer.classList.remove(
      "scroll-left",
      "scroll-right",
      "scroll-both"
    );

    // Добавляем нужный класс
    if (scrollLeft <= 10) {
      // В начале
      scrollContainer.classList.add("scroll-right");
    } else if (scrollLeft + clientWidth >= scrollWidth - 10) {
      // В конце
      scrollContainer.classList.add("scroll-left");
    } else {
      // В середине
      scrollContainer.classList.add("scroll-both");
    }
  }

  // Инициализация градиентов
  updateScrollGradients();

  // Обновляем градиенты при скролле (на всякий случай)
  techList.addEventListener("scroll", updateScrollGradients);

  // Обработчик колесика мыши для горизонтального скролла

  // Touch события для мобильных

  // Предотвращаем стандартное поведение контекстного меню
  techList.addEventListener("contextmenu", function (e) {
    if (isDragging) {
      e.preventDefault();
    }
  });

  // Убедимся, что градиенты отображаются правильно при загрузке
  setTimeout(updateScrollGradients, 100);
  window.addEventListener("resize", updateScrollGradients);
});
