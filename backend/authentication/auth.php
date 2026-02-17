<?php
$timeout = 1200; //20 min timeout

session_start([
    'cookie_secure' => true,
    'cookie_httponly' => true,
    'cookie_samesite' => 'strict'
]);

if (!isset($_SESSION['user_id']) || isTimeout($timeout)) {
    session_unset();
    session_destroy();
    denyAccess(401);
    redirectToLongin();
    exit;
} else {
    $_SESSION['last_activity'] = time();
}

// Check if session timed out
function isTimeout($timeoutTime) {
    return (time() - $_SESSION['last_activity'] > $timeoutTime);
}

// Deny access
function denyAccess($code) {
    http_response_code($code);
}

// Redirect user to login page
function redirectToLongin() {
    header('Location:/RockbusterContracting/dashboard/src/login.php');
}