import { csrfSync } from "csrf-sync";
const { csrfSynchronisedProtection: csp, generateToken } = csrfSync();
const unsafeMethods = new Set(["POST", "PUT", "PATCH", "DELETE"]);

export { generateToken };
export default function csrfProtect(req, res, next) {
	if (req.method === "OPTIONS") return next();
	if (unsafeMethods.has(req.method)) return csp(req, res, next);
	next();
}
