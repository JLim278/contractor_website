<?php
require_once '../../backend/authentication/auth.php'
?>

<!doctype html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport"
        content="width=device-width, user-scalable=no, initial-scale=1.0, maximum-scale=1.0, minimum-scale=1.0">
    <meta http-equiv="X-UA-Compatible" content="ie=edge">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css">
    <link rel="stylesheet" href="../static/styles/global.css">
    <link rel="stylesheet" href="../static/styles/pages/inbox.css">
    <script type="module" src="../static/scripts/inbox-handler.js"></script>
    <title>Inbox - Rockbuster Contracting Dashboard</title>
</head>

<body>
    <div class="page-wrapper">
        <div class="header pane">
            <h3>Rockbuster Contracting</h3>
        </div>

        <div class="container">
            <div class="side-panel pane">
                <a href="./inbox.php"><i class="fa fa-inbox"></i> Inbox</a>
                <a href="./portfolio.php"><i class="fa-solid fa-image"></i> Portfolio</a>
                <a href="./reviews.php"><i class="fa-solid fa-star"></i> Reviews</a>
            </div>

            <div id="inbox-grid" class="primary-content">
                <!-- Contact forms will be loaded here by JavaScript -->
            </div>

            <div id="inspector" class="inspector pane">
                <!-- Selected message details will appear here -->
            </div>
        </div>
    </div>
</body>

</html>