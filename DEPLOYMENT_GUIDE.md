# TICOSO Website & CMS — cPanel Plug-and-Play Hosting Guide

This project is now **100% pre-configured for cPanel Node.js Selector**. All production code has been pre-compiled into `dist/` and a root startup wrapper `app.js` has been added so that even non-technical hosters can deploy it without running SSH commands.

---

## Quick cPanel Setup Instructions (5 Simple Steps)

### 1. Upload Project ZIP
- In **cPanel File Manager**, upload the project ZIP file to your server (e.g. `/home/username/ticoso_app` or root folder).
- Extract the ZIP file inside that directory.

### 2. Open cPanel "Setup Node.js App"
- Go to **cPanel** -> **Software** -> **Setup Node.js App**.
- Click **Create Application**.

### 3. Fill in the Exact Application Settings
Use these exact fields in the form:

| Setting Field | Value |
| :--- | :--- |
| **Node.js Version** | `20.x` (or `18.x`) |
| **Application Mode** | `Production` |
| **Application Root** | `ticoso_app` *(or folder name where files were unzipped)* |
| **Application URL** | Select your primary domain / URL |
| **Application Startup File** | `app.js` |

### 4. Set Environment Variables (Under Application Settings)
Add these two Environment Variables in the cPanel Node.js App screen:
- `PORT` = `3000`
- `NODE_ENV` = `production`

### 5. Start / Run the Application
- Click **Run NPM Install** in cPanel (if node_modules were excluded).
- Click **Restart Application**.
- Open your domain URL in the browser!

---

## Why Was the Screen White Previously?

1. **Missing Build Artifacts**: Unzipping raw source code on cPanel without pre-built `dist/` files left Node unable to serve the frontend.
2. **Startup File Path Mismatch**: cPanel's Phusion Passenger manager expects a root-level `.js` entry file (`app.js`).
3. **Apache MIME & Routing Fallbacks**: Missing `.htaccess` rewrite rules caused 404s on browser reloads.

---

## What Has Been Fixed in This ZIP Package?

- ✅ **Pre-Built Production Bundle**: `dist/` contains pre-compiled React assets and bundled CommonJS server (`dist/server.cjs`).
- ✅ **Root Entry File (`app.js`)**: Created a failsafe root startup wrapper so cPanel Node.js Selector detects and boots the server automatically.
- ✅ **Apache `.htaccess`**: Added URL rewrite rules and MIME type definitions for SPA route fallbacks.
- ✅ **Package Configuration**: Added `"main": "app.js"` inside `package.json`.
