<?php
// api.php - Gerenciador Completo (Editando Locais)
error_reporting(0);
ini_set('display_errors', 0);
header('Content-Type: application/json; charset=utf-8');

$DB_FILE = 'database.json';
$MSG_FILE = 'messages.json';
$LOC_FILE = 'locations.json';
$UPLOAD_DIR = 'uploads/';

if (!is_dir($UPLOAD_DIR)) { @mkdir($UPLOAD_DIR, 0755, true); }
if (!file_exists($DB_FILE)) { @file_put_contents($DB_FILE, '[]'); }
if (!file_exists($MSG_FILE)) { @file_put_contents($MSG_FILE, '[]'); }
if (!file_exists($LOC_FILE)) { @file_put_contents($LOC_FILE, '[]'); }

$method = $_SERVER['REQUEST_METHOD'];
$response = ['success' => false, 'message' => ''];

if ($method === 'GET') {
    $type = $_GET['type'] ?? 'files';
    if ($type === 'messages') { echo @file_get_contents($MSG_FILE) ?: '[]'; } 
    elseif ($type === 'locations') { echo @file_get_contents($LOC_FILE) ?: '[]'; }
    else { echo @file_get_contents($DB_FILE) ?: '[]'; }
    exit;
}

if ($method === 'POST') {
    $action = $_POST['action'] ?? 'upload';

    // 1. SALVAR LOCAL (NOVO)
    if ($action === 'save_location') {
        $novoLocal = [
            'id' => uniqid(),
            'nome' => $_POST['nome'],
            'categoria' => $_POST['categoria'],
            'cidade' => $_POST['cidade'] ?? '',
            'responsavel' => $_POST['responsavel'] ?? '',
            'whatsapp' => $_POST['whatsapp'] ?? '',
            'link_mapa' => $_POST['link_mapa']
        ];
        $locais = json_decode(@file_get_contents($LOC_FILE), true) ?? [];
        array_unshift($locais, $novoLocal);
        file_put_contents($LOC_FILE, json_encode($locais, JSON_PRETTY_PRINT));
        $response['success'] = true;
        $response['message'] = 'Cadastrado!';
    }

    // 2. EDITAR LOCAL (NOVO!)
    elseif ($action === 'edit_location') {
        $id = $_POST['id'];
        $locais = json_decode(@file_get_contents($LOC_FILE), true) ?? [];
        $found = false;

        foreach ($locais as &$l) {
            if ($l['id'] === $id) {
                $l['nome'] = $_POST['nome'];
                $l['categoria'] = $_POST['categoria'];
                $l['cidade'] = $_POST['cidade'];
                $l['responsavel'] = $_POST['responsavel'];
                $l['whatsapp'] = $_POST['whatsapp'];
                $l['link_mapa'] = $_POST['link_mapa'];
                $found = true;
                break;
            }
        }
        
        if ($found) {
            file_put_contents($LOC_FILE, json_encode($locais, JSON_PRETTY_PRINT));
            $response['success'] = true;
            $response['message'] = 'Local atualizado com sucesso!';
        } else {
            $response['message'] = 'Local não encontrado.';
        }
    }

    // 3. APAGAR LOCAL
    elseif ($action === 'delete_location') {
        $id = $_POST['id'];
        $locais = json_decode(@file_get_contents($LOC_FILE), true) ?? [];
        $novaLista = array_filter($locais, function($l) use ($id) { return $l['id'] !== $id; });
        file_put_contents($LOC_FILE, json_encode(array_values($novaLista), JSON_PRETTY_PRINT));
        $response['success'] = true;
    }

    // 4. SALVAR MENSAGEM
    elseif ($action === 'save_message') {
        $novaMsg = [
            'id' => uniqid(),
            'nome' => $_POST['nome'],
            'whatsapp' => $_POST['whatsapp'],
            'duvida' => $_POST['duvida'],
            'data' => date('d/m/Y H:i')
        ];
        $msgs = json_decode(@file_get_contents($MSG_FILE), true) ?? [];
        array_unshift($msgs, $novaMsg);
        file_put_contents($MSG_FILE, json_encode($msgs, JSON_PRETTY_PRINT));
        $response['success'] = true;
    }

    // 5. APAGAR MENSAGEM
    elseif ($action === 'delete_message') {
        $id = $_POST['id'];
        $msgs = json_decode(@file_get_contents($MSG_FILE), true) ?? [];
        $novaLista = array_filter($msgs, function($m) use ($id) { return $m['id'] !== $id; });
        file_put_contents($MSG_FILE, json_encode(array_values($novaLista), JSON_PRETTY_PRINT));
        $response['success'] = true;
    }

    // 6. UPLOAD ARQUIVO
    elseif ($action === 'upload') {
        if (isset($_FILES['arquivo']) && $_FILES['arquivo']['error'] === UPLOAD_ERR_OK) {
            $fileName = time() . '_' . basename($_FILES['arquivo']['name']);
            if (move_uploaded_file($_FILES['arquivo']['tmp_name'], $UPLOAD_DIR . $fileName)) {
                $db = json_decode(@file_get_contents($DB_FILE), true) ?? [];
                array_unshift($db, [
                    'id' => uniqid(),
                    'titulo' => $_POST['titulo'],
                    'descricao' => $_POST['descricao'],
                    'arquivo' => $fileName,
                    'caminho' => $UPLOAD_DIR . $fileName,
                    'tipo' => strtolower(pathinfo($fileName, PATHINFO_EXTENSION)),
                    'data' => date('d/m/Y')
                ]);
                file_put_contents($DB_FILE, json_encode($db, JSON_PRETTY_PRINT));
                $response['success'] = true;
                $response['message'] = 'Upload OK!';
            }
        }
    }

    // 7. DELETAR ARQUIVO
    elseif ($action === 'delete') {
        $id = $_POST['id'];
        $db = json_decode(@file_get_contents($DB_FILE), true) ?? [];
        $novoDb = [];
        foreach ($db as $item) {
            if ($item['id'] === $id) { @unlink($item['caminho']); } else { $novoDb[] = $item; }
        }
        file_put_contents($DB_FILE, json_encode($novoDb, JSON_PRETTY_PRINT));
        $response['success'] = true;
    }

    echo json_encode($response);
    exit;
}
?>