<?php
include '../authentication/connect.php';

try {
    $fetchStmt = $dbh->prepare("SELECT * FROM reviews");
    $fetchStmt->execute();
    $reviews = $fetchStmt->fetchAll(PDO::FETCH_ASSOC);

    echo json_encode($reviews);
} catch (Exception $e) {
    echo $e->getMessage();
}
