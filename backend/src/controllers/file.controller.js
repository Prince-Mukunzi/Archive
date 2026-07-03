const multer = require("multer");
const { prisma } = require("../prisma-client");
const { supabase } = require("../supabase-client");

const BUCKET = process.env.SUPABASE_BUCKET;

// Multer stores the file in memory so we can forward the buffer to Supabase
const upload = multer({ storage: multer.memoryStorage() });

/**
 * GET /files
 * List all files belonging to the authenticated user.
 */
async function listFiles(req, res) {
  try {
    const files = await prisma.file.findMany({
      where: { userId: req.user.id },
      orderBy: { createdAt: "desc" },
    });
    res.json(files);
  } catch (error) {
    console.error("GET /files error:", error);
    res.status(500).json({ error: "Failed to fetch files" });
  }
}

/**
 * GET /files/:id
 * Get a single file by id (must belong to the authenticated user).
 */
async function getFile(req, res) {
  try {
    const file = await prisma.file.findUnique({
      where: { id: req.params.id },
    });
    if (!file || file.userId !== req.user.id) {
      return res.status(404).json({ error: "File not found" });
    }
    res.json(file);
  } catch (error) {
    console.error("GET /files/:id error:", error);
    res.status(500).json({ error: "Failed to fetch file" });
  }
}

/**
 * POST /files
 * Upload a file: store blob in Supabase Storage, save metadata in Prisma.
 * The file is scoped to the authenticated user.
 */
async function uploadFile(req, res) {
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

    // Persist metadata in Prisma / Postgres (linked to the authenticated user)
    const file = await prisma.file.create({
      data: {
        name: originalname,
        size,
        mimeType: mimetype,
        url: publicUrl,
        userId: req.user.id,
      },
    });

    res.status(201).json(file);
  } catch (error) {
    console.error("POST /files error:", error);
    res.status(500).json({ error: "Failed to upload file" });
  }
}

/**
 * DELETE /files/:id
 * Delete a file: remove blob from Supabase Storage, delete metadata from Prisma.
 * Only the file owner can delete it.
 */
async function deleteFile(req, res) {
  try {
    const file = await prisma.file.findUnique({
      where: { id: req.params.id },
    });
    if (!file || file.userId !== req.user.id) {
      return res.status(404).json({ error: "File not found" });
    }

    // Extract the storage path from the public URL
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
}

module.exports = { upload, listFiles, getFile, uploadFile, deleteFile };
