# श्री मानस पीठ (Shri Manas Peeth) - Website & Admin Panel

A complete, professional, responsive website and dynamic admin panel for **Shri Manas Peeth** (श्री रामानन्दाचार्य मानसपीठ, खजुरीताल, मैहर, म.प्र.), a respected Hindu religious and spiritual organization dedicated to Sanatan Dharma, Vedic culture, Gau Seva, and Shrimad Bhagwat Katha discourses by **Pujya Jagadguru Ramlalacharya Ji Maharaj**.

---

## 1. Technology Stack

- **Frontend:** Next.js 14 (React.js), JavaScript (No TypeScript), HTML5, CSS Modules / Pure CSS, Pure SVG vector icons (Zero Emojis).
- **Backend:** Node.js, Express.js.
- **Database:** MySQL with `mysql2` connection pool (UTF-8 Devanagari Hindi support).
- **Image & Document Uploads:** Multer (images to `uploads/images/`, PDFs to `uploads/documents/`).
- **Admin Authentication:** Express Session with `bcryptjs` password hashing.
- **YouTube Video Integration:** YouTube embedded player with automated single-playing state (stopping any playing video when another begins).
- **SEO & Performance:** Server-rendered Next.js pages, individual event URLs, JSON-LD `schema.org/Event` structured data, dynamic XML sitemap (`/sitemap.xml`), and `robots.txt`.
- **Deployment Compatibility:** Compatible with Localhost and Hostinger Node.js hosting.

---

## 2. Directory Structure

```
ManasPeeth/
│
├── frontend/                     # Next.js Frontend Application
│   ├── app/                      # App Router Pages
│   │   ├── layout.js             # Root Layout with SEO, Header, Marquee & Footer
│   │   ├── page.js               # Homepage with 13 dynamic sections
│   │   ├── about/page.js         # हमारे बारे में (About Us)
│   │   ├── maharaj/page.js       # पूज्य महाराज श्री (Our Maharaj)
│   │   ├── bhagwat-katha/page.js # श्रीमद्भागवत कथा (Bhagwat Katha 7-day schedule)
│   │   ├── events/page.js        # आगामी कार्यक्रम (Events list with filters)
│   │   ├── events/[slug]/page.js # Individual SEO Event page + JSON-LD
│   │   ├── notifications/page.js # सूचना एवं समाचार (Notifications & PDFs)
│   │   ├── gallery/page.js       # कथा एवं गतिविधियाँ (Photo Gallery with Lightbox)
│   │   ├── videos/page.js        # वीडियो सत्संग (YouTube videos with single-play)
│   │   ├── seva/page.js          # सेवा एवं सहयोग (Seva requirements & volunteer form)
│   │   ├── donate/page.js        # दान करें (Bank transfer, UPI ID, QR code)
│   │   ├── contact/page.js       # संपर्क करें (Contact form, Maihar MP address)
│   │   ├── admin/                # Complete Admin CMS Panel
│   │   │   ├── login/page.js     # Admin Login (/admin/login)
│   │   │   ├── dashboard/page.js # Admin Dashboard (/admin/dashboard)
│   │   │   ├── events/page.js    # Event CRUD & Posters
│   │   │   ├── notifications/    # Notifications & Marquee manager
│   │   │   ├── gallery/page.js   # Photo uploads & Categories
│   │   │   ├── videos/page.js    # YouTube video manager
│   │   │   ├── hero-banners/     # Homepage banner manager
│   │   │   ├── pages/page.js     # CMS page content editor
│   │   │   ├── seva/page.js      # Seva & volunteer manager
│   │   │   ├── donation/page.js  # Bank, UPI & QR updater with audit log
│   │   │   ├── messages/page.js  # Contact messages reader
│   │   │   ├── settings/page.js  # Site metadata & social links
│   │   │   ├── activity-logs/    # Admin audit trail viewer
│   │   │   └── change-password/  # Password changer
│   │   ├── sitemap.js            # Dynamic XML sitemap
│   │   └── robots.js             # Robots.txt
│   ├── components/               # Header, Footer, Icons.js, LanguageContext, etc.
│   ├── public/images/            # Logos, banners, Krishna art, crowd photos
│   ├── styles/globals.css        # Saffron, Maroon, Gold temple theme styles
│   └── package.json
│
├── backend/                      # Express.js REST API Server
│   ├── config/database.js        # MySQL connection pool
│   ├── middleware/auth.js        # Session authentication guard & audit logger
│   ├── middleware/upload.js      # Multer file upload handler
│   ├── controllers/              # 12 REST API Controllers
│   ├── routes/                   # Modular API Routes
│   ├── uploads/                  # Uploaded images & document storage
│   ├── server.js                 # Standalone Express Server
│   └── package.json
│
├── database/
│   └── schema.sql                # Complete 16-table MySQL schema with seed data
│
├── server.js                     # Unified server for single-process deployment
├── start-dev.js                  # Concurrent dev launcher for localhost
├── .env.example                  # Environment configuration template
└── README.md
```

---

## 3. Database Architecture (16 Tables)

The `database/schema.sql` creates the database `shri_manas_peeth` with UTF-8 Unicode Devanagari support:

1. `admins` - Superadmin and editor accounts with bcrypt hashes.
2. `site_settings` - Organization names, phone numbers, email, address, logo, social links.
3. `pages` - CMS page titles, subtitles, and HTML contents.
4. `hero_banners` - Homepage carousel banners and call-to-actions.
5. `events` - Bhagwat Katha schedules, venues, timings, Google Maps links.
6. `event_images` - Multiple gallery photographs associated with an event.
7. `notifications` - Announcements, marquee scrolling flags, priorities, PDFs.
8. `gallery_categories` - Photo album categories.
9. `gallery_images` - Real photographs, captions, featured flags, display orders.
10. `youtube_videos` - 18 authentic videos from `@shrimanaspeeth` channel.
11. `donation_settings` - Bank account number, IFSC code, UPI ID, QR code.
12. `donation_settings_history` - Audit log for all bank/UPI changes with timestamps & IP.
13. `seva_requirements` - Gau Seva, Annadan, Gurukul initiatives with target & raised amounts.
14. `volunteer_requests` - Public volunteer applications and status tracking.
15. `contact_messages` - Visitor inquiries and contact form submissions.
16. `admin_activity_logs` - Complete audit trail of all administrative actions.

---

## 4. Localhost Installation Guide

### Prerequisites
- Node.js (v18.x or higher)
- npm (v9.x or higher)
- MySQL Server (v8.x or MariaDB)

### Step 1: Database Setup
1. Log in to MySQL CLI or phpMyAdmin:
   ```bash
   mysql -u root -p
   ```
2. Import `database/schema.sql`:
   ```bash
   mysql -u root -p < database/schema.sql
   ```

### Step 2: Configure Environment
Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```
Ensure database credentials in `.env` match your local MySQL configuration:
```env
DB_HOST=127.0.0.1
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=shri_manas_peeth
SESSION_SECRET=shri_manas_peeth_secret_key_2026
PORT=3000
```

### Step 3: Install Dependencies
```bash
# In backend
cd backend && npm install

# In frontend
cd ../frontend && npm install
cd ..
```

### Step 4: Run Application on Localhost

#### Option A: Unified Server (Recommended - single port 3000)
```bash
npm run build
node server.js
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

#### Option B: Concurrent Development Mode (with hot-reload)
```bash
npm run dev
```
- Frontend: [http://localhost:3000](http://localhost:3000)
- Backend API: [http://localhost:5000](http://localhost:5000)

---

## 5. Admin Panel & Default Login

- **Admin Login URL:** `http://localhost:3000/admin/login`
- **Default Username:** `admin`
- **Default Password:** `admin123`

You can change this password at any time from **डैशबोर्ड → पासवर्ड बदलें (Change Password)**.

---

## 6. Hostinger Node.js Deployment Guide

### Deployment via Hostinger hPanel

1. **Database Setup in Hostinger:**
   - Go to Hostinger **Databases → MySQL Databases**.
   - Create a new database, e.g. `u123456_manaspeeth`, user, and password.
   - Open **phpMyAdmin** from hPanel and click **Import**.
   - Upload and import `database/schema.sql`.

2. **Upload Files:**
   - Upload the project files to `public_html` (or your subdomain directory).
   - Ensure the folder structure (`frontend`, `backend`, `database`, `server.js`, `package.json`) is intact.

3. **Configure Environment Variables:**
   - In your `.env` file on Hostinger, enter the Hostinger database details:
     ```env
     DB_HOST=localhost
     DB_USER=u123456_dbuser
     DB_PASSWORD=your_hostinger_db_password
     DB_NAME=u123456_manaspeeth
     NODE_ENV=production
     PORT=3000
     SESSION_SECRET=a_strong_random_secret_string
     ```

4. **Setup Node.js Application in Hostinger:**
   - Go to **Node.js** in hPanel.
   - Set **Node.js Version:** `18.x` or `20.x`.
   - Set **Application Root:** `/` (or root where `server.js` resides).
   - Set **Application Startup File:** `server.js`.
   - Run `npm install` for both `backend` and `frontend`.
   - Run `cd frontend && npm run build`.
   - Click **Restart Application**.

The website is now live on your custom domain!

---

## 7. Official Contact & Social Details Seeded

- **Organization:** श्री रामानन्दाचार्य मानसपीठ (Shri Ramanandacharya Manaspeeth)
- **Address:** श्री रामानन्दाचार्य मानसपीठ खजुरीताल, मैहर (म.प्र.) भारत
- **Phones:** +91 96912 90133, +91 99813 96782, +91 88781 01990
- **Email:** `jagadgurushriramanandacharya@gmail.com`
- **YouTube:** [https://www.youtube.com/@shrimanaspeeth](https://www.youtube.com/@shrimanaspeeth)
- **Facebook:** [https://www.facebook.com/Khajuritaal?mibextid=ZbWKwL](https://www.facebook.com/Khajuritaal?mibextid=ZbWKwL)
- **Instagram:** [https://www.instagram.com/shri_manas_peeth](https://www.instagram.com/shri_manas_peeth)
