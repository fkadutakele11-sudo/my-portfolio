const pool = require("../config/db");
const sendEmailNotification = require("../config/mailer");

// POST /api/messages (Public)
exports.sendMessage = async (req, res) => {
  try {
    const { full_name, email, subject, message } = req.body;

    if (!full_name || !email || !message) {
      return res.status(400).json({ message: "Full name, email, and message are required." });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ message: "Please provide a valid email address." });
    }

    const [result] = await pool.query(
      "INSERT INTO messages (full_name, email, subject, message, status) VALUES (?, ?, ?, ?, 'unread')",
      [full_name.trim(), email.trim(), (subject || "").trim(), message.trim()]
    );

    // ወደ Gmail Email መላክ
    try {
      await sendEmailNotification({
        full_name: full_name.trim(),
        email: email.trim(),
        subject: (subject || "").trim(),
        message: message.trim(),
      });
    } catch (emailErr) {
      console.error("Email notification failed:", emailErr.message);
    }

    res.status(201).json({
      message: "Your message has been sent successfully!",
      id: result.insertId,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// GET /api/messages (Admin only)
exports.getMessages = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM messages ORDER BY created_at DESC");
    res.json(rows);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// PUT /api/messages/:id/read (Admin only)
exports.markAsRead = async (req, res) => {
  try {
    const [result] = await pool.query(
      "UPDATE messages SET status = 'read' WHERE id = ?",
      [req.params.id]
    );
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Message not found." });
    }
    res.json({ message: "Message marked as read" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// DELETE /api/messages/:id (Admin only)
exports.deleteMessage = async (req, res) => {
  try {
    const [result] = await pool.query("DELETE FROM messages WHERE id = ?", [req.params.id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Message not found." });
    }
    res.json({ message: "Message deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};