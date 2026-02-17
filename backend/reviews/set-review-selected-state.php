<?php
include "../authentication/auth.php";
include '../authentication/connect.php';

// POST
$authorUUID = filter_input(INPUT_POST, 'authorUUID', FILTER_SANITIZE_STRING);
$reviewSelectedState = filter_input(INPUT_POST, 'selected', FILTER_SANITIZE_STRING);

$reviewSelectedState = ($reviewSelectedState === "true") ? 1 : 0;

if (!isset($authorUUID) || !isset($reviewSelectedState)) {
    die("Invalid Parameters");
}

try {
    $stmt = $dbh->prepare("UPDATE reviews SET selected=? WHERE author_UUID=?");
    $stmt->execute([$reviewSelectedState, $authorUUID]);

    echo "OK";
} catch (Exception $e) {
    echo $e->getMessage();
}
