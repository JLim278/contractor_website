<?php
include "../authentication/auth.php";
include '../authentication/connect.php';

try {
    $imageStmt = $dbh->prepare("SELECT id, file_name, image_data FROM portfolio_images ORDER BY date_added DESC");
    $imageStmt->execute();

    $images = $imageStmt->fetchAll(PDO::FETCH_ASSOC);

    // Encoding image data Base 64
    foreach ($images as &$image) {
        $image['image_data'] = base64_encode($image['image_data']);
    }

    echo json_encode($images);
} catch (PDOException $e) {
    echo $e->getMessage();
}
