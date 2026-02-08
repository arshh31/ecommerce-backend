const express = require("express");
const Cart = require("../models/Cart");
const auth = require("../middleware/auth");


const router = express.Router();

router.post("/", auth, async (req, res) => {

  const { itemId } = req.body;


  let cart = await Cart.findOne({ user: req.user._id });

  if (!cart) {
    cart = new Cart({
      user: req.user._id,
      items: []
    });
  }

  cart.items.push({ item: itemId });
  await cart.save();

  res.json(cart);
});

router.get("/", auth, async (req, res) => {

  const carts = await Cart.find({ user: req.user._id });
  res.json(carts);
});

module.exports = router;
