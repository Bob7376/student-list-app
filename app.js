// ============================================================
// Week 8 Activity: StudentListApp
// An Express app that shows students from a MySQL database
// and lets you add new students through a form.
// ============================================================

// ---- 1. Load the packages we need ----
const express = require('express'); // the web framework
const mysql = require('mysql2');    // lets Node.js talk to MySQL

// ---- 2. Create the Express app ----
const app = express();

// ---- 3. Connect to the MySQL database ----
// Change 'password' below if your MySQL root user has a password.
const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '152007jayden@',                      // <-- put your MySQL password here (leave '' if none)
    database: 'c237_studentlistapp'    // the database we created in phpMyAdmin
});

connection.connect((err) => {
    if (err) {
        console.error('Error connecting to MySQL:', err);
        return;
    }
    console.log('Connected to MySQL database');
});

// ---- 4. Set up Express ----
// Use EJS files in the 'views' folder as our web pages
app.set('view engine', 'ejs');
// Allow serving static files (css, images) from the 'public' folder
app.use(express.static('public'));
// Enable form processing (so we can read data the user types into forms)
app.use(express.urlencoded({
    extended: false
}));

// ---- 5. Routes ----

// ROUTE 1: Home page - display ALL students from the database
app.get('/', (req, res) => {
    const sql = 'SELECT * FROM student';
    // Ask the database for all rows in the student table
    connection.query(sql, (error, results) => {
        if (error) {
            console.error('Database query error:', error.message);
            return res.send('Error retrieving students');
        }
        // Render index.ejs and pass the list of students to it
        res.render('index', { students: results });
    });
});

// ROUTE 2: Display ONE student by id (when you click a name)
app.get('/student/:id', (req, res) => {
    // Extract the student ID from the URL (e.g. /student/2 -> id is 2)
    const studentId = req.params.id;
    const sql = 'SELECT * FROM student WHERE studentId = ?';
    // The ? gets safely replaced by studentId
    connection.query(sql, [studentId], (error, results) => {
        if (error) {
            console.error('Database query error:', error.message);
            return res.send('Error retrieving student by ID');
        }
        // Check if a student with that ID was found
        if (results.length > 0) {
            // results is a list - take the first (and only) match
            res.render('student', { student: results[0] });
        } else {
            res.send('Student not found');
        }
    });
});

// ROUTE 3: Show the "Add New Student" form page
app.get('/addStudent', (req, res) => {
    res.render('addStudent');
});

// ROUTE 4: Handle the form submission - INSERT the new student
app.post('/addStudent', (req, res) => {
    // Extract what the user typed into the form
    const { name, dob, contact, image } = req.body;
    const sql = 'INSERT INTO student (name, dob, contact, image) VALUES (?, ?, ?, ?)';
    // Insert the new student into the database
    connection.query(sql, [name, dob, contact, image], (error, results) => {
        if (error) {
            console.error('Error adding student:', error);
            res.send('Error adding student');
        } else {
            // Success! Go back to the home page to see the updated list
            res.redirect('/');
        }
    });
});

// ---- 6. Start the server ----
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
