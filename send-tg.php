<?php
header('Content-Type: application/json');

$token = "8243468888:AAEz09TiY0ZqHdw-83pY_N2PXRb5aoD34Vs";
$chat_id = "630220792";

// Получаем JSON данные
$data = json_decode(file_get_contents('php://input'), true);

// Проверяем обязательные поля
$name = trim($data['contact']['name'] ?? '');
$phone = trim($data['contact']['phone'] ?? '');
$question = trim($data['question'] ?? '');

if (!$name || !$phone || !$question) {
    echo json_encode(['status' => 'error', 'message' => 'Заполните все поля']);
    exit;
}

// Формируем сообщение
$message = "🆕 Новая заявка с сайта:\n";
$message .= "Имя: $name\n";
$message .= "Телефон: +375$phone\n";
$message .= "Вопрос: $question\n";
$message .= "Страница: " . ($data['page'] ?? 'не указана') . "\n";

// Отправка в Telegram
$ch = curl_init("https://api.telegram.org/bot$token/sendMessage");
curl_setopt($ch, CURLOPT_POST, true);
curl_setopt($ch, CURLOPT_POSTFIELDS, http_build_query([
    'chat_id' => $chat_id,
    'text' => $message
]));
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
$response = curl_exec($ch);
$httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
curl_close($ch);

// Возвращаем результат фронтенду
if ($httpCode == 200) {
    echo json_encode(['status' => 'ok']);
} else {
    echo json_encode(['status' => 'error', 'message' => "Ошибка отправки. Код: $httpCode"]);
}