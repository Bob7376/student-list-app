# StudentListApp — Week 8 Activity (C237)

## What this app does
- Displays all students from the database (home page)
- Click a student's name to see their details
- "Add new student" form that inserts into the database
- Bootstrap navbar on every page

## Setup (do these once)

### 1. Create the database
- Open **phpMyAdmin** (via XAMPP) → **Import** tab → choose `database_setup.sql` → click **Go**.
- Or in **MySQL Workbench**: open `database_setup.sql` and run it (lightning bolt).
- This creates the `c237_studentlistapp` database, the `student` table, and 3 sample students.

### 2. Set your MySQL password (if you have one)
- Open `app.js` and edit the `password: ''` line near the top.
- Leave it as `''` if your root user has no password (XAMPP default).

### 3. Install packages
Open a terminal **inside the StudentListApp folder** and run:
```
npm install
```

## Run the app
```
npx nodemon app.js
```
Then open http://localhost:3000 in your browser.

You should see the terminal print:
```
Server running at http://localhost:3000
Connected to MySQL database
```

## Common problems
| Problem | Fix |
|---|---|
| `Error connecting to MySQL` | Make sure MySQL is running (start it in XAMPP), and the password in `app.js` is correct |
| `Unknown database 'c237_studentlistapp'` | You haven't imported `database_setup.sql` yet |
| Page shows `Error retrieving students` | Check the table is named `student` (singular) |
| `Cannot find module 'express'` | Run `npm install` inside the StudentListApp folder |

## Deliverables (from slides)
- Commit and push your project folder to GitHub
- Zip and upload to POLITEMall before the next lesson
