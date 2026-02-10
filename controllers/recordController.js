import fs from "fs/promises";
import path from "node:path";

const RECORDS_FILE = process.env.REC_FILE
	? process.env.REC_FILE
	: path.join(process.cwd(), "data", "records.json");

export async function saveRecord(data) {
	let records = [];

	try {
		const recordFile = await fs.readFile(RECORDS_FILE, "utf8");
		records = JSON.parse(recordFile);
		if (!Array.isArray(records)) {
			throw new Error("ERROR: records.json is not an array!");
		}
	} catch (err) {
		if (err.code !== "ENOENT") {
			throw err;
		}
	}

	records.push(data);
	await fs.writeFile(RECORDS_FILE, JSON.stringify(records, null, 2), "utf8");
}

export async function loadRecords() {
	try {
		const recordFile = await fs.readFile(RECORDS_FILE, "utf8");
		const records = JSON.parse(recordFile);
		return records;
	} catch (err) {
		throw err;
	}
}

export async function deleteRecord(id) {
	try {
		const recordFile = await fs.readFile(RECORDS_FILE, "utf8");
		const originalRecords = JSON.parse(recordFile);
		const filteredRecords = originalRecords.filter(
			(record) => record.id !== id,
		);
		await fs.writeFile(
			RECORDS_FILE,
			JSON.stringify(filteredRecords, null, 2),
			"utf8",
		);
		return true;
	} catch (err) {
		throw err;
	}
}
