const express = require("express");
const crypto = require("crypto");
const User = require("../models/User");

const router = express.Router();


router.post("/", async (req, res) => {

  const user = new User({
    username: req.body.username,
    password: req.body.password
  });

  await user.save();
  res.json(user);
});


router.get("/", async (req, res) => {

  const users = await User.find();
  res.json(users);
});


router.post("/login", async (req, res) => {

  const { username, password } = req.body;

  const user = await User.findOne({ username, password });

  if (!user) {
    return res.status(401).json({ error: "invalid" });
  }

  const token = crypto.randomUUID();
  user.token = token;
  await user.save();

  res.json({ token });
});

module.exports = router;
