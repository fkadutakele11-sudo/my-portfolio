const path = require("path");
const fs = require("fs");
const pool = require("../config/db");

// GET /api/profile
exports.getProfile = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM profiles LIMIT 1");
    res.json(rows[0] || {});
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// PUT /api/profile (Admin only)
exports.updateProfile = async (req, res) => {
  try {
    const {
      full_name,
      title,
      bio,
      email,
      phone,
      location,
      github_url,
      telegram_url,
      youtube_url,
      tiktok_url,
    } = req.body;

    if (!full_name || !title) {
      return res.status(400).json({ message: "Full name and title are required." });
    }

    const [existingRows] = await pool.query("SELECT * FROM profiles LIMIT 1");
    const existing = existingRows[0];

    let profile_image = existing ? existing.profile_image : null;
    let cv_file = existing ? existing.cv_file : null;

    if (req.files && req.files.profile_image) {
      profile_image = `/uploads/${req.files.profile_image[0].filename}`;
    }
    if (req.files && req.files.cv_file) {
      cv_file = `/uploads/${req.files.cv_file[0].filename}`;
    }

    if (!existing) {
      await pool.query(
        "INSERT INTO profiles (full_name, title, bio, email, phone, location, github_url, telegram_url, youtube_url, tiktok_url, profile_image, cv_file) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
        [
          full_name,
          title,
          bio || "",
          email || "",
          phone || "",
          location || "",
          github_url || "",
          telegram_url || "",
          youtube_url || "",
          tiktok_url || "",
          profile_image,
          cv_file,
        ]
      );
    } else {
      await pool.query(
        "UPDATE profiles SET full_name = ?, title = ?, bio = ?, email = ?, phone = ?, location = ?, github_url = ?, telegram_url = ?, youtube_url = ?, tiktok_url = ?, profile_image = ?, cv_file = ? WHERE id = ?",
        [
          full_name,
          title,
          bio || "",
          email || "",
          phone || "",
          location || "",
          github_url || "",
          telegram_url || "",
          youtube_url || "",
          tiktok_url || "",
          profile_image,
          cv_file,
          existing.id,
        ]
      );
    }

    const [updated] = await pool.query("SELECT * FROM profiles LIMIT 1");
    res.json({ message: "Profile updated successfully", profile: updated[0] });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// GET /api/profile/download-cv
exports.downloadCV = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT cv_file FROM profiles LIMIT 1");
    if (!rows.length || !rows[0].cv_file) {
      return res.status(404).json({ message: "CV file has not been uploaded yet." });
    }

    const filePath = path.join(__dirname, "..", rows[0].cv_file);
    if (!fs.existsSync(filePath)) {
      return res.status(404).json({ message: "CV file not found on server." });
    }

    res.download(filePath);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};