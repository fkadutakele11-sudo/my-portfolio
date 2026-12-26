const express = require("express");
const router = express.Router();
const projectController = require("../controllers/projectController");
const authMiddleware = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");

router.get("/", projectController.getProjects);
router.get("/:id", projectController.getProjectById);
router.post("/", authMiddleware, upload.single("image"), projectController.addProject);
router.put("/:id", authMiddleware, upload.single("image"), projectController.updateProject);
router.delete("/:id", authMiddleware, projectController.deleteProject);

module.exports = router;