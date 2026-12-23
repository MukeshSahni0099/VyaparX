import express from "express";
import User from "../models/User.js";
import ShopProfile from "../models/ShopProfile.js";
import { generateToken } from "../utils/generateToken.js";
import { protect } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/signup", async (req, res) => {
  const {
    name, email, password, role,
    phone, shopName, address, city, area, about
  } = req.body;

  if (!name || !email || !password || !role) {
    return res.status(400).json({ success: false, message: "Name, email, password and role are required" });
  }

  if (!["customer", "shop_owner"].includes(role)) {
    return res.status(400).json({ success: false, message: "Invalid role" });
  }

  if (role === "shop_owner" && (!shopName || !address || !city || !area)) {
    return res.status(400).json({ success: false, message: "Shop details are required for shop owners" });
  }

  const existing = await User.findOne({ email });
  if (existing) {
    return res.status(409).json({ success: false, message: "Email already exists" });
  }

  const user = await User.create({ name, email, password, role, phone });

  if (role === "shop_owner") {
    await ShopProfile.create({
      owner: user._id,
      shopName,
      address,
      city,
      area,
      about: about || ""
    });
  }

  const token = generateToken(user);

  res.status(201).json({
    success: true,
    message: "Account created successfully",
    token,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      phone: user.phone
    }
  });
});

router.post("/login", async (req, res) => {
  const { email, password, role } = req.body;

  const user = await User.findOne({ email });
  if (!user || !(await user.matchPassword(password))) {
    return res.status(401).json({ success: false, message: "Invalid credentials" });
  }

  if (role && user.role !== role) {
    return res.status(401).json({ success: false, message: "Please use the correct role login" });
  }

  const token = generateToken(user);

  res.json({
    success: true,
    message: "Login successful",
    token,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      phone: user.phone
    }
  });
});

router.get("/me", protect, async (req, res) => {
  const user = req.user.toObject();
  let shop = null;

  if (user.role === "shop_owner") {
    shop = await ShopProfile.findOne({ owner: user._id });
  }

  res.json({
    success: true,
    user,
    shop
  });
});

router.put("/me", protect, async (req, res) => {
  const user = await User.findById(req.user._id);
  const { name, phone, avatar } = req.body;

  user.name = name || user.name;
  user.phone = phone || user.phone;
  user.avatar = avatar || user.avatar;

  if (req.body.password) {
    user.password = req.body.password;
  }

  await user.save();

  res.json({
    success: true,
    message: "Profile updated",
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      phone: user.phone,
      avatar: user.avatar
    }
  });
});

export default router;
