const bcrypt = require("bcrypt");
const pool = require("./config/db");

async function seedAdmin() {
  try {
    const username = "admin";
    const plainPassword = "admin123";
    const hashedPassword = await bcrypt.hash(plainPassword, 10);

    const [existing] = await pool.query("SELECT id FROM admins WHERE username = ?", [username]);

    if (existing.length > 0) {
      console.log("Admin user already exists!");
    } else {
      await pool.query("INSERT INTO admins (username, password) VALUES (?, ?)", [
        username,
        hashedPassword,
      ]);
      console.log("Admin created! Username: admin | Password: admin123");
    }
    process.exit(0);
  } catch (error) {
    console.error("Error creating admin:", error.message);
    process.exit(1);
  }
}

seedAdmin();