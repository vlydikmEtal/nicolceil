class MobileMenu {
  constructor() {
    this.menuToggle = document.querySelector(".menu-toggle");
    this.mobileMenu = document.querySelector(".mobile-menu");
    this.body = document.body;
    this.isOpen = false;

    this.init();
  }

  init() {
    // Начальное состояние
    this.mobileMenu.style.transition = "none";
    this.mobileMenu.style.opacity = "0";
    this.mobileMenu.style.visibility = "hidden";

    // После небольшой задержки включаем анимацию
    setTimeout(() => {
      this.mobileMenu.style.transition =
        "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)";
    }, 100);

    // События
    this.bindEvents();
  }

  bindEvents() {
    // Клик на бургер
    this.menuToggle.addEventListener("click", () => this.toggle());

    // Клик на ссылки
    this.mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => this.close());
    });

    // Клик вне меню
    document.addEventListener("click", (e) => {
      if (
        this.isOpen &&
        !this.mobileMenu.contains(e.target) &&
        !this.menuToggle.contains(e.target)
      ) {
        this.close();
      }
    });

    // Клавиша Escape
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && this.isOpen) {
        this.close();
      }
    });

    // Ресайз окна
    window.addEventListener("resize", () => {
      if (window.innerWidth > 970 && this.isOpen) {
        this.close();
      }
    });
  }

  toggle() {
    this.isOpen ? this.close() : this.open();
  }

  open() {
    this.isOpen = true;
    this.menuToggle.classList.add("active");
    this.mobileMenu.classList.add("active");
    this.menuToggle.setAttribute("aria-expanded", "true");
    this.mobileMenu.setAttribute("aria-hidden", "false");

    // Плавное появление
    setTimeout(() => {
      this.mobileMenu.style.opacity = "1";
      this.mobileMenu.style.visibility = "visible";
    }, 10);

    // Блокировка скролла
    this.body.style.overflow = "hidden";
    this.body.classList.add("menu-open");

    // Фокус на первом элементе меню для доступности
    const firstLink = this.mobileMenu.querySelector("a");
    if (firstLink) firstLink.focus();
  }

  close() {
    this.isOpen = false;
    this.menuToggle.classList.remove("active");
    this.mobileMenu.style.opacity = "0";
    this.mobileMenu.style.visibility = "hidden";

    setTimeout(() => {
      this.mobileMenu.classList.remove("active");
    }, 300);

    this.menuToggle.setAttribute("aria-expanded", "false");
    this.mobileMenu.setAttribute("aria-hidden", "true");

    // Возвращаем скролл
    this.body.style.overflow = "";
    this.body.classList.remove("menu-open");

    // Возвращаем фокус на бургер
    this.menuToggle.focus();
  }
}

// Инициализация меню
document.addEventListener("DOMContentLoaded", () => {
  new MobileMenu();

  document.addEventListener("click", async (e) => {
  if (!e.target.closest(".lazy-fancybox")) return;

  await import("https://cdn.jsdelivr.net/npm/@fancyapps/ui/dist/fancybox.esm.js");
  Fancybox.bind("[data-fancybox]");
});
});
