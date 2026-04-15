# Professional Portfolio Site - Gounou Marc Daniel

A highly customized, dynamic portfolio built with the Ventix HTML Template, powered by a Node.js backend and Supabase for database and authentication.

## 🚀 Features
- **Modern One-Page Layout**: Smooth scroll and glassmorphism design.
- **Dynamic Content**: Projects and Blog posts are fetched in real-time from a Supabase PostgreSQL database.
- **Admin Dashboard**: Secure management interface to add, edit, or delete projects and posts.
- **Image Hosting**: Integrated Supabase Storage for automatic image uploading.
- **Authentication**: Custom login/signup system with admin-only dashboard access.
- **Responsive Design**: Fully optimized for mobile, tablet, and desktop.

## 🛠️ Technology Stack
- **Frontend**: HTML5, CSS3, JavaScript, Bootstrap 5, jQuery.
- **Backend API**: Node.js, Express.js.
- **Database**: Supabase (PostgreSQL).
- **Authentication**: Supabase Auth.
- **File Storage**: Supabase Storage Buckets.

## 📂 Project Structure
- `/Ventix v1.0/souce/`: The frontend application files.
- `/portfolio-api-v2/`: The Node.js Express server handling database operations and image uploads.
- `/portfolio-api-v2/.env`: Configuration for Supabase keys (excluded from Git).

## ⚙️ Installation & Setup

### 1. Backend Setup
1. Navigate to `/portfolio-api-v2`.
2. Install dependencies: `npm install`.
3. Create a `.env` file with your Supabase credentials:
   ```env
   SUPABASE_URL=your_supabase_url
   SUPABASE_ANON_KEY=your_anon_key
   SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
   PORT=4000
   ADMIN_EMAIL=your_admin_email
   ```
4. Start the server: `node server.js`.

### 2. Frontend Setup
1. Navigate to `/Ventix v1.0/souce`.
2. Serve the files using any static server (e.g., `npx serve -l 3001 .`).
3. Access the site at `http://localhost:3001`.

## 📜 License
Private - All Rights Reserved.
