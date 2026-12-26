const express = require("express");
const router = express.Router();
const profileController = require("../controllers/profileController");
const authMiddleware = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");

router.get("/", profileController.getProfile);
router.get("/download-cv", profileController.downloadCV);
router.put(
  "/",
  authMiddleware,
  upload.fields([
    { name: "profile_image", maxCount: 1 },
    { name: "cv_file", maxCount: 1 },
  ]),
  profileController.updateProfile
);

module.exports = router;