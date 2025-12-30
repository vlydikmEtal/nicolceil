document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("tgForm");
  const question = document.getElementById("tgQuestion");
  const charCounter = document.getElementById("tgCharCounter");
  const phoneInput = document.getElementById("tgPhone");
  const modal = document.getElementById("successModal");
  const closeModal = document.getElementById("closeModal");

  question.addEventListener("input", () => {
    charCounter.textContent = `${question.value.length}/500`;
  });

  // Маска для телефона (формат: (XX) XXX-XX-XX)
 phoneInput.addEventListener("input", (e) => {
  let val = e.target.value.replace(/\D/g, ""); // оставляем только цифры
  if (val.length > 9) val = val.slice(0, 9);

  let formatted = "";

  if (val.length > 0) formatted += "(" + val.substring(0, 2);
  if (val.length > 2) formatted += ") " + val.substring(2, 5);
  if (val.length > 5) formatted += "-" + val.substring(5, 7);
  if (val.length > 7) formatted += "-" + val.substring(7, 9);

  e.target.value = formatted;
});

  closeModal.addEventListener("click", () => {
    modal.style.display = "none";
  });

  window.addEventListener("click", (e) => {
    if (e.target == modal) modal.style.display = "none";
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = document.getElementById("tgName").value.trim();
    const phone = phoneInput.value.replace(/\D/g, ""); // только цифры для отправки
    const questionText = question.value.trim();

    if (!name || phone.length !== 9 || !questionText) {
      alert("Пожалуйста, заполните все поля корректно");
      return;
    }

    const botToken = "8243468888:AAEz09TiY0ZqHdw-83pY_N2PXRb5aoD34Vs";
    const chatId = "630220792";

    const message = `
🆕 Новая заявка связаться

Имя: ${name}
Телефон: +375${phone}
Вопрос: ${questionText}
Время: ${new Date().toLocaleString("ru-RU")}
    `;

    try {
      const response = await fetch(
        `https://api.telegram.org/bot${botToken}/sendMessage`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ chat_id: chatId, text: message }),
        }
      );

      const result = await response.json();

      if (result.ok) {
        modal.style.display = "block";
        form.reset();
        charCounter.textContent = "0/500";
      } else {
        alert(
          "Ошибка при отправке: " + (result.description || "Неизвестная ошибка")
        );
      }
    } catch (err) {
      console.error(err);
      alert("Ошибка сети. Попробуйте позже.");
    }
  });
});
