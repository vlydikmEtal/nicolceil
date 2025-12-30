const TRANSLATIONS = {
  lighting: {
    spots: "Точечные светильники",
    lamps: "Люстры / подвесы",
    led: "LED-подсветка",
  },
  materials: {
    matte: "Матовый потолок",
    gloss: "Глянцевый потолок",
    satin: "Сатиновый потолок",
    fabric: "Тканевый потолок",
  },
  contactType: {
    phone: "Звонок",
    telegram: "Telegram",
    viber: "Viber",
    whatsapp: "WhatsApp",
  },
  rooms: {
    living: "Гостиная",
    bedroom: "Спальня",
    kitchen: "Кухня",
    bathroom: "Ванная",
    hallway: "Коридор",
    kids: "Детская",
    office: "Кабинет",
  },
};

class CeilingCalculator {
  constructor() {
    this.currentStep = 1;
    this.totalSteps = 6;
    this.calculationData = {
      rooms: [],
      materials: [],
      lighting: [],
      promotions: [],
      contact: { type: "", phone: "" },
      totalPrice: 0,
      finalPrice: 0,
    };

    this.prices = {
      materials: { matte: 15, satin: 18, gloss: 20, fabric: 25, textured: 30 },
      lighting: {
        chandelier: 50,
        lamps: 30,
        spots: 20,
        lines: 80,
        floating: 120,
        track: 150,
      },
      installation: 10,
    };

    this.init();
  }

  init() {
    this.setupEventListeners();
    this.updateProgress();
    this.generateRoomParams();
  }

  setupEventListeners() {
    document
      .querySelectorAll("#next-step")
      .forEach((btn) => btn.addEventListener("click", () => this.nextStep()));
    document
      .querySelectorAll("#prev-step")
      .forEach((btn) => btn.addEventListener("click", () => this.prevStep()));

    document
      .querySelectorAll(".room-option")
      .forEach((opt) =>
        opt.addEventListener("click", (e) =>
          this.toggleRoomSelection(
            e.currentTarget.dataset.value,
            e.currentTarget
          )
        )
      );
    document
      .querySelectorAll(".material-option")
      .forEach((opt) =>
        opt.addEventListener("click", (e) =>
          this.selectMaterial(e.currentTarget.dataset.value, e.currentTarget)
        )
      );
    document
      .querySelectorAll(".lighting-option")
      .forEach((opt) =>
        opt.addEventListener("click", (e) =>
          this.toggleLightingSelection(
            e.currentTarget.dataset.value,
            e.currentTarget
          )
        )
      );
    document
      .querySelectorAll(".promotion-option")
      .forEach((opt) =>
        opt.addEventListener("click", (e) =>
          this.togglePromotionSelection(
            e.currentTarget.dataset.value,
            e.currentTarget
          )
        )
      );
    document
      .querySelectorAll(".contact-option")
      .forEach((opt) =>
        opt.addEventListener("click", (e) =>
          this.selectContactType(e.currentTarget.dataset.type, e.currentTarget)
        )
      );

    const phoneInput = document.getElementById("phone");
    if (phoneInput)
      phoneInput.addEventListener("input", (e) => {
        let value = e.target.value.replace(/\D/g, "").substring(0, 9);
        if (value.length > 2) value = value.slice(0, 2) + " " + value.slice(2);
        if (value.length > 5) value = value.slice(0, 5) + " " + value.slice(5);
        if (value.length > 8) value = value.slice(0, 8) + " " + value.slice(8);
        e.target.value = value;
        this.calculationData.contact.phone = value.replace(/\s/g, "");
      });

    const sendBtn = document.getElementById("send-calculation");
    if (sendBtn)
      sendBtn.addEventListener("click", () => this.sendCalculation());

    const restartBtn = document.getElementById("restart-calc");
    if (restartBtn)
      restartBtn.addEventListener("click", () => this.restartCalculation());
  }

  toggleRoomSelection(value, element) {
    if (value === "all") {
      document
        .querySelectorAll(".room-option")
        .forEach((opt) => opt.classList.remove("selected"));
      element.classList.toggle("selected");
      if (element.classList.contains("selected")) {
        this.calculationData.rooms = [
          { type: "Вся квартира", name: "Гостиная", area: 20, lights: 5 },
          { type: "bedroom", name: "Спальня", area: 15, lights: 3 },
          { type: "children", name: "Детская", area: 12, lights: 4 },
          { type: "kitchen", name: "Кухня", area: 10, lights: 6 },
          { type: "hallway", name: "Коридор", area: 8, lights: 2 },
          { type: "bathroom", name: "Ванная / туалет", area: 6, lights: 2 },
          { type: "balcony", name: "Балкон", area: 4, lights: 1 },
        ];
      } else this.calculationData.rooms = [];
    } else {
      element.classList.toggle("selected");
      const roomNames = {
        living: "Гостиная",
        bedroom: "Спальня",
        children: "Детская",
        kitchen: "Кухня",
        hallway: "Коридор",
        bathroom: "Ванная / туалет",
        balcony: "Балкон",
      };
      if (element.classList.contains("selected")) {
        this.calculationData.rooms.push({
          type: value,
          name: roomNames[value],
          area: this.getDefaultArea(value),
          lights: this.getDefaultLights(value),
        });
        document
          .querySelector('.room-option[data-value="all"]')
          .classList.remove("selected");
      } else {
        this.calculationData.rooms = this.calculationData.rooms.filter(
          (r) => r.type !== value
        );
      }
    }
    this.generateRoomParams();
    this.updateNextButton();
  }

  getDefaultArea(roomType) {
    return (
      {
        living: 20,
        bedroom: 15,
        children: 12,
        kitchen: 10,
        hallway: 8,
        bathroom: 6,
        balcony: 4,
      }[roomType] || 10
    );
  }
  getDefaultLights(roomType) {
    return (
      {
        living: 5,
        bedroom: 3,
        children: 4,
        kitchen: 6,
        hallway: 2,
        bathroom: 2,
        balcony: 1,
      }[roomType] || 2
    );
  }

  generateRoomParams() {
    const container = document.getElementById("rooms-params");
    if (!container) return;
    if (!this.calculationData.rooms.length) {
      container.innerHTML =
        '<div class="no-rooms">Выберите помещения на предыдущем шаге</div>';
      return;
    }
    container.innerHTML = this.calculationData.rooms
      .map(
        (room) => `
      <div class="room-param" data-room="${room.type}">
        <div class="room-param-header"><div class="room-param-name">${room.name}</div></div>
        <div class="param-fields">
          <div class="param-field">
            <label>Укажите площадь, м²</label>
            <input type="number" min="1" max="100" value="${room.area}" data-room="${room.type}" data-type="area">
          </div>
          <div class="param-field">
            <label>Кол-во светильников, шт.</label>
            <input type="number" min="0" max="20" value="${room.lights}" data-room="${room.type}" data-type="lights">
          </div>
        </div>
      </div>
    `
      )
      .join("");

    container.querySelectorAll("input").forEach((input) =>
      input.addEventListener("input", (e) => {
        const room = this.calculationData.rooms.find(
          (r) => r.type === e.target.dataset.room
        );
        if (room) room[e.target.dataset.type] = parseInt(e.target.value) || 0;
        this.updateCalculation();
        this.updateNextButton();
      })
    );
  }

  selectMaterial(value, element) {
    document
      .querySelectorAll(".material-option")
      .forEach((opt) => opt.classList.remove("selected"));
    element.classList.add("selected");
    this.calculationData.materials = [value];
    this.updateCalculation();
    this.updateNextButton();
  }
  toggleLightingSelection(value, element) {
    element.classList.toggle("selected");
    if (element.classList.contains("selected")) {
      if (!this.calculationData.lighting.includes(value))
        this.calculationData.lighting.push(value);
    } else
      this.calculationData.lighting = this.calculationData.lighting.filter(
        (v) => v !== value
      );
    this.updateCalculation();
    this.updateNextButton();
  }
  togglePromotionSelection(value, element) {
    element.classList.toggle("selected");
    if (element.classList.contains("selected")) {
      if (!this.calculationData.promotions.includes(value))
        this.calculationData.promotions.push(value);
    } else
      this.calculationData.promotions = this.calculationData.promotions.filter(
        (v) => v !== value
      );
    this.updateCalculation();
    this.updateDiscountsList();
  }
  selectContactType(type, element) {
    document
      .querySelectorAll(".contact-option")
      .forEach((opt) => opt.classList.remove("selected"));
    element.classList.add("selected");
    this.calculationData.contact.type = type;
  }

  updateProgress() {
    const progressFill = document.getElementById("progress-fill");
    const progressText = document.getElementById("progress-text");
    const progress = ((this.currentStep - 1) / (this.totalSteps - 1)) * 100;
    if (progressFill) progressFill.style.width = `${progress}%`;
    if (progressText)
      progressText.textContent = `Расчет пройден на: ${Math.round(progress)}%`;
    document
      .querySelectorAll(".calculator-step")
      .forEach((step) =>
        step.classList.toggle(
          "active",
          parseInt(step.dataset.step) === this.currentStep
        )
      );
    this.updateNavigationButtons();
  }

  updateNavigationButtons() {
    document
      .querySelectorAll("#prev-step")
      .forEach((btn) => (btn.disabled = this.currentStep === 1));
    document.querySelectorAll("#next-step").forEach((btn) => {
      btn.style.display =
        this.currentStep === this.totalSteps ? "none" : "inline-block";
      this.updateNextButton();
    });
  }

  updateNextButton() {
    const nextButtons = document.querySelectorAll("#next-step");
    let isValid = true;
    switch (this.currentStep) {
      case 1:
        isValid = this.calculationData.rooms.length > 0;
        break;
      case 2:
        isValid = this.calculationData.rooms.every((r) => r.area > 0);
        break;
      case 3:
        isValid = this.calculationData.materials.length > 0;
        break;
      case 4:
        isValid = this.calculationData.lighting.length > 0;
        break;
    }
    nextButtons.forEach((btn) => (btn.disabled = !isValid));
  }

  nextStep() {
    if (this.currentStep < this.totalSteps) {
      this.currentStep++;
      this.updateProgress();
      if (this.currentStep === this.totalSteps) this.updateCalculation();
    }
  }
  prevStep() {
    if (this.currentStep > 1) {
      this.currentStep--;
      this.updateProgress();
    }
  }

  updateCalculation() {
    let total = 0;
    if (this.calculationData.materials.length > 0)
      total +=
        this.calculationData.rooms.reduce((sum, r) => sum + r.area, 0) *
        this.prices.materials[this.calculationData.materials[0]];
    const totalLights = this.calculationData.rooms.reduce(
      (sum, r) => sum + r.lights,
      0
    );
    this.calculationData.lighting.forEach(
      (light) => (total += this.prices.lighting[light] * totalLights)
    );
    total +=
      this.calculationData.rooms.reduce((sum, r) => sum + r.area, 0) *
      this.prices.installation;

    let final = total;
    this.calculateDiscounts(total).forEach((d) => (final -= d.value));

    this.calculationData.totalPrice = total;
    this.calculationData.finalPrice = final;

    const totalPriceEl = document.getElementById("total-price");
    const finalPriceEl = document.getElementById("final-price");
    if (totalPriceEl)
      totalPriceEl.textContent = `${Math.round(total).toLocaleString()} руб`;
    if (finalPriceEl)
      finalPriceEl.textContent = `${Math.round(final).toLocaleString()} руб`;

    this.updateDiscountsList();
  }

  calculateDiscounts(total) {
    const discounts = [];
    this.calculationData.promotions.forEach((promo) => {
      if (promo === "pensioner")
        discounts.push({ name: "Скидка пенсионерам", value: total * 0.1 });

      if (promo === "certificate")
        discounts.push({ name: "Скидка на 50 руб", value: 50 });
    });
    return discounts;
  }

  updateDiscountsList() {
    const container = document.getElementById("discounts-list");
    if (!container) return;
    const discounts = this.calculateDiscounts(this.calculationData.totalPrice);
    if (!discounts.length) {
      container.innerHTML =
        '<div class="no-discounts">Нет активных скидок</div>';
      return;
    }
    container.innerHTML = discounts
      .map(
        (d) =>
          `<div class="discount-item"><span class="discount-name">${
            d.name
          }</span><span class="discount-value">-${Math.round(
            d.value
          ).toLocaleString()} руб</span></div>`
      )
      .join("");
  }

  async sendCalculation() {
    const privacyCheckbox = document.getElementById("privacy");
    if (!privacyCheckbox?.checked) {
      alert("Пожалуйста, дайте согласие на обработку персональных данных");
      return;
    }
    if (!this.calculationData.contact.type) {
      alert("Пожалуйста, выберите способ связи");
      return;
    }
    const phone = this.calculationData.contact.phone;
    if (!phone || phone.replace(/\D/g, "").length !== 9) {
      alert("Пожалуйста, введите корректный номер телефона");
      return;
    }

    const sendBtn = document.getElementById("send-calculation");
    const originalText = sendBtn.innerHTML;
    sendBtn.innerHTML = "<span>Отправка...</span>";
    sendBtn.disabled = true;

    try {
      await new Promise((res) => setTimeout(res, 1500));
      const stepContainer = document.querySelector(
        `.calculator-step[data-step="6"]`
      );
      stepContainer.innerHTML = `
        <div class="success-message">
          <div class="success-icon">✔️</div>
          <h3>Расчет отправлен!</h3>
          <p>Мы свяжемся с вами в ближайшее время по выбранному способу связи.</p>
          <button class="btn btn--primary" id="new-calculation" type="button">Сделать новый расчет</button>
        </div>`;
      document
        .getElementById("new-calculation")
        .addEventListener("click", () => this.restartCalculation());

      await this.sendToTelegram();
    } catch (error) {
      console.error("Ошибка при отправке:", error);
      alert("Произошла ошибка при отправке. Попробуйте ещё раз.");
      sendBtn.innerHTML = originalText;
      sendBtn.disabled = false;
    }
  }

  async sendToTelegram() {
    try {
      const botToken = "8243468888:AAEz09TiY0ZqHdw-83pY_N2PXRb5aoD34Vs";
      const chatId = "630220792";

      // Расшифровка помещений
      const roomsList = this.calculationData.rooms
        .map((r) => {
          return TRANSLATIONS.rooms[r.name] || r.name;
        })
        .join(", ");

      // Площадь
      const totalArea = this.calculationData.rooms.reduce(
        (sum, r) => sum + r.area,
        0
      );

      // Освещение
      const lightingTranslated = this.calculationData.lighting
        .map((l) => {
          return TRANSLATIONS.lighting[l] || l;
        })
        .join(", ");

      // Материал
      const materialTranslated =
        TRANSLATIONS.materials[this.calculationData.materials[0]] ||
        this.calculationData.materials[0];

      // Тип связи
      const contactTypeTranslated =
        TRANSLATIONS.contactType[this.calculationData.contact.type] ||
        this.calculationData.contact.type;

      // Телефон
      const phone = this.calculationData.contact.phone;

      // Итоговая цена
      const finalPrice = Math.round(
        this.calculationData.finalPrice
      ).toLocaleString("ru-RU");

      // Итоговое сообщение
      const text = `📊 Новый расчёт стоимости

🏠 Помещения: ${roomsList}
📏 Общая площадь: ${totalArea} м²
💡 Освещение: ${lightingTranslated}
🎨 Материал: ${materialTranslated}
💰 Итоговая стоимость: ${finalPrice} руб
📱 Телефон: +375${phone}
🔗 Способ связи: ${contactTypeTranslated}
🕒 Время заявки: ${new Date().toLocaleString("ru-RU")}`;

      // Отправка
      const response = await fetch(
        `https://api.telegram.org/bot${botToken}/sendMessage`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            chat_id: chatId,
            text: text,
            parse_mode: "HTML",
          }),
        }
      );

      const result = await response.json();
      if (!response.ok) {
        console.error("Ошибка Telegram:", result);
      }
    } catch (err) {
      console.error("Send error:", err);
    }
  }

  restartCalculation() {
    this.currentStep = 1;
    this.calculationData = {
      rooms: [],
      materials: [],
      lighting: [],
      promotions: [],
      contact: { type: "", phone: "" },
      totalPrice: 0,
      finalPrice: 0,
    };
    document
      .querySelectorAll(".selected")
      .forEach((el) => el.classList.remove("selected"));
    const phoneInput = document.getElementById("phone");
    if (phoneInput) phoneInput.value = "";
    this.updateProgress();
    this.generateRoomParams();
    this.updateCalculation();
    location.reload();
  }
}

document.addEventListener("DOMContentLoaded", () => new CeilingCalculator());
