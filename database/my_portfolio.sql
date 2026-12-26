CREATE DATABASE IF NOT EXISTS my_portfolio;
USE my_portfolio;

-- 1. admins table
CREATE TABLE IF NOT EXISTS admins (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. profiles table
CREATE TABLE IF NOT EXISTS profiles (
    id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(150) NOT NULL,
    title VARCHAR(150) NOT NULL,
    bio TEXT,
    email VARCHAR(150),
    phone VARCHAR(30),
    location VARCHAR(150),
    profile_image VARCHAR(255),
    cv_file VARCHAR(255)
);

-- 3. skills table
CREATE TABLE IF NOT EXISTS skills (
    id INT AUTO_INCREMENT PRIMARY KEY,
    skill_name VARCHAR(100) NOT NULL,
    category VARCHAR(100) NOT NULL,
    proficiency INT DEFAULT 0
);

-- 4. education table
CREATE TABLE IF NOT EXISTS education (
    id INT AUTO_INCREMENT PRIMARY KEY,
    institution VARCHAR(150) NOT NULL,
    department VARCHAR(150) NOT NULL,
    qualification VARCHAR(150) NOT NULL,
    start_year YEAR,
    end_year YEAR
);

-- 5. projects table
CREATE TABLE IF NOT EXISTS projects (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(150) NOT NULL,
    description TEXT,
    technologies TEXT,
    image VARCHAR(255),
    github_url VARCHAR(255),
    live_url VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 6. services table
CREATE TABLE IF NOT EXISTS services (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(150) NOT NULL,
    description TEXT
);

-- 7. messages table
CREATE TABLE IF NOT EXISTS messages (
    id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(150) NOT NULL,
    email VARCHAR(150) NOT NULL,
    subject VARCHAR(200),
    message TEXT NOT NULL,
    status VARCHAR(30) DEFAULT 'unread',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- የመጀመሪያ መሞከሪያ መረጃዎች (Sample Data - በኋላ በ Admin Dashboard ትቀይራቸዋለህ)
INSERT INTO profiles (full_name, title, bio, email, phone, location) VALUES
('Fekadu Takele', 'Full-Stack Web Developer', 'I am a passionate Computer Science student and Full-Stack Developer specializing in React.js, Node.js, Express, and MySQL.', 'fekadu@example.com', '+251900000000', 'Ethiopia');

INSERT INTO skills (skill_name, category, proficiency) VALUES
('HTML5', 'Frontend', 95),
('CSS3 / Tailwind CSS', 'Frontend', 90),
('JavaScript', 'Programming', 88),
('React.js', 'Frontend', 85),
('Node.js & Express', 'Backend', 82),
('MySQL', 'Database', 80),
('Git & GitHub', 'Version Control', 85);

INSERT INTO education (institution, department, qualification, start_year, end_year) VALUES
('Debre Tabor University', 'Computer Science', 'BSc Degree (In Progress - 3rd Year)', 2024, 2027);

INSERT INTO services (title, description) VALUES
('Frontend Development', 'Building modern, responsive user interfaces using React.js and Tailwind CSS.'),
('Backend Development', 'Developing secure REST APIs using Node.js and Express.js.'),
('Database Design', 'Designing and managing relational databases using MySQL.');

INSERT INTO projects (title, description, technologies, github_url, live_url) VALUES
('Personal Portfolio Website', 'A full-stack personal portfolio website with an Admin Dashboard to manage skills, projects, and messages.', 'React.js, Tailwind CSS, Node.js, Express, MySQL', 'https://github.com/', 'https://example.com');