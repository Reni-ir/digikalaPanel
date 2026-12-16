<?php
require_once __DIR__ . "/../../config/cors.php";
require_once __DIR__ . "/../../config/database.php";
require_once __DIR__ . "/../../helpers/request.php";

$data = getJsonInput();
$action = $_GET ['action'] ?? '';

switch ($action) {
    case 'ordersummery' :
        orderSummery($pdo);
        break;
    default :
        http_response_code(404);
        echo json_encode([
            "success" => false
        ]);
        break;

}


function orderSummery($pdo)
{
    session_start();

    if(!isset($_SESSION['user_id'])){
        http_response_code(401);
        echo json_encode([
            "message" => "user is not found"
        ]);
        return;
    };

    $stmt = $pdo->prepare(
        "SELECT
        SUM(CASE WHEN status IN ('pending', 'processing', 'shipped') THEN 1 ELSE 0 END) AS current_orders,
        SUM(CASE WHEN status = 'delivered' THEN 1 ELSE 0 END) AS delivered_orders,
        SUM(CASE WHEN status = 'returned' THEN 1 ELSE 0 END) AS returned_orders
    FROM orders
    WHERE user_id = :userId
 "
    );
$stmt->execute([
    "userId" => $_SESSION['user_id']
]);

$orderSummery = $stmt -> fetch(PDO::FETCH_ASSOC);


    echo json_encode([
        [
            "id" => "current",
            "title" => "جاری",
            "value" => (int) ($orderSummery['current_orders'] ?? 0)
        ],
        [
            "id" => "delivered",
            "title" => "تحویل شده",
            "value" => (int) ($orderSummery['delivered_orders'] ?? 0)
        ],
        [
            "id" => "returned",
            "title" => "مرجوع شده",
            "value" => (int) ($orderSummery['returned_orders'] ?? 0)
        ]
    ], JSON_UNESCAPED_UNICODE);



}