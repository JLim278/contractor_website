<?php

include '../../backend/authentication/auth.php';
include '../authentication/connect.php';

ini_set('display_errors', 0);
error_reporting(E_ALL);

// Loading api key from .env
$USEDEMOKEY = True;
$apiKey = ($USEDEMOKEY ? '...key...' : getenv("GOOGLE_API_KEY"));

$placeId = 'ChIJ5xOorcHTAk0RlZ_9c0gPprQ';
$url = "https://maps.googleapis.com/maps/api/place/details/json?place_id=$placeId&fields=reviews,rating,user_ratings_total&key=$apiKey";

function getReviews($url)
{
    $cr = curl_init();
    curl_setopt($cr, CURLOPT_URL, $url);
    curl_setopt($cr, CURLOPT_RETURNTRANSFER, true);

    $response  = curl_exec($cr);
    if (curl_errno($cr)) {
        $error_msg = curl_error($cr);
        curl_close($cr);
        echo "Curl error: $error_msg";
        die("Curl error: $error_msg");
    }
    curl_close($cr);

    return $response;
}

function updateDatabase($jsonData, $dbh)
{
    // Get existing google reviews from database
    $getUUIDsStmt = $dbh->prepare("SELECT author_UUID FROM reviews WHERE source='google' AND deleted IS FALSE");
    $getUUIDsStmt->execute();
    $existingUUIDs = $getUUIDsStmt->fetchAll(PDO::FETCH_ASSOC);

    $liveReviewUUIDs = [];

    // Adding reviews to database
    foreach ($jsonData['result']['reviews'] as $review) {
        $reviewAuthor = $review['author_name'];
        $reviewUUID = $review['author_url']; // using url as UUID because they are unique
        $reviewRating = $review['rating'];
        $reviewText = $review['text'];
        $reviewDate = $review['time'];

        $liveReviewUUIDs[] = $reviewUUID;

        $getReviewStmt = $dbh->prepare("SELECT id FROM reviews WHERE author_UUID=?");
        $getReviewStmt->execute([$reviewUUID]);
        $reviewIds = $getReviewStmt->fetchAll(PDO::FETCH_ASSOC);

        if ($reviewIds) {
            // Update existing entry
            $actionStmt = $dbh->prepare("UPDATE reviews SET author_name=?, author_UUID=?, rating=?, text=?, date=? WHERE author_UUID=? AND source='google'");
        } else {
            // Insert new entry
            $actionStmt = $dbh->prepare("INSERT INTO reviews (author_name,  author_UUID, rating, text, source, date) VALUES (?, ?, ?, ?, ?, ?)");
        }

        $actionStmt->execute([$reviewAuthor, $reviewUUID, $reviewRating, $reviewText, 'google', date('Y-m-d H:i:s', $reviewDate)]);
    }

    // Soft delete old reviews
    //TODO CRITICAL logic is messed up :(
    $reviewsToDelete = array_diff($liveReviewUUIDs, $existingUUIDs);
    if (!empty($reviewsToDelete)) {
        // TODO soft delete
        echo "Tried to delete stuff";
        echo print_r($reviewsToDelete);
    }
}

try {
    $reviewData = json_decode(getReviews($url), true);
    updateDatabase($reviewData, $dbh);
} catch (exception $e) {
    echo $e->getMessage();
}
