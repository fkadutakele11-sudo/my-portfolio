const pool = require("../config/db");

// GET /api/certificates
exports.getCertificates = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM certificates ORDER BY id DESC");
    res.json(rows);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// POST /api/certificates (Admin only)
exports.addCertificate = async (req, res) => {
  try {
    const { title, issuer, issue_date, credential_url, description } = req.body;
    if (!title || !issuer) {
      return res.status(400).json({ message: "Title and issuer are required." });
    }

    const [result] = await pool.query(
      "INSERT INTO certificates (title, issuer, issue_date, credential_url, description) VALUES (?, ?, ?, ?, ?)",
      [title, issuer, issue_date || "", credential_url || "", description || ""]
    );

    res.status(201).json({ message: "Certificate added successfully", id: result.insertId });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// PUT /api/certificates/:id (Admin only)
exports.updateCertificate = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, issuer, issue_date, credential_url, description } = req.body;
    if (!title || !issuer) {
      return res.status(400).json({ message: "Title and issuer are required." });
    }

    const [result] = await pool.query(
      "UPDATE certificates SET title = ?, issuer = ?, issue_date = ?, credential_url = ?, description = ? WHERE id = ?",
      [title, issuer, issue_date || "", credential_url || "", description || "", id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Certificate not found." });
    }

    res.json({ message: "Certificate updated successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// DELETE /api/certificates/:id (Admin only)
exports.deleteCertificate = async (req, res) => {
  try {
    const [result] = await pool.query("DELETE FROM certificates WHERE id = ?", [req.params.id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Certificate not found." });
    }
    res.json({ message: "Certificate deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};