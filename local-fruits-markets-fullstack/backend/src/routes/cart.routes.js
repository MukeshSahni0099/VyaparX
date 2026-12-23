import express from "express";
import Cart from "../models/Cart.js";
import Fruit from "../models/Fruit.js";
import { protect, allowRoles } from "../middleware/auth.middleware.js";

const router = express.Router();

async function getOrCreateCart(userId) {
  let cart = await Cart.findOne({ user: userId }).populate({
    path: "items.fruit",
    populate: { path: "shop", select: "shopName address city area" }
  });

  if (!cart) {
    cart = await Cart.create({ user: userId, items: [] });
    cart = await Cart.findOne({ user: userId }).populate({
      path: "items.fruit",
      populate: { path: "shop", select: "shopName address city area" }
    });
  }

  return cart;
}

router.get("/", protect, allowRoles("customer"), async (req, res) => {
  const cart = await getOrCreateCart(req.user._id);
  res.json({ success: true, cart });
});

router.post("/items", protect, allowRoles("customer"), async (req, res) => {
  const { fruitId, quantity = 1 } = req.body;

  const fruit = await Fruit.findById(fruitId);
  if (!fruit) {
    return res.status(404).json({ success: false, message: "Fruit not found" });
  }

  if (fruit.stock < quantity) {
    return res.status(400).json({ success: false, message: "Not enough stock available" });
  }

  let cart = await Cart.findOne({ user: req.user._id });
  if (!cart) cart = await Cart.create({ user: req.user._id, items: [] });

  const existingItem = cart.items.find(item => item.fruit.toString() === fruitId);

  if (existingItem) {
    existingItem.quantity += Number(quantity);
  } else {
    cart.items.push({ fruit: fruitId, quantity: Number(quantity) });
  }

  await cart.save();

  const populated = await getOrCreateCart(req.user._id);
  res.json({ success: true, message: "Added to cart", cart: populated });
});

router.put("/items/:fruitId", protect, allowRoles("customer"), async (req, res) => {
  const { quantity } = req.body;
  const cart = await Cart.findOne({ user: req.user._id });

  if (!cart) {
    return res.status(404).json({ success: false, message: "Cart not found" });
  }

  const item = cart.items.find(i => i.fruit.toString() === req.params.fruitId);
  if (!item) {
    return res.status(404).json({ success: false, message: "Item not found in cart" });
  }

  if (Number(quantity) <= 0) {
    cart.items = cart.items.filter(i => i.fruit.toString() !== req.params.fruitId);
  } else {
    item.quantity = Number(quantity);
  }

  await cart.save();

  const populated = await getOrCreateCart(req.user._id);
  res.json({ success: true, message: "Cart updated", cart: populated });
});

router.delete("/items/:fruitId", protect, allowRoles("customer"), async (req, res) => {
  const cart = await Cart.findOne({ user: req.user._id });
  if (!cart) {
    return res.status(404).json({ success: false, message: "Cart not found" });
  }

  cart.items = cart.items.filter(i => i.fruit.toString() !== req.params.fruitId);
  await cart.save();

  const populated = await getOrCreateCart(req.user._id);
  res.json({ success: true, message: "Item removed", cart: populated });
});

export default router;
