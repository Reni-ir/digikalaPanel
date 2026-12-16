<?php
require_once __DIR__ . "/../../config/cors.php";
require_once __DIR__ . "/../../config/database.php";
require_once __DIR__ . "/../../helpers/request.php";

$data = getJsonInput();
$action = $_GET['action'] ?? '';

switch($action){
    case 'getprofile' :
        getProfile($pdo);
        break;

    default:
        http_response_code(404);
        echo json_encode(["success" => false]);
        break;

}

function getProfile($pdo)
{
    session_start();
    if(!isset($_SESSION['user_id'])){
        http_response_code(401 );
        echo json_encode([
            "success" => false
        ]);
        return;
    };

    $userId = $_SESSION['user_id'];
    $stmt = $pdo->prepare(
        "SELECT CONCAT(first_name,' ',last_name) AS fullname , phone  FROM users WHERE users.id = :id LIMIT 1"
    );

    $stmt->execute([
        "id" => $userId
    ]);

    $user = $stmt -> fetch();






    echo json_encode($user);
}