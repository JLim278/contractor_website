<?php
require_once '../authentication/auth.php';  
require_once '../authentication/connect.php';

$data = json_decode(file_get_contents('php://input'), true);
$imageId = $data['id'];

try {
    // Prepare DELETE query
    $stmt = $dbh->prepare("DELETE FROM portfolio_images WHERE id = :id");
    $stmt->bindParam(':id', $imageId, PDO::PARAM_INT);
    $stmt->execute();

    // Check if the image was deleted
    if ($stmt->rowCount() > 0) {
        echo json_encode(['success' => true]);
    } else {
        echo json_encode(['success' => false, 'message' => 'Image not found or already deleted']);
    }
} catch (PDOException $e) {
    echo json_encode(['success' => false, 'message' => $e->getMessage()]);
}
