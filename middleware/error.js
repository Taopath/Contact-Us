export default function errorHandler(err, req, res, next) {
	if (err.code === "EBADCSRFTOKEN") {
		return res.status(403).json({ error: "Invalid CSRF Token" });
	}

	console.error(err.stack);
	res.status(500).send("Internal Server Error");
	// or next(err) if you need other error handling
}
