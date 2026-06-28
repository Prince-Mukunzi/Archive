require("dotenv").config({ path: require("path").join(__dirname, "../.env") });
const express = require("express");
const multer = require("multer");
const { prisma } = require("./prisma-client");
const { supabase } = require("./supabase-client");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 9000;
const BUCKET = process.env.SUPABASE_BUCKET;

// Multer stores the file in memory so we can forward the buffer to Supabase
const upload = multer({ storage: multer.memoryStorage() });

app.use(express.json());
app.use(cors());

// ──────────────────────────── GET /files ────────────────────────────
// List all files (metadata from Prisma)
app.get("/files", async (req, res) => {
  try {
    const files = await prisma.file.findMany({
      orderBy: { createdAt: "desc" },
    });
    res.json(files);
  } catch (error) {
    console.error("GET /files error:", error);
    res.status(500).json({ error: "Failed to fetch files" });
  }
});

// ──────────────────────────── GET /files/:id ────────────────────────
// Get a single file by id
app.get("/files/:id", async (req, res) => {
  try {
    const file = await prisma.file.findUnique({ where: { id: req.params.id } });
    if (!file) return res.status(404).json({ error: "File not found" });
    res.json(file);
  } catch (error) {
    console.error("GET /files/:id error:", error);
    res.status(500).json({ error: "Failed to fetch file" });
  }
});

// ──────────────────────────── POST /files ───────────────────────────
// Upload a file: store blob in Supabase Storage, save metadata in Prisma
app.post("/files", upload.single("file"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No file provided" });
    }

    const { originalname, mimetype, size, buffer } = req.file;

    // Create a unique storage path to avoid collisions
    const storagePath = `${Date.now()}-${originalname}`;

    // Upload to Supabase Storage
    const { data: uploadData, error: uploadError } = await supabase.storage
      .from(BUCKET)
      .upload(storagePath, buffer, {
        contentType: mimetype,
        upsert: false,
      });

    if (uploadError) {
      console.error("Supabase upload error:", uploadError);
      return res.status(500).json({ error: uploadError.message });
    }

    // Build the public URL
    const { data: urlData } = supabase.storage
      .from(BUCKET)
      .getPublicUrl(storagePath);

    const publicUrl = urlData.publicUrl;

    // Persist metadata in Prisma / Postgres
    const file = await prisma.file.create({
      data: {
        name: originalname,
        size,
        mimeType: mimetype,
        url: publicUrl,
      },
    });

    res.status(201).json(file);
  } catch (error) {
    console.error("POST /files error:", error);
    res.status(500).json({ error: "Failed to upload file" });
  }
});

// ──────────────────────────── DELETE /files/:id ─────────────────────
// Delete a file: remove blob from Supabase Storage, delete metadata from Prisma
app.delete("/files/:id", async (req, res) => {
  try {
    const file = await prisma.file.findUnique({ where: { id: req.params.id } });
    if (!file) return res.status(404).json({ error: "File not found" });

    // Extract the storage path from the public URL
    // URL format: https://<project>.supabase.co/storage/v1/object/public/<bucket>/<path>
    const urlParts = file.url.split(`/storage/v1/object/public/${BUCKET}/`);
    const storagePath = urlParts[1];

    if (storagePath) {
      const { error: deleteError } = await supabase.storage
        .from(BUCKET)
        .remove([decodeURIComponent(storagePath)]);

      if (deleteError) {
        console.error("Supabase delete error:", deleteError);
        // Continue to delete metadata even if storage delete fails
      }
    }

    await prisma.file.delete({ where: { id: req.params.id } });

    res.json({ success: true, message: "File deleted" });
  } catch (error) {
    console.error("DELETE /files/:id error:", error);
    res.status(500).json({ error: "Failed to delete file" });
  }
});

// ────────────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
