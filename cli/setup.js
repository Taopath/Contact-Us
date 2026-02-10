import readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";
import { setCredentials } from "../controllers/authController.js";

const rl = readline.createInterface({ input, output });
const passwordLength = 8;

console.clear();
console.log("Running admin user setup");
console.log("-------------------------");

async function main() {
	const setupPrompt = await rl.question("Set admin user credentials? y/n\n");
	if (setupPrompt === "y") {
		await setupAdminUser();
	} else {
		console.log("Admin user setup aborted");
	}

	rl.close();
}

async function setupAdminUser() {
	console.clear();
	const username = await rl.question("Enter admin username:\n");
	const password = await rl.question("Enter admin user password:\n");

	if (password.length >= passwordLength) {
		const confirmPassword = await rl.question("Confirm admin user password:\n");
		if (password !== confirmPassword) {
			console.log("Entered passwords do not match, please try again.");
			await rl.question("Press any key to continue...");
			await setupAdminUser();
		}
	} else {
		console.log(
			`Password cannot be less than ${passwordLength} characters long, please try again.`,
		);
		await rl.question("Press any key to continue...");
		await setupAdminUser();
	}

	console.clear();

	try {
		await setCredentials(username, password);
		console.log("Admin user credentials set. Setup complete.");
	} catch (err) {
		console.error("Setup failed:", err);
	}
}

main();
