// Форматирование телефона в реальном времени
document.addEventListener("DOMContentLoaded", function () {
  const phoneInput = document.getElementById("phone");
  const questionTextarea = document.getElementById("question");
  const charCounter = document.querySelector(".char-counter");
  const form = document.querySelector(".contact-form");
  const formSubmit = document.querySelector(".form-submit");

  if (phoneInput) {
    // Упрощенная маска телефона
    phoneInput.addEventListener("input", function (e) {
      // Получаем значение и убираем все нецифры
      let value = e.target.value.replace(/\D/g, "");

      // Ограничиваем 9 цифрами
      value = value.substring(0, 9);

      // Форматируем как XX XXX-XX-XX
      let formattedValue = "";
      if (value.length > 0) {
        if (value.length <= 2) {
          formattedValue = value;
        } else if (value.length <= 5) {
          formattedValue = `${value.substring(0, 2)} ${value.substring(2)}`;
        } else if (value.length <= 7) {
          formattedValue = `${value.substring(0, 2)} ${value.substring(
            2,
            5
          )}-${value.substring(5)}`;
        } else {
          formattedValue = `${value.substring(0, 2)} ${value.substring(
            2,
            5
          )}-${value.substring(5, 7)}-${value.substring(7)}`;
        }
      }

      // Сохраняем позицию курсора
      const cursorPosition = e.target.selectionStart;

      // Устанавливаем отформатированное значение
      e.target.value = formattedValue;

      // Вычисляем новую позицию курсора
      setTimeout(() => {
        let newPosition;

        // Определяем позицию курсора на основе количества цифр
        if (value.length <= 2) {
          newPosition = value.length; // После 1 или 2 цифр
        } else if (value.length <= 5) {
          newPosition = value.length + 1; // +1 для пробела
        } else if (value.length <= 7) {
          newPosition = value.length + 2; // +1 для пробела, +1 для первого дефиса
        } else {
          newPosition = value.length + 3; // +1 для пробела, +2 для двух дефисов
        }

        // Ограничиваем позицию курсора
        newPosition = Math.min(newPosition, formattedValue.length);
        newPosition = Math.max(newPosition, 0);

        e.target.setSelectionRange(newPosition, newPosition);
      }, 0);

      // Валидация в реальном времени
      validatePhoneField(phoneInput);
    });

    // Разрешаем только цифры при вводе
    phoneInput.addEventListener("keypress", function (e) {
      // Разрешаем управляющие клавиши
      if (
        e.key === "Backspace" ||
        e.key === "Delete" ||
        e.key === "Tab" ||
        e.key === "Enter"
      ) {
        return true;
      }

      const char = String.fromCharCode(e.keyCode || e.which);
      if (!/\d/.test(char)) {
        e.preventDefault();
        return false;
      }

      // Проверяем, можно ли ввести еще цифру
      const currentNumbers = this.value.replace(/\D/g, "");
      if (currentNumbers.length >= 9) {
        e.preventDefault();
        return false;
      }

      return true;
    });

    // При фокусе ставим курсор в конец
    phoneInput.addEventListener("focus", function () {
      setTimeout(() => {
        const endPos = this.value.length;
        this.setSelectionRange(endPos, endPos);
      }, 0);
    });

    // При потере фокуса форматируем
    phoneInput.addEventListener("blur", function () {
      const numbers = this.value.replace(/\D/g, "");
      if (numbers.length === 9) {
        this.value = `${numbers.substring(0, 2)} ${numbers.substring(
          2,
          5
        )}-${numbers.substring(5, 7)}-${numbers.substring(7)}`;
      } else if (numbers.length > 0) {
        // Форматируем частично заполненный номер
        if (numbers.length <= 2) {
          this.value = numbers;
        } else if (numbers.length <= 5) {
          this.value = `${numbers.substring(0, 2)} ${numbers.substring(2)}`;
        } else if (numbers.length <= 7) {
          this.value = `${numbers.substring(0, 2)} ${numbers.substring(
            2,
            5
          )}-${numbers.substring(5)}`;
        }
      }

      validatePhoneField(phoneInput);
    });

    // Простая обработка Backspace
    phoneInput.addEventListener("keydown", function (e) {
      if (e.key === "Backspace") {
        // Разрешаем стандартное поведение Backspace
        // Не предотвращаем, чтобы удаление работало нормально
        return true;
      }
    });

    // Простая функция валидации
    function validatePhoneField(input) {
      const value = input.value.replace(/\D/g, "");
      const isValid = value.length === 9;

      if (isValid) {
        input.style.borderColor = "#10b981";
        input.style.backgroundColor = "#f0fdf4";
      } else if (value.length > 0) {
        input.style.borderColor = "#ef4444";
        input.style.backgroundColor = "#fef2f2";
      } else {
        input.style.borderColor = "#e2e8f0";
        input.style.backgroundColor = "#f8fafc";
      }

      return isValid;
    }
  }
  // Счетчик символов для текстового поля
  if (questionTextarea && charCounter) {
    questionTextarea.addEventListener("input", function () {
      const length = this.value.length;
      charCounter.textContent = `${length}/500`;

      if (length >= 500) {
        charCounter.classList.add("limit-reached");
      } else {
        charCounter.classList.remove("limit-reached");
      }
    });
  }

  // Функция валидации телефона
  function validatePhoneField(input) {
    const value = input.value.replace(/\D/g, "");
    const isValid = value.length === 9;

    if (isValid) {
      input.style.borderColor = "#10b981";
      input.style.backgroundColor = "#f0fdf4";
    } else if (value.length > 0) {
      input.style.borderColor = "#ef4444";
      input.style.backgroundColor = "#fef2f2";
    } else {
      input.style.borderColor = "#e2e8f0";
      input.style.backgroundColor = "#f8fafc";
    }

    return isValid;
  }

  // Функция валидации имени
  function validateNameField(input) {
    const value = input.value.trim();
    const isValid = value.length >= 2 && /^[А-Яа-яЁёA-Za-z\s\-]+$/.test(value);

    if (isValid && value.length > 0) {
      input.style.borderColor = "#10b981";
      input.style.backgroundColor = "#f0fdf4";
    } else if (value.length > 0) {
      input.style.borderColor = "#ef4444";
      input.style.backgroundColor = "#fef2f2";
    } else {
      input.style.borderColor = "#e2e8f0";
      input.style.backgroundColor = "#f8fafc";
    }

    return isValid;
  }

  // Валидация в реальном времени для всех полей
  const formInputs = form ? form.querySelectorAll(".form-input") : [];

  formInputs.forEach((input) => {
    // Для имени
    if (input.name === "name") {
      input.addEventListener("input", () => validateNameField(input));
      input.addEventListener("blur", () => validateNameField(input));
    }

    // Для телефона
    if (input.name === "phone") {
      input.addEventListener("input", () => validatePhoneField(input));
      input.addEventListener("blur", () => validatePhoneField(input));
    }

    // Для email (необязательное поле)
    if (input.name === "email") {
      input.addEventListener("input", function () {
        const value = this.value.trim();
        if (value.length === 0) {
          // Поле пустое - сбрасываем стили
          this.style.borderColor = "#e2e8f0";
          this.style.backgroundColor = "#f8fafc";
          return;
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const isValid = emailPattern.test(value);

        if (isValid) {
          this.style.borderColor = "#10b981";
          this.style.backgroundColor = "#f0fdf4";
        } else {
          this.style.borderColor = "#ef4444";
          this.style.backgroundColor = "#fef2f2";
        }
      });

      input.addEventListener("blur", function () {
        const value = this.value.trim();
        if (value.length === 0) {
          // Поле пустое - сбрасываем стили
          this.style.borderColor = "#e2e8f0";
          this.style.backgroundColor = "#f8fafc";
        }
      });
    }
  });

  // Обработка отправки формы
  if (form) {
    form.addEventListener("submit", async function (e) {
      e.preventDefault();

      // Валидация всех обязательных полей перед отправкой
      const phone = document.getElementById("phone");
      const name = document.getElementById("name");
      const email = document.getElementById("email");
      const question = document.getElementById("question");

      let isValid = true;
      let firstInvalidField = null;

      // Проверка телефона (обязательное)
      if (!validatePhoneField(phone)) {
        isValid = false;
        if (!firstInvalidField) firstInvalidField = phone;
      }

      // Проверка имени (обязательное)
      if (!validateNameField(name)) {
        isValid = false;
        if (!firstInvalidField) firstInvalidField = name;
      }

      // Проверка вопроса (обязательное, минимум 10 символов)
      const questionValue = question.value.trim();
      if (questionValue.length < 10) {
        isValid = false;
        question.style.borderColor = "#ef4444";
        question.style.backgroundColor = "#fef2f2";
        if (!firstInvalidField) firstInvalidField = question;
      } else {
        question.style.borderColor = "#10b981";
        question.style.backgroundColor = "#f0fdf4";
      }

      // Проверка email (необязательное, но если заполнено - должно быть валидным)
      if (email && email.value.trim().length > 0) {
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email.value.trim())) {
          isValid = false;
          email.style.borderColor = "#ef4444";
          email.style.backgroundColor = "#fef2f2";
          if (!firstInvalidField) firstInvalidField = email;
        } else {
          email.style.borderColor = "#10b981";
          email.style.backgroundColor = "#f0fdf4";
        }
      }

      if (!isValid) {
        // Прокручиваем к первому полю с ошибкой
        if (firstInvalidField) {
          firstInvalidField.scrollIntoView({
            behavior: "smooth",
            block: "center",
          });
          firstInvalidField.focus();
        }

        // Показываем общее сообщение об ошибке
        showNotification(
          "Пожалуйста, заполните все обязательные поля правильно",
          "error"
        );
        return;
      }

      // Показываем индикатор загрузки
      formSubmit.classList.add("loading");
      formSubmit.disabled = true;

      // Подготавливаем данные для отправки
      const formData = new FormData(form);
      const data = {
        phone: formData.get("phone").replace(/\D/g, ""),
        name: formData.get("name").trim(),
        email: formData.get("email") ? formData.get("email").trim() : "",
        question: formData.get("question").trim(),
        timestamp: new Date().toISOString(),
        page: window.location.href,
        userAgent: navigator.userAgent,
      };

      console.log("Подготовка данных для отправки в Telegram:", data);

      try {
        const botToken = "8243468888:AAEz09TiY0ZqHdw-83pY_N2PXRb5aoD34Vs";
        const chatId = "630220792";

        const message = `
📝 *Новая заявка с сайта NICKOL' ceiling*

👤 *Имя:* ${data.name}
📱 *Телефон:* +375${data.phone}
❓ *Вопрос:* ${data.question}

🕒 *Время:* ${new Date().toLocaleString("ru-RU")}
        `;

        // Кодируем сообщение для URL
        const encodedMessage = encodeURIComponent(message);

        // Отправляем запрос к Telegram Bot API
        const response = await fetch(
          `https://api.telegram.org/bot${botToken}/sendMessage`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              chat_id: chatId,
              text: message,
              parse_mode: "Markdown",
              disable_web_page_preview: true,
            }),
          }
        );

        const result = await response.json();

        if (result.ok) {
          // Успешная отправка
          showNotification(
            "Заявка успешно отправлена! Мы свяжемся с вами в ближайшее время.",
            "success"
          );

          // Очищаем форму
          form.reset();

          // Сбрасываем стили всех полей
          formInputs.forEach((input) => {
            input.style.borderColor = "";
            input.style.backgroundColor = "";
          });

          // Сбрасываем счетчик символов
          if (charCounter) {
            charCounter.textContent = "0/500";
            charCounter.classList.remove("limit-reached");
          }

          // Отправка в Google Analytics или другие системы
          if (typeof gtag !== "undefined") {
            gtag("event", "form_submit", {
              event_category: "contact",
              event_label: "contact_form",
            });
          }

          // Дополнительно: можно сохранить в localStorage как резерв
          try {
            const submissions = JSON.parse(
              localStorage.getItem("form_submissions") || "[]"
            );
            submissions.push({
              ...data,
              sentToTelegram: true,
              telegramResponse: result,
              date: new Date().toISOString(),
            });
            localStorage.setItem(
              "form_submissions",
              JSON.stringify(submissions.slice(-10))
            ); // Храним последние 10
          } catch (storageError) {
            console.warn("Не удалось сохранить в localStorage:", storageError);
          }
        } else {
          // Ошибка отправки в Telegram
          console.error("Ошибка Telegram API:", result);

          // Пробуем альтернативный метод (GET запрос)
          try {
            const fallbackResponse = await fetch(
              `https://api.telegram.org/bot${botToken}/sendMessage?chat_id=${chatId}&text=${encodedMessage}&parse_mode=Markdown`
            );
            const fallbackResult = await fallbackResponse.json();

            if (fallbackResult.ok) {
              showNotification(
                "Заявка отправлена! Спасибо за обращение.",
                "success"
              );
              form.reset();
            } else {
              throw new Error("Fallback тоже не сработал");
            }
          } catch (fallbackError) {
            // Сохраняем в localStorage как запасной вариант
            try {
              const pendingSubmissions = JSON.parse(
                localStorage.getItem("pending_form_submissions") || "[]"
              );
              pendingSubmissions.push({
                ...data,
                date: new Date().toISOString(),
              });
              localStorage.setItem(
                "pending_form_submissions",
                JSON.stringify(pendingSubmissions)
              );

              showNotification(
                "Заявка сохранена. Мы свяжемся с вами позже.",
                "warning"
              );
              form.reset();
            } catch (localError) {
              showNotification(
                "Произошла ошибка при отправке. Пожалуйста, попробуйте позже или свяжитесь с нами по телефону.",
                "error"
              );
            }
          }
        }
      } catch (error) {
        console.error("Ошибка при отправке формы:", error);
        showNotification(
          "Ошибка соединения. Пожалуйста, проверьте интернет и попробуйте еще раз.",
          "error"
        );
      } finally {
        // Снимаем индикатор загрузки
        formSubmit.classList.remove("loading");
        formSubmit.disabled = false;
      }
    });
  }

  // Функция показа уведомлений
  function showNotification(message, type = "info") {
    // Создаем элемент уведомления
    const notification = document.createElement("div");
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
      <div class="notification-content">
        <span class="notification-text">${message}</span>
        <button class="notification-close">×</button>
      </div>
    `;

    // Стили для уведомления
    notification.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      background: ${
        type === "success"
          ? "#10b981"
          : type === "error"
          ? "#ef4444"
          : type === "warning"
          ? "#f59e0b"
          : "#3b82f6"
      };
      color: white;
      padding: 16px 24px;
      border-radius: 12px;
      box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
      z-index: 9999;
      animation: slideIn 0.3s ease;
      max-width: 400px;
    `;

    document.body.appendChild(notification);

    // Закрытие уведомления
    const closeBtn = notification.querySelector(".notification-close");
    closeBtn.addEventListener("click", () => {
      notification.style.animation = "slideOut 0.3s ease";
      setTimeout(() => notification.remove(), 300);
    });

    // Автоматическое закрытие через 5 секунд
    setTimeout(() => {
      if (notification.parentNode) {
        notification.style.animation = "slideOut 0.3s ease";
        setTimeout(() => notification.remove(), 300);
      }
    }, 5000);
  }

  // Добавляем CSS анимации для уведомлений
  const style = document.createElement("style");
  style.textContent = `
    @keyframes slideIn {
      from {
        transform: translateX(100%);
        opacity: 0;
      }
      to {
        transform: translateX(0);
        opacity: 1;
      }
    }
    
    @keyframes slideOut {
      from {
        transform: translateX(0);
        opacity: 1;
      }
      to {
        transform: translateX(100%);
        opacity: 0;
      }
    }
    
    .notification-content {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
    }
    
    .notification-text {
      flex: 1;
      font-size: 14px;
      line-height: 1.5;
    }
    
    .notification-close {
      background: none;
      border: none;
      color: white;
      font-size: 20px;
      cursor: pointer;
      opacity: 0.8;
      transition: opacity 0.3s ease;
      padding: 0;
      width: 24px;
      height: 24px;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 50%;
      flex-shrink: 0;
    }
    
    .notification-close:hover {
      opacity: 1;
      background: rgba(255, 255, 255, 0.1);
    }
    
    /* Стиль для индикатора загрузки */
    .form-submit.loading {
      position: relative;
      color: transparent;
    }
    
    .form-submit.loading::after {
      content: '';
      position: absolute;
      width: 20px;
      height: 20px;
      border: 2px solid rgba(255, 255, 255, 0.3);
      border-radius: 50%;
      border-top-color: white;
      animation: spin 0.8s linear infinite;
    }
    
    @keyframes spin {
      to { transform: rotate(360deg); }
    }
  `;
  document.head.appendChild(style);

  // Функция для периодической проверки и отправки сохраненных заявок
  function checkAndSendPendingSubmissions() {
    try {
      const pendingSubmissions = JSON.parse(
        localStorage.getItem("pending_form_submissions") || "[]"
      );

      if (pendingSubmissions.length > 0) {
        console.log(
          `Найдено ${pendingSubmissions.length} сохраненных заявок для отправки`
        );
        // Здесь можно добавить логику повторной отправки
        // Например, при следующей успешной отправке формы
      }
    } catch (error) {
      console.warn("Ошибка при проверке сохраненных заявок:", error);
    }
  }

  // Проверяем сохраненные заявки при загрузке страницы
  checkAndSendPendingSubmissions();
});
