# How to Run Your Food Ordering System

This guide will help you set up and run all components of your food ordering system.

## System Overview

Your project consists of:
1. **Backend API** (PHP) - Handles database operations
2. **Admin Management Panel** (React/Vite) - For administrators
3. **Customer Side Ordering** (React/Vite) - For customers to place orders
4. **Vendor Side Dashboard** (React/Vite) - For vendors to manage orders
5. **Queue Display** (React/Vite) - For displaying order queue
6. **MySQL Database** - Stores all data

---

## Prerequisites

Before running the project, ensure you have:

- ✅ **XAMPP** installed (Apache + MySQL + PHP)
- ✅ **Node.js** (v16 or higher) and **npm** installed
- ✅ A web browser (Chrome, Firefox, Edge, etc.)

---

## Step 1: Start XAMPP Services

1. Open **XAMPP Control Panel**
2. Start **Apache** server (click "Start" button)
3. Start **MySQL** server (click "Start" button)
4. Verify both services are running (should show green status)

---

## Step 2: Set Up the Database

### Option A: Using phpMyAdmin (Recommended)

1. Open your browser and go to: `http://localhost/phpmyadmin`
2. Click on **"SQL"** tab at the top
3. Copy and paste the contents of `database_setup.sql` file
4. Click **"Go"** to execute
5. Verify the database `food_ordering` was created with tables and sample data

### Option B: Using MySQL Command Line

```bash
# Navigate to your XAMPP MySQL bin directory
cd C:\xampp\mysql\bin

# Login to MySQL
mysql -u root -p

# When prompted for password, press Enter (default is no password)

# Run the setup script
source d:/htdocs/database_setup.sql
```

### Verify Database Setup

1. In phpMyAdmin, click on `food_ordering` database
2. You should see these tables:
   - `stalls`
   - `products`
   - `orders`
   - `order_items`
   - `profits`
3. Click on each table to verify sample data was inserted

---

## Step 3: Configure Apache for Your Project

**IMPORTANT**: You need to configure Apache to serve files from `d:/htdocs` directory.

### Option A: Update Apache DocumentRoot (Recommended)

1. Open XAMPP Control Panel
2. Click "Config" button next to Apache
3. Select "httpd.conf"
4. Find the line: `DocumentRoot "C:/xampp/htdocs"`
5. Change it to: `DocumentRoot "d:/htdocs"`
6. Find the line: `<Directory "C:/xampp/htdocs">`
7. Change it to: `<Directory "d:/htdocs">`
8. Save the file
9. Restart Apache in XAMPP Control Panel

### Option B: Create a Virtual Host

Alternatively, you can set up a virtual host. See XAMPP documentation for details.

### Verify Backend API

After configuring Apache:

**Test the API:**
1. Open browser and go to: `http://localhost/api/get_menu.php`
2. You should see JSON data with products from different stalls
3. If you see an error, check:
   - Apache DocumentRoot is set to `d:/htdocs`
   - MySQL is running in XAMPP
   - Database `food_ordering` exists
   - `api/config.php` has correct database credentials

---

## Step 6: Install and Run Frontend Applications

You need to install dependencies and run each frontend application separately. Each will run on a different port.

### 4.1 Admin Management Panel

**Status**: ✅ Dependencies already installed

```bash
# Navigate to Admin Management directory
cd "d:/htdocs/Admin Management"

# Start development server
npm run dev
```

**Access at:** `http://localhost:5173` (or the port shown in terminal)

**Note**: If dependencies are not installed, run `npm install` first.

---

### 4.2 Customer Side Ordering

**Status**: ✅ Dependencies already installed

Open a **NEW terminal window** and run:

```bash
# Navigate to Customer side ordering directory
cd "d:/htdocs/Customer side ordering"

# Start development server
npm run dev
```

**Access at:** `http://localhost:5174` (or the port shown in terminal)

**Note**: If dependencies are not installed, run `npm install` first.

---

### 4.3 Vendor Side Dashboard

**Status**: ✅ Dependencies already installed

Open a **NEW terminal window** and run:

```bash
# Navigate to Vendor side dashboard directory
cd "d:/htdocs/Vendor side dashboard"

# Start development server
npm run dev
```

**Access at:** `http://localhost:5175` (or the port shown in terminal)

**Note**: If dependencies are not installed, run `npm install` first.

---

### 4.4 Queue Display

**Status**: ⚠️ Dependencies need to be installed

Open a **NEW terminal window** and run:

```bash
# Navigate to Queue Display directory
cd "d:/htdocs/Queue Display"

# Install dependencies (REQUIRED - first time)
npm install

# Start development server
npm run dev
```

**Access at:** `http://localhost:5176` (or the port shown in terminal)

---

## Step 7: Access Your Applications

Once all services are running, you can access:

| Application | URL | Purpose |
|------------|-----|---------|
| **Admin Panel** | http://localhost:5173 | Manage stalls, vendors, products, view reports |
| **Customer Ordering** | http://localhost:5174 | Browse menu, place orders |
| **Vendor Dashboard** | http://localhost:5175 | View and manage orders for specific vendor |
| **Queue Display** | http://localhost:5176 | Display order queue on monitor |
| **phpMyAdmin** | http://localhost/phpmyadmin | Database management |
| **XAMPP Dashboard** | http://localhost/dashboard | XAMPP info and tools |

---

## Quick Start Commands Summary

**Current Status (Most apps already have dependencies installed):**

```bash
# Terminal 1 - Admin Management (dependencies already installed)
cd "d:/htdocs/Admin Management"
npm run dev

# Terminal 2 - Customer Ordering (dependencies already installed)
cd "d:/htdocs/Customer side ordering"
npm run dev

# Terminal 3 - Vendor Dashboard (dependencies already installed)
cd "d:/htdocs/Vendor side dashboard"
npm run dev

# Terminal 4 - Queue Display (NEEDS npm install first)
cd "d:/htdocs/Queue Display"
npm install
npm run dev
```

**For fresh installations (if node_modules folder doesn't exist):**

Run `npm install` before `npm run dev` in each directory.

---

## Troubleshooting

### Port Already in Use

If you see an error like "Port 5173 is already in use":
- ✅ **This is normal!** Vite will automatically use the next available port
- You'll see messages like "Port 5173 is in use, trying another one..."
- The applications will run on ports 5173, 5174, 5175, and 5176 respectively
- No action needed - just note the port shown in the terminal

### Apache 404 or 403 Errors

If you get "404 Not Found" or "403 Forbidden" when accessing APIs:
1. **Check Apache DocumentRoot**: Must be set to `d:/htdocs` (see Step 3)
2. **Restart Apache** after changing configuration
3. **Test with**: `http://localhost/api/get_menu.php` (not `/htdocs/api/...`)

### Database Connection Error

If APIs return database connection errors:
1. Verify MySQL is running in XAMPP Control Panel
2. Check database exists:
   ```bash
   & "D:\xampp\mysql\bin\mysql.exe" -u root -e "SHOW DATABASES LIKE 'food_ordering';"
   ```
3. Verify credentials in `D:\XAMPP\htdocs\api\config.php`:
   - Host: `localhost`
   - Database: `food_ordering`
   - User: `root`
   - Password: `` (empty)
4. Re-import database if needed:
   ```bash
   & "D:\xampp\mysql\bin\mysql.exe" -u root -e "source D:/htdocs/htdocs/database_setup.sql"
   ```
4. Test database connection in phpMyAdmin first

### API Returns 404 Not Found

If you get 404 errors when accessing the API:
1. **Most Common Issue:** API files not in Apache DocumentRoot
   - Check if `D:\XAMPP\htdocs\api\` folder exists
   - If not, copy it: `Copy-Item -Path "D:\htdocs\htdocs\api" -Destination "D:\XAMPP\htdocs\api" -Recurse -Force`
2. Verify Apache is running on port 80
3. Test API directly: `curl http://localhost/api/get_menu.php`

### CORS Errors

The backend is already configured with CORS headers in `api/config.php`. If you still see CORS errors:
1. Make sure Apache is running in XAMPP
2. Verify API files are in the correct location (`D:\XAMPP\htdocs\api\`)
3. Clear browser cache and try again
4. Check browser console for specific CORS error messages

### npm install fails

If `npm install` fails:
1. Make sure you have Node.js installed: `node --version` (should show v16+)
   - **Your system**: Node.js v22.19.0 ✅ and npm 10.9.3 ✅ are installed
2. Try clearing npm cache: `npm cache clean --force`
3. Delete `node_modules` folder and `package-lock.json`, then run `npm install` again
4. Make sure you're in the correct directory when running the command

### Application won't start

1. **"vite is not recognized"** error:
   - Dependencies may not be fully installed
   - Run `npm install` and wait for completion
   - Check for any error messages during installation
2. Check for error messages in terminal
3. Verify Node.js version: `node --version` (should be v22.19.0)
4. Verify you're in the correct directory
5. Try deleting `node_modules` and reinstalling:
   ```bash
   Remove-Item -Recurse -Force node_modules
   Remove-Item package-lock.json
   npm install
   ```

---

## Development Workflow

### Making Changes

1. **Backend (PHP)**: 
   - Edit files in `D:\htdocs\htdocs\api\` folder
   - Copy changes to `D:\XAMPP\htdocs\api\` (or update Apache DocumentRoot)
   - Changes are immediate - just refresh browser
2. **Frontend (React)**: 
   - Edit files in respective `src/` folders
   - Vite will hot-reload automatically
   - No need to restart the dev server
3. **Database**: 
   - Use phpMyAdmin: `http://localhost/phpmyadmin`
   - Or run SQL queries via command line

### Stopping Services

- **Frontend apps**: Press `Ctrl+C` in each terminal window
- **XAMPP**: Click "Stop" for Apache and MySQL in XAMPP Control Panel

### Restarting After Changes

- **Backend**: No restart needed, just refresh browser
- **Frontend**: Vite auto-reloads, but you can restart with `Ctrl+C` then `npm run dev`
- **Database**: Restart MySQL in XAMPP if needed

### Important File Locations

- **Project Source**: `D:\htdocs\htdocs\`
- **Apache DocumentRoot**: `D:\XAMPP\htdocs\`
- **API Files (Active)**: `D:\XAMPP\htdocs\api\`
- **Database Files**: `D:\htdocs\htdocs\database_setup.sql`
- **Apache Config**: `D:\xampp\apache\conf\httpd.conf`
- **MySQL Binary**: `D:\xampp\mysql\bin\mysql.exe`

---

## Production Build

When ready to deploy, build the frontend applications:

```bash
# In each frontend directory
npm run build
```

This creates optimized production files in the `dist/` folder.

---

## Additional Resources

- **Admin Panel Documentation**: `Admin Management/README_ADMIN.md`
- **User Guide**: `Admin Management/USER_GUIDE.md`
- **Queue System Info**: `Queue Display/README-QUEUE-SYSTEM.md`
- **Project TODO**: `TODO.md`

---

## System Verification Checklist

Before running the applications, verify:

- ✅ **Node.js**: v22.19.0 installed
- ✅ **npm**: 10.9.3 installed
- ⚠️ **Apache DocumentRoot**: Must be configured to `d:/htdocs`
- ⚠️ **MySQL**: Must be running in XAMPP
- ⚠️ **Database**: `food_ordering` must be created with tables
- ✅ **Admin Management**: Dependencies installed
- ✅ **Customer Ordering**: Dependencies installed
- ✅ **Vendor Dashboard**: Dependencies installed
- ⚠️ **Queue Display**: Needs `npm install` first

## Need Help?

If you encounter issues:
1. Check the error message in terminal/browser console
2. Verify all prerequisites are installed
3. Ensure XAMPP services are running
4. **Most Important**: Configure Apache DocumentRoot to `d:/htdocs`
5. Check database connection and data
6. Review the troubleshooting section above

---

**Happy Coding! 🚀**
