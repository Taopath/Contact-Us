export default async function requireAdmin(req, res, next) {
	if (req.session?.isAdmin == true) return next();
	req.session.nextUrl = req.originalUrl;
	res.redirect("/auth/login");
}
