# Notes App

## Overview
The Notes App is a modern note-taking application built with **Next.js 15** and **Supabase**. It allows users to create, edit, organize, and manage notes seamlessly in the browser. The app provides a simple interface to capture ideas quickly while maintaining a robust backend for authentication, storage, and real-time syncing.

The main goal of the application is to offer a lightweight but powerful workspace where users can:
- Create new notes with titles and rich content.
- Organize notes by status or category.
- Edit and update notes in real time.
- Access their data securely from anywhere.

---

## Technologies and Tools

### Core Frameworks
- **Next.js 15**: React framework for building server-rendered applications with powerful features like server actions, app directory routing, and optimized data fetching.
- **Supabase**: Backend-as-a-service providing PostgreSQL database, authentication, and real-time subscriptions.

### Additional Tools and Libraries
- **React**: UI library for building interactive components.
- **Supabase JS Client**: For connecting to Supabase database and auth services.
- **Tailwind CSS** : Utility-first CSS framework for styling.
- **BlockNote Editor** : Rich text editor for creating and formatting note content.
- **ShadCN UI** : Accessible, composable React components for building UI.

---

## How It Works

### Core Features
1. **User Authentication**  
   - Supabase authentication manages signup, login, and session persistence.  
   - Auth helpers in Next.js ensure both client and server components handle secure data access.

2. **Notes Management**  
   - Notes are stored in a Supabase PostgreSQL table with fields like `id`, `title`, `content`, `status`, and `created_at`.  
   - Users can create, update, and delete notes directly from the UI.  
   - Notes are automatically sorted by creation date for easy access.

3. **Editor Integration**  
   - The editor component provides a clean interface to write and edit note content.  
   - Content is saved to Supabase as structured data or HTML/JSON depending on the editor’s configuration.

4. **Real-Time Sync**  
   - Supabase real-time subscriptions ensure that note updates are reflected instantly across open sessions.  
   - No manual refreshing is required to see the latest changes.

5. **Routing and Navigation**  
   - Next.js App Router (`app/` directory) is used for clean and organized routes.  
   - Example routes:
     - `/login` – authentication page  
     - `/notes` – list of all notes  
     - `/notes/[id]` – view or edit a single note

6. **UI/UX Enhancements**  
   - Sidebar navigation for quick access to note categories or statuses.  
   - Tabs or filters to display notes by status (e.g., active, archived, completed).  
   - Responsive layout for desktop and mobile devices.

---
## Getting Started

### Clone the repository
```bash
git clone https://github.com/yourusername/notes-app.git
cd notes-app
```
## Install dependencies
```bash
npm install
```
## Set environment variables in .env.local
```
NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
```
## Run the development server
```bash
npm run dev
```
Open the app

Go to http://localhost:3000 in your browser.
