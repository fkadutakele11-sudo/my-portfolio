const bcrypt = require("bcrypt");
const pool = require("./db");

async function initDb() {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS admins (
        id INT AUTO_INCREMENT PRIMARY KEY,
        username VARCHAR(100) NOT NULL UNIQUE,
        password VARCHAR(255) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    await pool.query(`
      CREATE TABLE IF NOT EXISTS profiles (
        id INT AUTO_INCREMENT PRIMARY KEY,
        full_name VARCHAR(150) NOT NULL,
        title VARCHAR(150) NOT NULL,
        bio TEXT,
        email VARCHAR(150),
        phone VARCHAR(30),
        location VARCHAR(150),
        github_url VARCHAR(255),
        telegram_url VARCHAR(255),
        youtube_url VARCHAR(255),
        tiktok_url VARCHAR(255),
        profile_image VARCHAR(255),
        cv_file VARCHAR(255)
      )
    `);

    await pool.query(`
      CREATE TABLE IF NOT EXISTS skills (
        id INT AUTO_INCREMENT PRIMARY KEY,
        skill_name VARCHAR(100) NOT NULL,
        category VARCHAR(100) NOT NULL,
        proficiency INT DEFAULT 0
      )
    `);

    await pool.query(`
      CREATE TABLE IF NOT EXISTS education (
        id INT AUTO_INCREMENT PRIMARY KEY,
        institution VARCHAR(150) NOT NULL,
        department VARCHAR(150) NOT NULL,
        qualification VARCHAR(150) NOT NULL,
        start_year YEAR,
        end_year YEAR
      )
    `);

    await pool.query(`
      CREATE TABLE IF NOT EXISTS projects (
        id INT AUTO_INCREMENT PRIMARY KEY,
        title VARCHAR(150) NOT NULL,
        description TEXT,
        technologies TEXT,
        image VARCHAR(255),
        github_url VARCHAR(255),
        live_url VARCHAR(255),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    await pool.query(`
      CREATE TABLE IF NOT EXISTS services (
        id INT AUTO_INCREMENT PRIMARY KEY,
        title VARCHAR(150) NOT NULL,
        description TEXT
      )
    `);

    await pool.query(`
      CREATE TABLE IF NOT EXISTS messages (
        id INT AUTO_INCREMENT PRIMARY KEY,
        full_name VARCHAR(150) NOT NULL,
        email VARCHAR(150) NOT NULL,
        subject VARCHAR(200),
        message TEXT NOT NULL,
        status VARCHAR(30) DEFAULT 'unread',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    await pool.query(`
      CREATE TABLE IF NOT EXISTS certificates (
        id INT AUTO_INCREMENT PRIMARY KEY,
        title VARCHAR(150) NOT NULL,
        issuer VARCHAR(150) NOT NULL,
        issue_date VARCHAR(50),
        credential_url VARCHAR(255),
        description TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    await pool.query(`
      CREATE TABLE IF NOT EXISTS testimonials (
        id INT AUTO_INCREMENT PRIMARY KEY,
        author_name VARCHAR(150) NOT NULL,
        role_or_company VARCHAR(150),
        quote TEXT NOT NULL,
        rating INT DEFAULT 5,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Seed Admin if empty
    const [admins] = await pool.query("SELECT id FROM admins LIMIT 1");
    if (admins.length === 0) {
      const hashed = await bcrypt.hash("admin123", 10);
      await pool.query("INSERT INTO admins (username, password) VALUES (?, ?)", ["admin", hashed]);
      console.log("Default admin created (admin / admin123)");
    }

    // Seed Profile if empty
    const [profiles] = await pool.query("SELECT id FROM profiles LIMIT 1");
    if (profiles.length === 0) {
      await pool.query(
        `INSERT INTO profiles (full_name, title, bio, email, phone, location, github_url, telegram_url, youtube_url, tiktok_url) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          "Fekadu Takele",
          "Full-Stack Web Developer | Academic Research & Data Specialist",
          "I am Fekadu Takele, a passionate Third-Year Computer Science student at Debre Tabor University and a versatile Full-Stack Web Developer. I specialize in designing and building simple to complex websites and web applications tailored to client needs using modern technologies and multiple programming languages.\n\nBeyond software development, I provide reliable Data Entry & Management services and assist students across any academic department with Final Year Research and Thesis preparation—delivering accurate, well-documented, and high-quality results on time.",
          "fkadutakele11@gmail.com",
          "+251900000000",
          "Debre Tabor, Ethiopia",
          "https://github.com/fkadutakele11-sudo",
          "https://t.me/fke668",
          "https://www.youtube.com/@FkaduTeach",
          "https://www.tiktok.com/@user4401800400102",
        ]
      );
    }

    // Seed Skills if empty
    const [skills] = await pool.query("SELECT id FROM skills LIMIT 1");
    if (skills.length === 0) {
      await pool.query(
        `INSERT INTO skills (skill_name, category, proficiency) VALUES
        ('HTML5', 'Frontend', 95),
        ('CSS3 / Tailwind CSS', 'Frontend', 90),
        ('JavaScript', 'Programming', 88),
        ('React.js', 'Frontend', 85),
        ('Node.js & Express', 'Backend', 82),
        ('MySQL', 'Database', 85),
        ('Full-Stack Web Development (Multi-Language)', 'Web Development', 92),
        ('Academic Research & Thesis Writing', 'Research', 95),
        ('Data Entry & Record Management', 'Data & Office', 95)`
      );
    }

    // Seed Education if empty
    const [edu] = await pool.query("SELECT id FROM education LIMIT 1");
    if (edu.length === 0) {
      await pool.query(
        `INSERT INTO education (institution, department, qualification, start_year, end_year) VALUES
        ('Debre Tabor University', 'Computer Science', 'BSc Degree (In Progress - 3rd Year)', 2024, 2027)`
      );
    }

    // Seed Services if empty
    const [services] = await pool.query("SELECT id FROM services LIMIT 1");
    if (services.length === 0) {
      await pool.query(
        `INSERT INTO services (title, description) VALUES
        ('Website Development (Simple to Complex)', 'Designing and developing responsive websites and full-stack web applications—from simple landing pages to complex systems—using any required programming language or technology.'),
        ('Final Year Research & Thesis Support', 'Professional assistance with final year research projects and thesis preparation for any academic department, including proposal writing, system development, and full documentation.'),
        ('Data Entry & Management', 'Fast, accurate, and well-organized data entry, spreadsheet management, and database processing services with high attention to detail.')`
      );
    }

    // Seed Project if empty
    const [projects] = await pool.query("SELECT id FROM projects LIMIT 1");
    if (projects.length === 0) {
      await pool.query(
        `INSERT INTO projects (title, description, technologies, github_url) VALUES
        ('Online Examination System (DTU)', 'A web-based Online Examination System developed for Debre Tabor University (DTU) to streamline exam administration and assessment. The system allows instructors to create and manage exams and questions, enables students to take timed tests online, and securely stores user accounts, exam records, and results in a MySQL database.', 'HTML, CSS, JavaScript, PHP, MySQL', 'https://github.com/fkadutakele11-sudo/Online-Exam')`
      );
    }

    console.log("Database tables and initial data ready!");
  } catch (err) {
    console.error("Database initialization error:", err.message);
  }
}

module.exports = initDb;