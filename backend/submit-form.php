<?php
include "./authentication/connect.php";

// Disable error display for production
ini_set('display_errors', 0);
error_reporting(E_ALL);

// Submit form data to the database for contact information and message
try {
    $json_data = file_get_contents('php://input');
    $data = json_decode($json_data);
    $fname = $data->firstName;
    $lname = $data->lastName;
    $email = $data->email;
    $phone = $data->phone;
    $address = $data->address;
    $subject = $data->subject;
    $message = $data->message;

    // Validate email
    if (empty($email)) {
        echo "Email is required";
        exit;
    }

    $check_exists = "SELECT email FROM `contact_data` WHERE email = ?;";
    $run_check_exists = $dbh->prepare($check_exists);
    $args = [$email];
    $run_check_exists->execute($args);

    // if the email is already in db
    if ($run_check_exists->fetch()) {
        $update_info = "UPDATE `contact_data` SET ";
        $updates = [];
        $update_args = [];

        if (!empty($fname)) {
            $updates[] = "`first_name` = ?";
            $update_args[] = $fname;
        }
        if (!empty($lname)) {
            $updates[] = "`last_name` = ?";
            $update_args[] = $lname;
        }
        if (!empty($phone)) {
            $updates[] = "`phone` = ?";
            $update_args[] = $phone;
        }
        if (!empty($address)) {
            $updates[] = "`address` = ?";
            $update_args[] = $address;
        }
        if (!empty($subject)) {
            $updates[] = "`subject` = ?";
            $update_args[] = $subject;
        }

        if (!empty($updates)) {
            try {
                $update_info = "UPDATE `contact_data` SET " . implode(", ", $updates) . ", `message` = ? WHERE email = ?";
                $update_args[] = $message;
                $update_args[] = $email;
                $run_update = $dbh->prepare($update_info);
                $run_update->execute($update_args);
                echo "Your information has been updated, you will receive a response in 3-5 business days";
            } catch (PDOException $e) {
                error_log("Contact form update error: " . $e->getMessage());
                echo "Unable to update your information. Please try again later.";
            }
        }
    } else { // if we need to add info
        $add_info = "INSERT INTO contact_data (email";
        $values = "?";
        $args = [$email];
        $fields = [];

        if (!empty($fname)) {
            $fields[] = "first_name";
            $values .= ", ?";
            $args[] = $fname;
        }
        if (!empty($lname)) {
            $fields[] = "last_name";
            $values .= ", ?";
            $args[] = $lname;
        }
        if (!empty($phone)) {
            $fields[] = "phone";
            $values .= ", ?";
            $args[] = $phone;
        }
        if (!empty($address)) {
            $fields[] = "address";
            $values .= ", ?";
            $args[] = $address;
        }
        if (!empty($subject)) {
            $fields[] = "subject";
            $values .= ", ?";
            $args[] = $subject;
        }
        if (!empty($message)) {
            $fields[] = "message";
            $values .= ", ?";
            $args[] = $message;
        }

        if (!empty($fields)) {
            $add_info .= ", " . implode(", ", $fields) . ") VALUES (" . $values . ")";

            try {
                $run_insert = $dbh->prepare($add_info);
                $run_insert->execute($args);
                echo "Your information has been submitted, you will receive a response in 3-5 business days";
            } catch (PDOException $e) {
                error_log("Contact form insert error: " . $e->getMessage());
                echo "Unable to submit your information. Please try again later.";
            }
        }
    }
} catch (Exception $e) {
    error_log("Contact form error: " . $e->getMessage());
    echo "An error occurred. Please try again later.";
}