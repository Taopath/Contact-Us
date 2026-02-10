import "dotenv/config";
import express from "express";
import session from "express-session";
import path from "node:path";
import authRouter from "./routes/authRouter.js";
import contactRouter from "./routes/contactRouter.js";
import adminRouter from "./routes/adminRouter.js";
import requireAdmin from "./middleware/requireAdmin.js";
import csrfProtect from "./middleware/csrf.js";
import errorHandler from "./middleware/error.js";
import { generateToken } from "./middleware/csrf.js";
import * as dirs from "./extras/directories.js";

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));
app.disable("x-powered-by");
app.use(
	session({
		name: "admin.sid",
		secret: process.env.SESSION_SECRET,
		resave: false,
		saveUninitialized: false,
		rolling: true,
		cookie: {
			httpOnly: true,
			sameSite: "strict",
			secure: process.env.NODE_ENV === "production",
			maxAge: 30 * 60 * 1000,
		},
	}),
);

app.get("/", (req, res) => {
	res.status(200).sendFile(path.join(dirs.publicDir, "index.html"));
});

app.use(csrfProtect);
app.use("/auth", authRouter);
app.use("/contact", contactRouter);
app.use("/admin", requireAdmin, adminRouter);

app.get("/csrf-token", (req, res) => {
	res.set("Cache-Control", "no-store");
	res.json({ csrfToken: generateToken(req) });
});

// Handle all other routes to 404
app.use((req, res) => {
	res.status(404).sendFile(path.join(dirs.publicDir, "404.html"));
});

// Handling Errors
app.use(errorHandler);

app.listen(port, () => {
	console.log(`Server running on localhost:${port}...`);
});
