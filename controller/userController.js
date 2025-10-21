
 const getUser = (req, res) => {
  res.json({ name: req.user.displayName });
};


module.exports = getUser;