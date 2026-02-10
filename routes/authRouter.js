import express from "express";
import path from "node:path";
import { publicDir } from "../extras/directories.js";
import requireAdmin from "../middleware/requireAdmin.js";
import {
	verifyCredentials,
	setCredentials,
} from "../controllers/authController.js";

const router = express.Router();

router.get("/login", (req, res) => {
	res.sendFile(path.join(publicDir, "login.html"));
});

router.post("/login", async (req, res) => {
	const { username, password } = req.body;
	const nextUrl = req.session.nextUrl || "/admin";
	delete req.session.nextUrl;

	const valid = await verifyCredentials(username, password);
	if (!valid) return res.status(401).json({ message: "Invalid credentials" });

	req.session.isAdmin = true;
	res.json({ message: "Login Succesfull", redirect: nextUrl });
});

router.post("/logout", (req, res) => {
	req.session.destroy(() => {
		res.clearCookie("admin.sid");
		res.json({ status: "logout" });
	});
});

router.get("/update-password", requireAdmin, async (req, res) => {
	res.sendFile(path.join(publicDir, "changePassword.html"));
});

router.post("/update-password", requireAdmin, async (req, res) => {
	const { username, password } = req.body;
	await setCredentials(username, password);
	res.json({ message: "Credentials succesfully updated" });
});

export default router;
