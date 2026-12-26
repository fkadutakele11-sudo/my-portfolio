const pool = require("../config/db");

// GET /api/services
exports.getServices = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM services ORDER BY id ASC");
    res.json(rows);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// POST /api/services (Admin only)
exports.addService = async (req, res) => {
  try {
    const { title, description } = req.body;
    if (!title) {
      return res.status(400).json({ message: "Service title is required." });
    }

    const [result] = await pool.query(
      "INSERT INTO services (title, description) VALUES (?, ?)",
      [title, description || ""]
    );

    res.status(201).json({ message: "Service added successfully", id: result.insertId });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// PUT /api/services/:id (Admin only)
exports.updateService = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description } = req.body;
    if (!title) {
      return res.status(400).json({ message: "Service title is required." });
    }

    const [result] = await pool.query(
      "UPDATE services SET title = ?, description = ? WHERE id = ?",
      [title, description || "", id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Service not found." });
    }

    res.json({ message: "Service updated successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// DELETE /api/services/:id (Admin only)
exports.deleteService = async (req, res) => {
  try {
    const { id } = req.params;
    const [result] = await pool.query("DELETE FROM services WHERE id = ?", [id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Service not found." });
    }

    res.json({ message: "Service deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};