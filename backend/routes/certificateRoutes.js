const express = require("express");
const router = express.Router();
const certificateController = require("../controllers/certificateController");
const authMiddleware = require("../middleware/authMiddleware");

router.get("/", certificateController.getCertificates);
router.post("/", authMiddleware, certificateController.addCertificate);
router.put("/:id", authMiddleware, certificateController.updateCertificate);
router.delete("/:id", authMiddleware, certificateController.deleteCertificate);

module.exports = router;