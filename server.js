const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const users = require("./routes/users");
const items = require("./routes/items");
const carts = require("./routes/carts");
const orders = require("./routes/orders");
const app = express();

app.use(cors());
app.use(express.json());
app.use("/users", users);
app.use("/items", items);
app.use("/carts", carts);
app.use("/orders", orders);


mongoose.connect("mongodb://127.0.0.1:27017/shop")
  .then(() => console.log("DB connected"));

app.listen(8080, () => {
  console.log("Server running on 8080");
});
