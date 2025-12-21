<?php
$host = "localhost";
$user = "root";     // ajuste para seu user
$pass = "";         // ajuste para sua senha
$db   = "mundorosa"; // ajuste para o nome do banco

$conn = new mysqli($host, $user, $pass, $db);

if ($conn->connect_error) {
    die("Erro de conexão: " . $conn->connect_error);
}
?>
