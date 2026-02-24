<?php
// Configuração
header('Content-Type: application/json');

// --- SEGURANÇA: DEFINA SUA SENHA AQUI ---
// No GitHub, remova a senha e configure via enviroment variable ou altere localmente após o clone
$senha_admin = ""; // <--- INSIRA UMA SENHA FORTE AQUI (NÃO ENVIE PARA O GITHUB COM SENHA)
// ----------------------------------------

$response = ['success' => false, 'message' => ''];

// 1. Verifica se foi enviado via POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    $response['message'] = 'Método inválido.';
    echo json_encode($response);
    exit;
}

// 2. Verifica a senha
if (!isset($_POST['password']) || $_POST['password'] !== $senha_admin) {
    $response['message'] = 'Senha incorreta. Acesso negado.';
    echo json_encode($response);
    exit;
}

$upload_dir = './'; // Pasta atual (public_html)
$success_count = 0;

// 3. Processa o Checklist
if (isset($_FILES['checklist']) && $_FILES['checklist']['error'] === UPLOAD_ERR_OK) {
    $fileTmpPath = $_FILES['checklist']['tmp_name'];
    $fileType = $_FILES['checklist']['type'];
    
    // Verifica se é PDF
    if ($fileType === 'application/pdf') {
        if(move_uploaded_file($fileTmpPath, $upload_dir . 'checklist.pdf')) {
            $success_count++;
        }
    }
}

// 4. Processa a Cartilha
if (isset($_FILES['cartilha']) && $_FILES['cartilha']['error'] === UPLOAD_ERR_OK) {
    $fileTmpPath = $_FILES['cartilha']['tmp_name'];
    $fileType = $_FILES['cartilha']['type'];

    // Verifica se é PDF
    if ($fileType === 'application/pdf') {
        if(move_uploaded_file($fileTmpPath, $upload_dir . 'cartilha.pdf')) {
            $success_count++;
        }
    }
}

// 5. Retorna o resultado
if ($success_count > 0) {
    $response['success'] = true;
    $response['message'] = "Sucesso! $success_count arquivo(s) atualizado(s).";
} else {
    if (empty($_FILES['checklist']['name']) && empty($_FILES['cartilha']['name'])) {
        $response['message'] = "Nenhum arquivo foi selecionado.";
    } else {
        $response['message'] = "Erro ao salvar. Verifique se são arquivos PDF.";
    }
}

echo json_encode($response);
?>