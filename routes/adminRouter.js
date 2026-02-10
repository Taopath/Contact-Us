import express from "express";
import path from "node:path";
import { publicDir } from "../extras/directories.js";
import { loadRecords, deleteRecord } from "../controllers/recordController.js";

const router = express.Router();

router.get("/", (req, res) => {
	res.sendFile(path.join(publicDir, "admin.html"));
});

router.get("/contacts", (req, res) => {
	res.sendFile(path.join(publicDir, "contacts.html"));
});

router.delete("/records/:id", async (req, res) => {
	const id = req.params.id;
	const result = await deleteRecord(id);
	res.json({ deleted: result });
});

router.get("/records", async (req, res) => {
	const records = await loadRecords();
	res.json({ records });
});

export default router;
