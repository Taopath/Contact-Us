import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const publicDir =
	path.resolve(process.env.PUBLIC_DIR) || path.join(__dirname, "public");
export const dataDir =
	path.resolve(process.env.DATA_DIR) || path.join(__dirname, "data");
export const recordsFile =
	path.resolve(process.env.REC_FILE) || path.join(dataDir, "records.json");
