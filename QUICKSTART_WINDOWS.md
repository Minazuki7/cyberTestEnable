# Quick Start Guide for Windows

## Option 1: Simple Start (Recommended for first time)
Double-click **`start.bat`** in the project folder.

This will:
1. ✅ Install all dependencies (one-time, takes ~2-3 minutes first run)
2. ✅ Build the project
3. ✅ Start the server
4. ✅ Show setup progress in a terminal window

**After it starts**, open your browser and go to:
```
http://localhost:3000
```

## Option 2: Minimized Start (No visible terminal)
Double-click **`start_minimized.vbs`** instead.

This does the same thing but runs the terminal in the background (minimized).

---

## Requirements

- **Node.js** must be installed (https://nodejs.org/)
  - Download and install the LTS version
  - Restart Windows after installing
  - Run batch file after restart

## First Run

The first run will take 2-3 minutes because it needs to download and install 200+ npm packages. This is normal!

## What the batch file does

```
npm install  →  npm run build  →  npm start
```

If any step fails, an error message will appear and you can fix it.

## Troubleshooting

**"Node.js is not installed or not in PATH"**
- Install Node.js from https://nodejs.org/
- Restart Windows completely
- Try the batch file again

**"npm install failed"**
- Make sure you have internet connection
- Try deleting the `node_modules` folder and the `package-lock.json` file
- Run the batch file again

**Port 3000 already in use**
- Another app is using port 3000
- Either close that app, or change the port in `package.json`

---

## Stop the Server

Press **`Ctrl + C`** in the terminal window, then type **`Y`** and press Enter.

---

## Notes

- The server runs at `http://localhost:3000`
- The assessment page is at `http://localhost:3000`
- Staff password is `cyber2025` (change this in `/lib/assessment-data.ts`)
- All student data is saved to browser localStorage
- Results are automatically saved to localStorage as JSON
