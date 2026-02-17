<?php
session_start();
ini_set('display_errors', 0);
error_reporting(E_ALL);

include './connect.php';
//
try {
    $username = filter_input(INPUT_POST, 'username', FILTER_SANITIZE_SPECIAL_CHARS);
    $password = filter_input(INPUT_POST, 'password', FILTER_SANITIZE_SPECIAL_CHARS);

    if (empty($username) || empty($password)) {
        die("Invalid Fields");
    }

    $passCheckStmt = $dbh->prepare("SELECT username, password_hash FROM dashboard_users WHERE username = ?");
    $passCheckStmt->execute([$username]);

    $userRecord = $passCheckStmt->fetch(PDO::FETCH_ASSOC);

    if ($userRecord) {
        if (password_verify($password, $userRecord['password_hash'])) {
            $_SESSION['user_id'] = $username;
            $_SESSION['last_activity'] = time();
            echo "VALID";
        } else {
            echo "INVALID";
        }
    } else {
        echo "INVALID";
    }
} catch (exception $e) {
    die("ERR: " . $e->getMessage());
}
