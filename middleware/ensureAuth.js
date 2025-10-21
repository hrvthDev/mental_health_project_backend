 function ensureAuth(req, res, next) {
  if (req.isAuthenticated()) return next();
  res.status(401).json({ error: "Bejelentkezés szükséges" });
}


module.exports = ensureAuth;