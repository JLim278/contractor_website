# Rockbuster Contracting - Business Website & Admin Dashboard

A full-stack PHP website for a contracting business featuring a public-facing website and a secure admin dashboard for managing customer inquiries, portfolio images, and reviews.

![home](screenshots/rockbuster_homepage.png)
![services](screenshots/rockbuster_services.png)
![faq](screenshots/rockbuster_faq.png)
![contact](screenshots/rockbuster_contact.png)

## 🌟 Features

### Public Website
- **Contact Form** - Customers can submit inquiries with their contact information
- **Portfolio Gallery** - Showcase completed projects with uploaded images
- **Customer Reviews** - Display featured Google reviews
- **Responsive Design** - Mobile-friendly interface

### Admin Dashboard
- **📥 Inbox** - View and manage all contact form submissions
- **🖼️ Portfolio Manager** - Upload, view, and delete project images with drag-and-drop support
- **⭐ Review Manager** - Sync Google Places reviews and select which ones to feature
- **🔒 Secure Authentication** - Session-based login with password hashing

## 🛠️ Tech Stack

**Frontend:**
- HTML5, CSS3
- JavaScript

**Backend:**
- PHP 7.4+
- MySQL/MariaDB
- PDO (Prepared statements for SQL injection prevention)

**APIs:**
- Google Places API (Review synchronization)

## 📋 Prerequisites

- **PHP** 7.4 or higher
- **MySQL** 5.7+ or MariaDB 10.3+
- **Web Server** (Apache or Nginx)
- **Google Places API Key** ([Get one here](https://console.cloud.google.com/))

## 📁 Project Structure

```
contractor_website/
├── backend/
│   ├── authentication/
│   │   ├── auth.php              # Session authentication middleware
│   │   ├── connect.php           # Database connection
│   │   └── login.php             # Login handler
│   ├── contact/
│   │   └── fetch-contact-forms.php   # Retrieve contact submissions
│   ├── portfolio/
│   │   ├── upload_image.php      # Image upload handler
│   │   ├── get_images.php        # Retrieve all images
│   │   └── delete_image.php      # Delete image handler
│   ├── reviews/
│   │   ├── fetch-reviews.php     # Retrieve reviews
│   │   ├── set-review-selected-state.php  # Toggle review featured status
│   │   └── update-reviews.php    # Sync Google Places reviews
│   └── submit_form.php           # Contact form submission handler
├── dashboard/
│   ├── src/
│   │   ├── login.php             # Admin login page
│   │   ├── inbox.php             # Contact form inbox
│   │   ├── portfolio.php         # Portfolio management
│   │   └── reviews.php           # Review management
│   └── static/
│       ├── scripts/              # Dashboard JavaScript modules
│       └── styles/               # Dashboard CSS
├── website/
│   ├── (public website files)
│   └── static/
│       ├── scripts/              # Frontend JavaScript
│       └── styles/               # Frontend CSS
├── database/
│   └── schema.sql                # Database structure
├── data/                         # Local data storage (gitignored)
├── .env.example                  # Environment variables template
├── .gitignore                    # Git ignore rules
└── README.md                     # This file
```

## 📖 Usage

### Admin Dashboard Access

1. Navigate to `/dashboard/src/login.php`
2. Login with your credentials (default: `admin` / `changeme123`)
3. Access the following features:

**📥 Inbox:**
- View all customer contact form submissions
- Click on any message to read full details
- Messages are displayed with name, email, and timestamp

**🖼️ Portfolio:**
- Drag and drop images or click to upload
- Images are automatically compressed before upload
- Click any image to view full size or delete
- All images are stored in the database as BLOBs

**⭐ Reviews:**
- Click "Pull Reviews" to sync latest reviews from Google Places
- Click on any review card to toggle its "featured" status
- Featured reviews (highlighted) appear on the public website

### Customer Contact Flow

1. Customer visits `/website/contact.php`
2. Fills out contact form with:
   - First and last name
   - Email address
   - Phone number
   - Address (optional)
   - Subject
   - Message
3. Form data is validated and saved to database
4. Admin can view submission in dashboard inbox

## 🔒 Security Features

- **Password Hashing** - Uses `password_hash()` with bcrypt
- **Prepared Statements** - All database queries use PDO prepared statements to prevent SQL injection
- **Session Management** - 20-minute timeout with secure cookie settings
- **Input Sanitization** - All user inputs are sanitized before processing
- **Authentication Middleware** - `auth.php` protects all dashboard pages

## 🔧 Configuration

### Google Places API Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing
3. Enable "Places API"
4. Create credentials (API Key)
5. Add the key to your `.env` file or `backend/reviews/update-reviews.php`

### Session Timeout

Default timeout is 20 minutes. To change, edit `backend/authentication/auth.php`:
```php
$timeout = 1200; // Change to desired seconds (e.g., 3600 for 1 hour)
```

**Disclaimer:** This project is for educational and portfolio purposes. Ensure proper security measures (HTTPS, rate limiting, CSRF tokens, etc.) before deploying to production.