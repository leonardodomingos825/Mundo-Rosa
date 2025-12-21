<?php
require_once "../db/db_connect.php";

header("Content-Type: application/json; charset=UTF-8");

$data = json_decode(file_get_contents("php://input"), true);

if (!$data) {
    echo json_encode(["status" => "error", "message" => "Requisição inválida."]);
    exit;
}

$nome     = trim($data["nome"] ?? "");
$email    = trim($data["email"] ?? "");
$senha    = trim($data["senha"] ?? "");
$confirma = trim($data["confirmarSenha"] ?? "");

// Verificações básicas
if (empty($nome) || empty($email) || empty($senha) || empty($confirma)) {
    echo json_encode(["status" => "error", "message" => "Preencha todos os campos."]);
    exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    echo json_encode(["status" => "error", "message" => "Email inválido."]);
    exit;
}

if ($senha !== $confirma) {
    echo json_encode(["status" => "error", "message" => "As senhas não coincidem."]);
    exit;
}

// Verificar se já existe usuário com este email
$check = $conn->prepare("SELECT id FROM usuarios WHERE email = ?");
$check->bind_param("s", $email);
$check->execute();
$check->store_result();

if ($check->num_rows > 0) {
    echo json_encode(["status" => "error", "message" => "Já existe uma conta com este email."]);
    $check->close();
    $conn->close();
    exit;
}
$check->close();

// Criptografar senha e salvar
$senhaHash = password_hash($senha, PASSWORD_DEFAULT);

$sql = "INSERT INTO usuarios (nome, email, senha) VALUES (?, ?, ?)";
$stmt = $conn->prepare($sql);
$stmt->bind_param("sss", $nome, $email, $senhaHash);

if ($stmt->execute()) {
    echo json_encode(["status" => "success", "message" => "Conta criada com sucesso!"]);
} else {
    echo json_encode(["status" => "error", "message" => "Erro ao criar conta: " . $stmt->error]);
}

$stmt->close();
$conn->close();
