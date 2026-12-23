import express from "express";
import ShopProfile from "../models/ShopProfile.js";
import Fruit from "../models/Fruit.js";
import Order from "../models/Order.js";
import { protect, allowRoles } from "../middleware/auth.middleware.js";

const router = express.Router();

router.get("/", async (_req, res) => {
  const shops = await ShopProfile.find().populate("owner", "name email").sort({ createdAt: -1 });
  res.json({ success: true, shops });
});

router.get("/popular", async (_req, res) => {
  const shops = await ShopProfile.find().sort({ isPopular: -1, createdAt: -1 }).limit(8);
  res.json({ success: true, shops });
});

router.get("/me", protect, allowRoles("shop_owner"), async (req, res) => {
  const shop = await ShopProfile.findOne({ owner: req.user._id });
  res.json({ success: true, shop });
});

router.put("/me", protect, allowRoles("shop_owner"), async (req, res) => {
  const shop = await ShopProfile.findOne({ owner: req.user._id });
  if (!shop) {
    return res.status(404).json({ success: false, message: "Shop not found" });
  }

  const { shopName, shopCategory, address, city, area, phone, about, image, isPopular, location } = req.body;
  shop.shopName = shopName || shop.shopName;
  shop.shopCategory = shopCategory || shop.shopCategory;
  shop.address = address || shop.address;
  shop.city = city || shop.city;
  shop.area = area || shop.area;
  shop.phone = phone ?? shop.phone;
  shop.about = about ?? shop.about;
  shop.image = image ?? shop.image;

  if (typeof isPopular === "boolean") shop.isPopular = isPopular;
  if (typeof isPopular === "string") shop.isPopular = isPopular === "true";

  if (location) {
    shop.location = {
      lat: location.lat === "" || location.lat === null || location.lat === undefined ? null : Number(location.lat),
      lng: location.lng === "" || location.lng === null || location.lng === undefined ? null : Number(location.lng)
    };
  } else {
    if (req.body.lat !== undefined || req.body.lng !== undefined) {
      shop.location = {
        lat: req.body.lat === "" || req.body.lat === null || req.body.lat === undefined ? null : Number(req.body.lat),
        lng: req.body.lng === "" || req.body.lng === null || req.body.lng === undefined ? null : Number(req.body.lng)
      };
    }
  }

  await shop.save();

  res.json({ success: true, message: "Shop profile updated", shop });
});

router.get("/dashboard", protect, allowRoles("shop_owner"), async (req, res) => {
  const shop = await ShopProfile.findOne({ owner: req.user._id });
  const products = await Fruit.find({ owner: req.user._id }).sort({ createdAt: -1 });

  const orders = await Order.find({ "items.shop": shop._id }).sort({ createdAt: -1 });
  const totalSales = orders.reduce((sum, order) => sum + order.totalAmount, 0);

  res.json({
    success: true,
    summary: {
      totalProducts: products.length,
      totalFruits: products.length,
      totalOrders: orders.length,
      totalSales
    },
    products,
    fruits: products,
    orders,
    shop
  });
});

export default router;
