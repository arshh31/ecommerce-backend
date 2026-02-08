const mongoose = require("mongoose");

const cartSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", unique: true },
  items: [
    {
      item: { type: mongoose.Schema.Types.ObjectId, ref: "Item" }
    }
  ]
});

module.exports = mongoose.model("Cart", cartSchema);
