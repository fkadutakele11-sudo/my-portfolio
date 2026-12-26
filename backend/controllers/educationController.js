const pool = require("../config/db");

// GET /api/education
exports.getEducation = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM education ORDER BY start_year DESC");
    res.json(rows);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// POST /api/education (Admin only)
exports.addEducation = async (req, res) => {
  try {
    const { institution, department, qualification, start_year, end_year } = req.body;
    if (!institution || !department || !qualification) {
      return res.status(400).json({ message: "Institution, department, and qualification are required." });
    }

    const [result] = await pool.query(
      "INSERT INTO education (institution, department, qualification, start_year, end_year) VALUES (?, ?, ?, ?, ?)",
      [institution, department, qualification, start_year || null, end_year || null]
    );

    res.status(201).json({
      message: "Education added successfully",
      id: result.insertId,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// PUT /api/education/:id (Admin only)
exports.updateEducation = async (req, res) => {
  try {
    const { id } = req.params;
    const { institution, department, qualification, start_year, end_year } = req.body;

    if (!institution || !department || !qualification) {
      return res.status(400).json({ message: "Institution, department, and qualification are required." });
    }

    const [result] = await pool.query(
      "UPDATE education SET institution = ?, department = ?, qualification = ?, start_year = ?, end_year = ? WHERE id = ?",
      [institution, department, qualification, start_year || null, end_year || null, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Education record not found." });
    }

    res.json({ message: "Education updated successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// DELETE /api/education/:id (Admin only)
exports.deleteEducation = async (req, res) => {
  try {
    const { id } = req.params;
    const [result] = await pool.query("DELETE FROM education WHERE id = ?", [id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Education record not found." });
    }

    res.json({ message: "Education deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};