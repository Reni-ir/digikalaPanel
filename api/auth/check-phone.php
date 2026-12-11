<?php

require_once __DIR__ . "/../../config/cors.php";
require_once __DIR__ . "/../../config/database.php";
require_once __DIR__ . "/../../helpers/request.php";
$data= getJsonInput();
$number = $data['number'] ?? "";

$stmt = $pdo->prepare(
    "SELECT * FROM users WHERE phone = :phone LIMIT 1"
);

$stmt->execute([
    "phone" => $number
]);

$user = $stmt->fetch();

echo json_encode([
    "success" => $user !== false
]);