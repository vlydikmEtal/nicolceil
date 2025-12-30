<?php
header('Content-Type: application/json');

$token = "8243468888:AAEz09TiY0ZqHdw-83pY_N2PXRb5aoD34Vs";
$chat_id = "630220792";

// Получаем JSON данные из POST
$data = json_decode(file_get_contents('php://input'), true);

// Формируем сообщение
$message = "🆕 Новый расчет:\n";
$message .= "Телефон: " . ($data['contact']['phone'] ?? 'не указан') . "\n";
$message .= "Помещения: " . implode(', ', array_column($data['rooms'] ?? [], 'name')) . "\n";
$message .= "Материал: " . ($data['materials'][0] ?? 'не выбран') . "\n";
$message .= "Освещение: " . implode(', ', $data['lighting'] ?? []) . "\n";
$message .= "Итоговая цена: " . ($data['final_price'] ?? 'не рассчитана') . "\n";
$message .= "Время: " . date('d.m.Y H:i:s') . "\n";
$message .= "Страница: " . ($data['page'] ?? 'не указана');

// Отправка в Telegram
$ch = curl_init("https://api.telegram.org/bot$token/sendMessage");
curl_setopt($ch, CURLOPT_POST, true);
curl_setopt($ch, CURLOPT_POSTFIELDS, http_build_query([
    'chat_id' => $chat_id,
    'text' => $message
]));
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
$response = curl_exec($ch);
curl_close($ch);

// Возвращаем результат фронтенду
echo json_encode([
    'status' => 'ok',
    'telegram_response' => $response
]);
