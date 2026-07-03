const express = require("express");
const { authenticate } = require("../middleware/auth");
const {
  upload,
  listFiles,
  getFile,
  uploadFile,
  deleteFile,
} = require("../controllers/file.controller");

const router = express.Router();

// All file routes require authentication
router.use(authenticate);

// GET /files — List all files for the authenticated user
router.get("/", listFiles);

// GET /files/:id — Get a single file by id
router.get("/:id", getFile);

// POST /files — Upload a new file
router.post("/", upload.single("file"), uploadFile);

// DELETE /files/:id — Delete a file
router.delete("/:id", deleteFile);

module.exports = router;
