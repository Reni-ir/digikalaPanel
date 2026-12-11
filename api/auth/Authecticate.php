<?php
require_once __DIR__ . "/../../config/cors.php";
require_once __DIR__ . "/../../config/database.php";
require_once __DIR__ . "/../../helpers/request.php";

$data = getJsonInput();
$number = $data["number"]?? "";
$pass = $data["pass"] ?? "";

$stmt = $pdo->prepare(
    "SELECT phone, password_hash FROM users WHERE phone = :phone LIMIT 1"
);

$stmt->execute([
    "phone" => $number
]);

$user = $stmt -> fetch();

if ($user && password_verify($pass, $user['password_hash'])){
    session_start();
    session_regenerate_id(true);

    $_SESSION['user_phone'] = $user['phone'];

    echo json_encode([
        "success" => true
    ]);

}else {
    echo json_encode([
        "success" => false ,
        "message" => "رمز عبور اشتباه میباشد "
    ]);
}

