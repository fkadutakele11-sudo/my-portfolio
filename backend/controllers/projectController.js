const pool = require("../config/db");

// GET /api/projects
exports.getProjects = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM projects ORDER BY created_at DESC");
    res.json(rows);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// GET /api/projects/:id
exports.getProjectById = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM projects WHERE id = ?", [req.params.id]);
    if (rows.length === 0) {
      return res.status(404).json({ message: "Project not found." });
    }
    res.json(rows[0]);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// POST /api/projects (Admin only)
exports.addProject = async (req, res) => {
  try {
    const { title, description, technologies, github_url, live_url } = req.body;
    if (!title) {
      return res.status(400).json({ message: "Project title is required." });
    }

    const image = req.file ? `/uploads/${req.file.filename}` : req.body.image || null;

    const [result] = await pool.query(
      "INSERT INTO projects (title, description, technologies, image, github_url, live_url) VALUES (?, ?, ?, ?, ?, ?)",
      [title, description || "", technologies || "", image, github_url || "", live_url || ""]
    );

    res.status(201).json({
      message: "Project added successfully",
      id: result.insertId,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// PUT /api/projects/:id (Admin only)
exports.updateProject = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, technologies, github_url, live_url } = req.body;

    if (!title) {
      return res.status(400).json({ message: "Project title is required." });
    }

    const [existing] = await pool.query("SELECT * FROM projects WHERE id = ?", [id]);
    if (existing.length === 0) {
      return res.status(404).json({ message: "Project not found." });
    }

    const image = req.file ? `/uploads/${req.file.filename}` : existing[0].image;

    await pool.query(
      "UPDATE projects SET title = ?, description = ?, technologies = ?, image = ?, github_url = ?, live_url = ? WHERE id = ?",
      [title, description || "", technologies || "", image, github_url || "", live_url || "", id]
    );

    res.json({ message: "Project updated successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// DELETE /api/projects/:id (Admin only)
exports.deleteProject = async (req, res) => {
  try {
    const [result] = await pool.query("DELETE FROM projects WHERE id = ?", [req.params.id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Project not found." });
    }
    res.json({ message: "Project deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};