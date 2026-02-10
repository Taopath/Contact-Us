import fs from "fs/promises";
import path from "node:path";
import bcrypt from "bcrypt";

const secFile = process.env.SEC_FILE
	? process.env.SEC_FILE
	: path.join(process.cwd(), "data", "admin.json");

export async function loadCredentials() {
	try {
		const raw = await fs.readFile(secFile, "utf8");
		const json = JSON.parse(raw);
		return {
			username: json.username,
			passwordHash: json.passwordHash,
		};
	} catch (err) {
		if (err.code !== "ENOENT") {
			throw err;
		}
	}
}

export async function setCredentials(username, password) {
	const passwordHash = await bcrypt.hash(password, 10);
	try {
		const credentials = { username, passwordHash };
		await fs.writeFile(secFile, JSON.stringify(credentials, null, 2), "utf8");
	} catch (err) {
		if (err.code !== "ENOENT") {
			throw err;
		}
	}
}

export async function verifyCredentials(username, password) {
	const credentials = await loadCredentials();

	// We run bcrypt comparison to prevent timing attacks
	const usernameMatch = username === credentials.username;
	const passwordMatch = await bcrypt.compare(
		password,
		credentials.passwordHash,
	);

	return usernameMatch && passwordMatch;
}
