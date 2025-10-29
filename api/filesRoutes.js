import express from "express";
const router = express.Router();

import { getFiles, createFile } from "#db/queries/files";
import { getFolderById } from "#db/queries/folders";

// GET /files
router.get("/", async (req, res, next) => {
  try {
    const files = await getFiles();
    res.send(files);
  } catch (err) {
    next(err);
  }
});

// POST /folders/:id/files
router.post("/:folder_id/files", async (req, res, next) => {
  try {
    const { folder_id } = req.params;
    const folder = await getFolderById(folder_id);
    if (!folder) return res.status(404).send("Folder not found");

    const { name, size } = req.body;
    if (!name || !size)
      return res.status(400).send("Missing required fields: name and size");

    const file = await createFile({ name, size, folder_id });
    res.status(201).send(file);
  } catch (err) {
    next(err);
  }
});

export default router;
