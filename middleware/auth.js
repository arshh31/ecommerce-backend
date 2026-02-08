const User = require("../models/User");

module.exports = async function (req, res, next) {

  const token = req.headers.authorization;

  if (!token) {
    return res.status(401).json({ error: "token missing" });
  }

  const user = await User.findOne({ token });

  if (!user) {
    return res.status(401).json({ error: "invalid token" });
  }

  req.user = user;
  next();
};
