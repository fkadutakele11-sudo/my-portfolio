const express = require("express");
const router = express.Router();
const contactController = require("../controllers/contactController");
const authMiddleware = require("../middleware/authMiddleware");
const { contactLimiter } = require("../middleware/rateLimitMiddleware");

router.post("/", contactLimiter, contactController.sendMessage);
router.get("/", authMiddleware, contactController.getMessages);
router.put("/:id/read", authMiddleware, contactController.markAsRead);
router.delete("/:id", authMiddleware, contactController.deleteMessage);

module.exports = router;