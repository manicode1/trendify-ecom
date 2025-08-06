const express = require("express");
const router = express.Router();
const Order = require("../models/Order");

router.post("/place", async (req, res) => {
  try {
    const { userId, items, totalAmount } = req.body;

    const order = new Order({ userId, items, totalAmount });
    await order.save();

    res.status(201).json({ message: "Order placed successfully", order });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Order placement failed" });
  }
});

module.exports = router;
