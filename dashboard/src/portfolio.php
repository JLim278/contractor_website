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
    <link rel="stylesheet" href="../static/styles/pages/portfolio.css">
    <script src="https://cdn.jsdelivr.net/npm/compressorjs@1.1.0/dist/compressor.min.js"></script>
    <script type="module" src="../static/scripts/portfolio-handler.js"></script>
    <title>Portfolio</title>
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

            <div class="primary-content">
                <div id="portfolio-grid">
                    <div id="upload-card">
                        <i class="fa-solid fa-image"></i>
                    </div>

                </div>
            </div>
            <!-- Modal for enlarged image -->
            <div id="image-modal" class="modal">
                <span id="close-modal" class="close">&times;</span>
                <img id="modal-image" class="modal-content" />
                <div id="image-caption"></div>
                <button id="delete-image" class="delete-button">Delete</button>
            </div>
        </div>
    </div>
</body>

</html>