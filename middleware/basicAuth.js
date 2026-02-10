import bcrypt from "bcrypt";
import { loadCredentials } from "../controllers/authController.js";

export default async function basicAuth(req, res, next) {
	const secCredentials = await loadCredentials();
	const authHeader = req.headers.authorization;

	if (!authHeader || !authHeader.startsWith("Basic ")) {
		res.setHeader("WWW-Authenticate", 'Basic realm="Admin Area"');
		return res.status(401).send("Authentication required");
	}

	const base64Credentials = authHeader.split(" ")[1];
	const credentials = Buffer.from(base64Credentials, "base64").toString(
		"ascii"
	);
	const [username, password] = credentials.split(":");

	if (username !== secCredentials.username) {
		res.setHeader("WWW-Authenticate", 'Basic realm="Admin Area"');
		return res.status(401).send("Authentication required");
	}

	const match = await bcrypt.compare(password, secCredentials.passwordHash);

	if (!match) {
		res.setHeader("WWW-Authenticate", 'Basic realm="Admin Area"');
		return res.status(401).send("Authentication required");
	}

	next();
}
