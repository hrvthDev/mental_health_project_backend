const passport = require("passport");

const googleAuth = passport.authenticate("google", { scope: ["profile"] });

const googleCallback = passport.authenticate("google", { failureRedirect: "/" });

const googleRedirect = (req, res) => {
  res.redirect("/");
};

module.exports = { googleAuth, googleCallback, googleRedirect };
