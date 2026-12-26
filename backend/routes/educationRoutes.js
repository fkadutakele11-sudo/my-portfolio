const express = require("express");
const router = express.Router();
const educationController = require("../controllers/educationController");
const authMiddleware = require("../middleware/authMiddleware");

router.get("/", educationController.getEducation);
router.post("/", authMiddleware, educationController.addEducation);
router.put("/:id", authMiddleware, educationController.updateEducation);
router.delete("/:id", authMiddleware, educationController.deleteEducation);

module.exports = router;