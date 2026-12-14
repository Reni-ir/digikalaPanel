<?php
require_once __DIR__ . "/../../config/cors.php";
require_once __DIR__ . "/../../config/database.php";
require_once __DIR__ . "/../../helpers/request.php";
$data = getJsonInput();
$action = $_GET['action'] ?? '';

switch($action){
    case 'getphone':
        getPhone($pdo , $data);
        break;

    case 'login':
        login($pdo,$data);
        break;

    case ('checkauth'):
        checkAuth();
        break;

    default:
        http_response_code(404);
        echo json_encode([
            'success' => false
        ]);
        break;
}

function getPhone ($pdo , $data) {
    $number = $data['number'] ?? "";

    $stmt = $pdo->prepare(
        "SELECT * FROM users WHERE phone = :phone OR email = :email  LIMIT 1"
    );

    $stmt->execute([
        "phone" => $number ,
        "email" => $number
    ]);

    $user = $stmt->fetch();

    echo json_encode([
        "success" => $user !== false
    ]);

}

function login ($pdo , $data) {
    $number = $data["number"]?? "";
    $pass = $data["pass"] ?? "";
    $stmt = $pdo->prepare(
        "SELECT id, phone, password_hash FROM users WHERE phone = :phone  LIMIT 1"
    );

    $stmt->execute([
        "phone" => $number
    ]);

    $user = $stmt -> fetch();

    if ($user && password_verify($pass, $user['password_hash'])){
        session_start();
        session_regenerate_id(true);

        $_SESSION['user_id'] = $user['id'];

        echo json_encode([
            "success" => true
        ]);

    }else {
        http_response_code(401);
        echo json_encode([
            "success" => false ,
            "message" => "رمز عبور اشتباه میباشد "
        ]);
    }

}

function checkAuth () {
    session_start();

    if(!isset($_SESSION['user_id'])) {
        http_response_code(401);

        echo json_encode([
            "success" => false
        ]);

        return;

    }
    echo json_encode([
        "success" => true
    ]);
}






