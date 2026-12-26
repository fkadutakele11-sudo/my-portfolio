const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const pool = require("../config/db");

// POST /api/auth/login
exports.login = async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ message: "Username and password are required." });
    }

    const [rows] = await pool.query("SELECT * FROM admins WHERE username = ?", [username]);

    if (rows.length === 0) {
      return res.status(401).json({ message: "Invalid username or password." });
    }

    const admin = rows[0];
    const isMatch = await bcrypt.compare(password, admin.password);

    if (!isMatch) {
      return res.status(401).json({ message: "Invalid username or password." });
    }

    const token = jwt.sign(
      { id: admin.id, username: admin.username },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({
      message: "Login successful",
      token,
      admin: {
        id: admin.id,
        username: admin.username,
      },
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// POST /api/auth/logout
exports.logout = (req, res) => {
  res.json({ message: "Logged out successfully" });
};

// GET /api/auth/me
exports.getMe = async (req, res) => {
  try {
    const [rows] = await pool.query(
      "SELECT id, username, created_at FROM admins WHERE id = ?",
      [req.admin.id]
    );

    if (rows.length === 0) {
      return res.status(404).json({ message: "Admin not found." });
    }

    res.json({ admin: rows[0] });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// PUT /api/auth/change-username
exports.changeUsername = async (req, res) => {
  try {
    const { newUsername, currentPassword } = req.body;

    if (!newUsername || !currentPassword) {
      return res.status(400).json({ message: "New username and current password are required." });
    }

    if (newUsername.trim().length < 3) {
      return res.status(400).json({ message: "Username must be at least 3 characters." });
    }

    const [rows] = await pool.query("SELECT * FROM admins WHERE id = ?", [req.admin.id]);
    if (rows.length === 0) {
      return res.status(404).json({ message: "Admin not found." });
    }

    const isMatch = await bcrypt.compare(currentPassword, rows[0].password);
    if (!isMatch) {
      return res.status(401).json({ message: "Current password is incorrect." });
    }

    const [existing] = await pool.query(
      "SELECT id FROM admins WHERE username = ? AND id != ?",
      [newUsername.trim(), req.admin.id]
    );
    if (existing.length > 0) {
      return res.status(400).json({ message: "This username is already taken." });
    }

    await pool.query("UPDATE admins SET username = ? WHERE id = ?", [
      newUsername.trim(),
      req.admin.id,
    ]);

    const token = jwt.sign(
      { id: req.admin.id, username: newUsername.trim() },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({
      message: "Admin username updated successfully!",
      token,
      admin: { id: req.admin.id, username: newUsername.trim() },
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// PUT /api/auth/change-password
exports.changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;

    if (!currentPassword || !newPassword) {
      return res.status(400).json({ message: "Current and new passwords are required." });
    }

    if (newPassword.length < 6) {
      return res.status(400).json({ message: "New password must be at least 6 characters." });
    }

    const [rows] = await pool.query("SELECT * FROM admins WHERE id = ?", [req.admin.id]);
    if (rows.length === 0) {
      return res.status(404).json({ message: "Admin not found." });
    }

    const isMatch = await bcrypt.compare(currentPassword, rows[0].password);
    if (!isMatch) {
      return res.status(401).json({ message: "Current password is incorrect." });
    }

    const hashed = await bcrypt.hash(newPassword, 10);
    await pool.query("UPDATE admins SET password = ? WHERE id = ?", [hashed, req.admin.id]);

    res.json({ message: "Password changed successfully!" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};