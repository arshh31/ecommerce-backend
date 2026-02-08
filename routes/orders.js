const express = require("express");
const Cart = require("../models/Cart");
const Order = require("../models/Order");
const auth = require("../middleware/auth");

const router = express.Router();

router.post("/", auth, async (req, res) => {

  const { cartId } = req.body;

  const cart = await Cart.findById(cartId);

  if (!cart)
    return res.status(400).json({ error: "cart not found" });

  if (cart.user.toString() !== req.user._id.toString())
    return res.status(401).json({ error: "not your cart" });

  const order = new Order({
    user: req.user._id,
    items: cart.items
  });

  await order.save();
  await Cart.deleteOne({ _id: cart._id });

  res.json(order);
});

router.get("/", auth, async (req, res) => {

  const orders = await Order.find({ user: req.user._id });
  res.json(orders);
});

module.exports = router;
