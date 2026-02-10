import express from "express";
import crypto from "node:crypto";
import { publicDir } from "../extras/directories.js";
import { join } from "node:path";
import { saveRecord } from "../controllers/recordController.js";

const router = express.Router();

router.get("/", (req, res) => {
	res.status(200).sendFile(join(publicDir, "contact-us.html"));
});

router.post("/", async (req, res) => {
	const timestamp = new Date().toISOString();
	const id = crypto.randomUUID();
	const data = { id, ...req.body, timestamp };
	const message = "Thank you, your form submission has been received";
	await saveRecord(data);
	res.status(201).json({ message });
});

export default router;
