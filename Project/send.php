<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *'); 

$json_data = file_get_contents('php://input');
$data = json_decode($json_data, true);

if (empty($data['name']) || empty(data['phone'])) {
    http_response_code(400); 
    echo json_encode(['status' => 'error', 'message' => 'Недостаточно данных (нет имени или телефона).']);
    exit;
}


$to = "andreykababich@gmail.com"; 

$subject = "Новая заявка с сайта Kyiv-доставка";

$message = "Новая заявка через модальное окно:\n\n";
$message .= "Имя: " . htmlspecialchars($data['name']) . "\n";
$message .= "Телефон: " . htmlspecialchars($data['phone']) . "\n";


$headers = "From: no-reply@ВАШ_ДОМЕН.com"; // <<< --- ЗАМІНІТЬ НА РЕАЛЬНИЙ ДОМЕН САЙТУ
$headers .= "MIME-Version: 1.0\r\n";
$headers .= "Content-Type: text/plain; charset=utf-8\r\n";


if (mail($to, $subject, $message, $headers)) {

    echo json_encode(['status' => 'success', 'message' => 'Письмо отправлено']);
} else {

    http_response_code(500); 
    echo json_encode(['status' => 'error', 'message' => 'Ошибка отправки почты сервером.']);
}
?>