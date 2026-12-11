<?php
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
$number = $_POST['number'] ?? null;

if ($number !== null) {
    file_put_contents("test.txt", $number);
}
echo "<pre>";
print_r($number);
echo "</pre>";

