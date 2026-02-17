<?php
include "../authentication/auth.php";
include "../authentication/connect.php";

try {
    $getStmt = $dbh->prepare("SELECT * FROM contact_data");
    $getStmt->execute();
    $contactData = $getStmt->fetchAll(PDO::FETCH_ASSOC);

    echo json_encode($contactData);
} catch (PDOException $e) {
    echo "Error: " . $e->getMessage();
}
