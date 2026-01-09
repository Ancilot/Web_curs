<?php
require_once '../cors.php';
require_once '../db.php';

try {
    $stmt = $pdo->query("SELECT * FROM contacts ORDER BY created_at DESC");
    $data = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    // Убедимся, что все поля существуют
    $result = [];
    foreach ($data as $row) {
        $result[] = [
            'id' => $row['id'] ?? 0,
            'name' => $row['name'] ?? '',
            'phone' => $row['phone'] ?? '',
            'email' => $row['email'] ?? '',
            'message' => $row['message'] ?? '',
            'is_read' => isset($row['is_read']) ? (bool)$row['is_read'] : false,
            'created_at' => $row['created_at'] ?? date('Y-m-d H:i:s')
        ];
    }
    
    echo json_encode($result);
    
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode([
        'error' => 'Database error',
        'message' => $e->getMessage()
    ]);
}
?>