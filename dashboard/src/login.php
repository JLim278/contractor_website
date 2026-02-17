<?php

?>

<!doctype html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport"
        content="width=device-width, user-scalable=no, initial-scale=1.0, maximum-scale=1.0, minimum-scale=1.0">
    <meta http-equiv="X-UA-Compatible" content="ie=edge">
    <link rel="stylesheet" href="../static/styles/global.css">
    <link rel="stylesheet" href="../static/styles/pages/login.css">
    <script src="../static/scripts/login-manager.js"></script>
    <title>Login</title>
</head>

<body>
    <div class="login-container">
        <div class="login-pane pane">
            <h1>Login</h1>
            <form id="login-form">
                <input id="username" placeholder="Username" required>
                <input id="password" placeholder="password" required>
                <button class="primary" type="submit">Login</button>
            </form>
        </div>
    </div>
</body>

</html>