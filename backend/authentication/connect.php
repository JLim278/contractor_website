<?php
try {
    $dbh = new PDO(
        "mysql:host=localhost;dbname=your_database_name",
        "your_database_user",
        "your_database_password"
    );
} catch (Exception $e) {
    die("ERROR: Couldn't connect. {$e->getMessage()}");
}
