-- ============================================================
-- Week 8 Activity: StudentListApp Database Setup
-- How to use:
--   Option A (phpMyAdmin): Go to the "Import" tab, choose this
--            file and click "Go". Done!
--   Option B (MySQL Workbench): Open this file and click the
--            lightning bolt icon to run everything.
-- ============================================================

-- Step 1: Create the database (only if it doesn't exist yet)
CREATE DATABASE IF NOT EXISTS c237_studentlistapp;

-- Step 2: Tell MySQL to use this database for the next commands
USE c237_studentlistapp;

-- Step 3: Create the 'student' table
-- (columns match the lesson slides: studentId, name, dob, contact, image)
CREATE TABLE IF NOT EXISTS student (
    studentId INT NOT NULL AUTO_INCREMENT,  -- number that goes up by itself (1, 2, 3...)
    name      VARCHAR(200)  NOT NULL,       -- student's name (text, max 200 characters)
    dob       DATE          NOT NULL,       -- date of birth (format: YYYY-MM-DD)
    contact   VARCHAR(10)   NOT NULL,       -- phone number (text, max 10 characters)
    image     VARCHAR(1000) NOT NULL,       -- link (URL) to the student's photo
    PRIMARY KEY (studentId)                 -- studentId uniquely identifies each row
);

-- Step 4: Add some sample students (same names as the slides)
INSERT INTO student (name, dob, contact, image) VALUES
('John Edward',  '2007-05-08', '98765432', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200'),
('Mary Thomson', '2006-02-06', '98765678', 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200'),
('Benny Teo',    '2006-08-18', '98789879', 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200');
