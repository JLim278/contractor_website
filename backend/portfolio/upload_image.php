<?php
require_once '../authentication/auth.php';
require_once '../authentication/connect.php';

try {
    $fileTmpPath = $_FILES['file']['tmp_name'];
    $fileName = $_FILES['file']['name'];
    $imageData = file_get_contents($fileTmpPath);

    $uploadStmt = $dbh->prepare("INSERT INTO portfolio_images (file_name, image_data) VALUES (?, ?)");
    $uploadStmt->execute([$fileName,$imageData]);

    echo "OK";
} catch (PDOException $e) {
    echo $e->getMessage();
}