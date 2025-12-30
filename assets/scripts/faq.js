// Функционал аккордеона с независимыми элементами и доп. функциями
document.addEventListener("DOMContentLoaded", function () {
  const faqItems = document.querySelectorAll(".faq-item");
  const accordion = document.querySelector(".faq-accordion");

  // Закрыть все элементы аккордеона
  function closeAllFaqItems() {
    faqItems.forEach((item) => {
      item.classList.remove("active");
      const answer = item.querySelector(".faq-answer");
      const toggleBtn = item.querySelector(".faq-toggle");
      answer.style.maxHeight = null;
      toggleBtn.setAttribute("aria-expanded", "false");
    });
  }

  // Открыть конкретный элемент
  function openFaqItem(item) {
    const answer = item.querySelector(".faq-answer");
    const toggleBtn = item.querySelector(".faq-toggle");

    item.classList.add("active");
    answer.style.maxHeight = answer.scrollHeight + "px";
    toggleBtn.setAttribute("aria-expanded", "true");
  }

  // Закрыть конкретный элемент
  function closeFaqItem(item) {
    const answer = item.querySelector(".faq-answer");
    const toggleBtn = item.querySelector(".faq-toggle");

    item.classList.remove("active");
    answer.style.maxHeight = null;
    toggleBtn.setAttribute("aria-expanded", "false");
  }

  // Обработчик кликов по элементам
  faqItems.forEach((item) => {
    const toggleBtn = item.querySelector(".faq-toggle");
    const answer = item.querySelector(".faq-answer");

    toggleBtn.addEventListener("click", (e) => {
      e.stopPropagation(); // Предотвращаем всплытие

      const isActive = item.classList.contains("active");

      if (isActive) {
        closeFaqItem(item);
      } else {
        // Если нужно, чтобы открывался только один элемент за раз
        // раскомментируйте следующую строку:
        // closeAllFaqItems();

        openFaqItem(item);
      }
    });
  });

  // Опционально: закрытие по клику вне аккордеона
  document.addEventListener("click", (e) => {
    if (!accordion.contains(e.target)) {
      // closeAllFaqItems(); // Раскомментируйте, если нужно закрывать при клике вне
    }
  });

  // Автоматическое открытие при загрузке с хэшем
  const hash = window.location.hash;
  if (hash) {
    const targetItem = document.querySelector(hash);
    if (targetItem && targetItem.classList.contains("faq-item")) {
      setTimeout(() => {
        openFaqItem(targetItem);
        targetItem.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }, 500);
    }
  }
});
