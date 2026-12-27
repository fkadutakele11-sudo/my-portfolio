const pool = require("../config/db");

// GET /api/testimonials
exports.getTestimonials = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM testimonials ORDER BY id DESC");
    res.json(rows);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// POST /api/testimonials (Admin only)
exports.addTestimonial = async (req, res) => {
  try {
    const { author_name, role_or_company, quote, rating } = req.body;
    if (!author_name || !quote) {
      return res.status(400).json({ message: "Author name and testimonial quote are required." });
    }

    const [result] = await pool.query(
      "INSERT INTO testimonials (author_name, role_or_company, quote, rating) VALUES (?, ?, ?, ?)",
      [author_name, role_or_company || "", quote, rating || 5]
    );

    res.status(201).json({ message: "Testimonial added successfully", id: result.insertId });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// PUT /api/testimonials/:id (Admin only)
exports.updateTestimonial = async (req, res) => {
  try {
    const { id } = req.params;
    const { author_name, role_or_company, quote, rating } = req.body;
    if (!author_name || !quote) {
      return res.status(400).json({ message: "Author name and testimonial quote are required." });
    }

    const [result] = await pool.query(
      "UPDATE testimonials SET author_name = ?, role_or_company = ?, quote = ?, rating = ? WHERE id = ?",
      [author_name, role_or_company || "", quote, rating || 5, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Testimonial not found." });
    }

    res.json({ message: "Testimonial updated successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// DELETE /api/testimonials/:id (Admin only)
exports.deleteTestimonial = async (req, res) => {
  try {
    const [result] = await pool.query("DELETE FROM testimonials WHERE id = ?", [req.params.id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Testimonial not found." });
    }
    res.json({ message: "Testimonial deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};