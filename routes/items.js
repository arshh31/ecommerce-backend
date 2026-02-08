const express = require("express");
const Item = require("../models/Item");

const router = express.Router();

router.post("/", async (req, res) => {

if (Array.isArray(req.body)) {
    const items = await Item.insertMany(req.body);
    return res.json(items);
  }

  const item = new Item(req.body);
  await item.save();
  res.json(item);
});

router.get("/", async (req, res) => {

  const items = await Item.find();
  res.json(items);
});

module.exports = router;
