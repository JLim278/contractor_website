-- ============================================================
-- Rockbuster Contracting - Database Schema
-- ============================================================
-- This file contains the database structure for the website
-- Run this to set up your database from scratch
-- 
-- Usage:
--   1. Create a new database: CREATE DATABASE rockbuster_contracting;
--   2. Import this file: mysql -u root -p rockbuster_contracting < schema.sql
-- ============================================================

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

-- ============================================================
-- Table: contact_data
-- Purpose: Stores customer contact form submissions
-- ============================================================

CREATE TABLE `contact_data` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `email` varchar(100) NOT NULL,
  `first_name` varchar(100) NOT NULL,
  `last_name` varchar(100) NOT NULL,
  `phone` varchar(100) NOT NULL,
  `address` varchar(255) NOT NULL,
  `subject` varchar(255) NOT NULL,
  `message` varchar(255) NOT NULL,
  `date_added` datetime NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id`),
  KEY `email` (`email`),
  KEY `date_added` (`date_added`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- Sample data (for testing only - replace with real data)
INSERT INTO `contact_data` (`email`, `first_name`, `last_name`, `phone`, `address`, `subject`, `message`) VALUES
('test@example.com', 'John', 'Doe', '+1 555 123 4567', '123 Test Street', 'Test Inquiry', 'This is a test message for development purposes.');

-- ============================================================
-- Table: dashboard_users
-- Purpose: Stores admin user credentials for dashboard access
-- ============================================================

CREATE TABLE `dashboard_users` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `username` varchar(255) NOT NULL,
  `password_hash` varchar(255) NOT NULL,
  `date_added` datetime NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `username` (`username`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- Default admin user
-- Username: admin
-- Password: changeme123 (CHANGE THIS IMMEDIATELY AFTER SETUP!)
-- To generate a new password hash, run in terminal:
--   php -r "echo password_hash('your_new_password', PASSWORD_DEFAULT);"
INSERT INTO `dashboard_users` (`username`, `password_hash`) VALUES
('admin', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi');

-- ============================================================
-- Table: portfolio_images
-- Purpose: Stores project images for the portfolio gallery
-- ============================================================

CREATE TABLE `portfolio_images` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `file_name` varchar(255) NOT NULL,
  `image_data` LONGBLOB NOT NULL,
  `date_added` datetime NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id`),
  KEY `date_added` (`date_added`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- Note: Portfolio images are uploaded through the admin dashboard
-- No sample data needed here

-- ============================================================
-- Table: reviews
-- Purpose: Stores customer reviews (from Google Places API and manual entries)
-- ============================================================

CREATE TABLE `reviews` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `author_name` varchar(255) NOT NULL,
  `author_UUID` varchar(255) NOT NULL,
  `rating` int(11) NOT NULL CHECK (`rating` BETWEEN 1 AND 5),
  `text` varchar(255) NOT NULL,
  `date` datetime NOT NULL,
  `source` varchar(100) DEFAULT 'google',
  `selected` tinyint(1) NOT NULL DEFAULT 0,
  `deleted` tinyint(1) NOT NULL DEFAULT 0,
  PRIMARY KEY (`id`),
  UNIQUE KEY `author_UUID` (`author_UUID`),
  KEY `selected` (`selected`),
  KEY `deleted` (`deleted`),
  KEY `rating` (`rating`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- Sample review (for testing only)
INSERT INTO `reviews` (`author_name`, `author_UUID`, `rating`, `text`, `date`, `source`, `selected`, `deleted`) VALUES
('Test Reviewer', 'test-uuid-12345', 5, 'This is a sample 5-star review for testing the review system. Great work!', NOW(), 'google', 0, 0);

-- ============================================================
-- Setup Complete!
-- ============================================================
-- Next steps:
-- 1. Update backend/authentication/connect.php with your database credentials
-- 2. Change the default admin password
-- 3. Configure your Google Places API key in .env
-- 4. Test the contact form and dashboard
-- ============================================================

COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;