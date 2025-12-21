<?php
require_once "./db/db_connect.php";

$data = json_decode(file_get_contents("php://input"), true);

$email = trim($data["email"]);
$senha = trim($data["senha"]);

if (empty($email) || empty($senha)) {
    echo json_encode(["status" => "error", "message" => "Preencha todos os campos."]);
    exit;
}

$sql = "SELECT * FROM usuarios WHERE email = ?";
$stmt = $conn->prepare($sql);
$stmt->bind_param("s", $email);
$stmt->execute();
$result = $stmt->get_result();

if ($result->num_rows === 1) {
    $user = $result->fetch_assoc();

    if (password_verify($senha, $user["senha"])) {
        session_start();
        $_SESSION["user_id"] = $user["id"];
        $_SESSION["user_nome"] = $user["nome"];
        $_SESSION["user_email"] = $user["email"];

        echo json_encode([
            "status" => "success",
            "message" => "Login realizado com sucesso!",
            "user" => [
                "id" => $user["id"],
                "nome" => $user["nome"],
                "email" => $user["email"]
            ]
        ]);
    } else {
        echo json_encode(["status" => "error", "message" => "Senha incorreta."]);
    }
} else {
    echo json_encode(["status" => "error", "message" => "Usuário não encontrado."]);
}

$stmt->close();
$conn->close();
?>
