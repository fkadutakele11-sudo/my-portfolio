const pool = require("../config/db");

// GET /api/skills
exports.getSkills = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM skills ORDER BY id ASC");
    res.json(rows);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// POST /api/skills (Admin only)
exports.addSkill = async (req, res) => {
  try {
    const { skill_name, category, proficiency } = req.body;
    if (!skill_name || !category) {
      return res.status(400).json({ message: "Skill name and category are required." });
    }

    const [result] = await pool.query(
      "INSERT INTO skills (skill_name, category, proficiency) VALUES (?, ?, ?)",
      [skill_name, category, proficiency || 0]
    );

    res.status(201).json({
      message: "Skill added successfully",
      skill: { id: result.insertId, skill_name, category, proficiency: proficiency || 0 },
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// PUT /api/skills/:id (Admin only)
exports.updateSkill = async (req, res) => {
  try {
    const { id } = req.params;
    const { skill_name, category, proficiency } = req.body;

    if (!skill_name || !category) {
      return res.status(400).json({ message: "Skill name and category are required." });
    }

    const [result] = await pool.query(
      "UPDATE skills SET skill_name = ?, category = ?, proficiency = ? WHERE id = ?",
      [skill_name, category, proficiency || 0, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Skill not found." });
    }

    res.json({ message: "Skill updated successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// DELETE /api/skills/:id (Admin only)
exports.deleteSkill = async (req, res) => {
  try {
    const { id } = req.params;
    const [result] = await pool.query("DELETE FROM skills WHERE id = ?", [id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Skill not found." });
    }

    res.json({ message: "Skill deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};