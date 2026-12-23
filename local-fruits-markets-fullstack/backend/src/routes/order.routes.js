import express from "express";
import Cart from "../models/Cart.js";
import Order from "../models/Order.js";
import Fruit from "../models/Fruit.js";
import { protect, allowRoles } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/", protect, allowRoles("customer"), async (req, res) => {
  const cart = await Cart.findOne({ user: req.user._id }).populate({
    path: "items.fruit",
    populate: { path: "shop", select: "shopName address city area" }
  });

  if (!cart || cart.items.length === 0) {
    return res.status(400).json({ success: false, message: "Your cart is empty" });
  }

  const { shippingAddress } = req.body;

  const orderItems = [];
  let totalAmount = 0;

  for (const item of cart.items) {
    const fruit = await Fruit.findById(item.fruit._id);
    if (!fruit || fruit.stock < item.quantity) {
      return res.status(400).json({ success: false, message: `${item.fruit.name} is out of stock or unavailable` });
    }

    fruit.stock -= item.quantity;
    fruit.soldCount += item.quantity;
    await fruit.save();

    orderItems.push({
      fruit: fruit._id,
      shop: fruit.shop,
      name: fruit.name,
      image: fruit.image,
      price: fruit.price,
      quantity: item.quantity
    });

    totalAmount += fruit.price * item.quantity;
  }

  const order = await Order.create({
    customer: req.user._id,
    items: orderItems,
    shippingAddress,
    totalAmount
  });

  cart.items = [];
  await cart.save();

  res.status(201).json({ success: true, message: "Order placed successfully", order });
});

router.get("/my", protect, allowRoles("customer"), async (req, res) => {
  const orders = await Order.find({ customer: req.user._id }).sort({ createdAt: -1 });
  res.json({ success: true, orders });
});

router.get("/owner", protect, allowRoles("shop_owner"), async (req, res) => {
  const orders = await Order.find({}).sort({ createdAt: -1 }).populate("customer", "name email phone");
  const filtered = orders.filter(order =>
    order.items.some(item => String(item.shop) === String(req.user._id) || item.shop?.owner === req.user._id)
  );

  // Better owner filtering by querying fruits once.
  const ownerFruitIds = (await Fruit.find({ owner: req.user._id }).select("_id")).map(f => String(f._id));
  const ownerOrders = orders
    .map(order => ({
      ...order.toObject(),
      items: order.items.filter(item => ownerFruitIds.includes(String(item.fruit)))
    }))
    .filter(order => order.items.length > 0);

  res.json({ success: true, orders: ownerOrders });
});

router.patch("/:id/status", protect, allowRoles("shop_owner"), async (req, res) => {
  const { status } = req.body;
  const allowed = ["pending", "confirmed", "delivered", "cancelled"];

  if (!allowed.includes(status)) {
    return res.status(400).json({ success: false, message: "Invalid status" });
  }

  const order = await Order.findById(req.params.id);
  if (!order) {
    return res.status(404).json({ success: false, message: "Order not found" });
  }

  const ownerFruitIds = (await Fruit.find({ owner: req.user._id }).select("_id")).map(f => String(f._id));
  const hasOwnerItem = order.items.some(item => ownerFruitIds.includes(String(item.fruit)));

  if (!hasOwnerItem) {
    return res.status(403).json({ success: false, message: "You cannot update this order" });
  }

  order.status = status;
  await order.save();

  res.json({ success: true, message: "Order status updated", order });
});

export default router;
