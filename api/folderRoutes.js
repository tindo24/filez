import express from "express";
import { createFolder, getFolderById, getFolders } from "#db/queries/folders";
import { createFile } from "#db/queries/files";

const router = express.Router();

// === GET /folders ===
// Sends an array of all folders
router.get("/", async (req, res) => {
  try {
    const folders = await getFolders();
    res.send(folders);
  } catch (err) {
    console.error(err);
    res.status(500).send({ error: "Failed to get folders" });
  }
});

// === GET /folders/:id ===
// Sends 404 if folder doesn’t exist
// Sends folder and its files as array under `files`
router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const folder = await getFolderById(id);

    if (!folder) {
      return res.status(404).send({ error: "Folder not found" });
    }

    res.send(folder);
  } catch (err) {
    console.error(err);
    res.status(500).send({ error: "Failed to get folder" });
  }
});

// === POST /folders ===
// Creates a new folder
router.post("/", async (req, res) => {
  try {
    const { name } = req.body;
    if (!req.body) {
      return res.status(400).send({ error: "Request must have a body" });
    }
    if (!name) {
      return res.status(400).send({ error: "Request must have a name" });
    }

    const folder = await createFolder({ name });
    res.status(201).send(folder);
  } catch (err) {
    console.error(err);
    res.status(500).send({ error: "Failed to create folder" });
  }
});

// === POST /folders/:id/files ===
// Creates a new file inside a specific folder
router.post("/:id/files", async (req, res) => {
  try {
    const { id } = req.params;
    const folder = await getFolderById(id);
    if (!folder) {
      return res.status(404).send({ error: "Folder not found" });
    }

    if (!req.body) {
      return res.status(400).send({ error: "Request must have a body" });
    }

    const { name, size } = req.body;
    if (!name || !size) {
      return res
        .status(400)
        .send({ error: "Request must include 'name' and 'size' fields" });
    }

    const file = await createFile({ name, size, folder_id: id });
    res.status(201).send(file);
  } catch (err) {
    console.error(err);
    res.status(500).send({ error: "Failed to create file" });
  }
});

export default router;
