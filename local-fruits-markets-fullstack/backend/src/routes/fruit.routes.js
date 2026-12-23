import express from "express";
import Fruit from "../models/Fruit.js";
import ShopProfile from "../models/ShopProfile.js";
import { protect, allowRoles } from "../middleware/auth.middleware.js";
import { upload } from "../middleware/upload.middleware.js";

const router = express.Router();

function buildImagePath(req) {
  if (!req.file) return "";
  return `/uploads/${req.file.filename}`;
}

router.get("/", async (req, res) => {
  const {
    search = "",
    category,
    city,
    area,
    shopCategory,
    minPrice,
    maxPrice,
    owner,
    sort = "recent",
    page = 1,
    limit = 12
  } = req.query;

  const query = {};
  if (search) {
    query.$or = [
      { name: { $regex: search, $options: "i" } },
      { description: { $regex: search, $options: "i" } },
      { category: { $regex: search, $options: "i" } }
    ];
  }
  if (category && category !== "all") query.category = category;
  if (owner) query.owner = owner;
  if (minPrice || maxPrice) {
    query.price = {};
    if (minPrice) query.price.$gte = Number(minPrice);
    if (maxPrice) query.price.$lte = Number(maxPrice);
  }

  const shopQuery = {};
  if (city) shopQuery.city = { $regex: city, $options: "i" };
  if (area) shopQuery.area = { $regex: area, $options: "i" };
  if (shopCategory && shopCategory !== "all") shopQuery.shopCategory = shopCategory;

  if (Object.keys(shopQuery).length > 0) {
    const shops = await ShopProfile.find(shopQuery).select("_id");
    query.shop = { $in: shops.map((s) => s._id) };
  }

  const sortOptions = {
    "best-selling": { soldCount: -1, isBestSellingManual: -1, createdAt: -1 },
    recent: { createdAt: -1 },
    price_asc: { price: 1 },
    price_desc: { price: -1 }
  };

  const pageNum = Number(page);
  const limitNum = Number(limit);

  const [products, total] = await Promise.all([
    Fruit.find(query)
      .populate("shop", "shopName address city area image about shopCategory phone location")
      .populate("owner", "name email")
      .sort(sortOptions[sort] || sortOptions.recent)
      .skip((pageNum - 1) * limitNum)
      .limit(limitNum),
    Fruit.countDocuments(query)
  ]);

  res.json({
    success: true,
    products,
    fruits: products,
    pagination: {
      total,
      page: pageNum,
      pages: Math.ceil(total / limitNum),
      limit: limitNum
    }
  });
});

router.get("/homepage", async (_req, res) => {
  const [bestSelling, recent, popularShops, nearYou] = await Promise.all([
    Fruit.find().populate("shop", "shopName address city area shopCategory").sort({ soldCount: -1, isBestSellingManual: -1, createdAt: -1 }).limit(8),
    Fruit.find().populate("shop", "shopName address city area shopCategory").sort({ createdAt: -1 }).limit(8),
    ShopProfile.find().sort({ isPopular: -1, createdAt: -1 }).limit(6),
    Fruit.find().populate("shop", "shopName address city area shopCategory").sort({ createdAt: -1 }).limit(8)
  ]);

  res.json({ success: true, bestSelling, recent, popularShops, nearYou });
});

router.get("/:id", async (req, res) => {
  const product = await Fruit.findById(req.params.id)
    .populate("shop", "shopName address city area image about shopCategory phone location")
    .populate("owner", "name email");

  if (!product) {
    return res.status(404).json({ success: false, message: "Product not found" });
  }

  res.json({ success: true, product, fruit: product });
});

router.post("/", protect, allowRoles("shop_owner"), upload.single("image"), async (req, res) => {
  const shop = await ShopProfile.findOne({ owner: req.user._id });
  if (!shop) {
    return res.status(400).json({ success: false, message: "Shop profile is required before adding products" });
  }

  const image = buildImagePath(req) || req.body.image || "";
  const product = await Fruit.create({
    owner: req.user._id,
    shop: shop._id,
    name: req.body.name,
    image,
    description: req.body.description,
    price: Number(req.body.price),
    stock: Number(req.body.stock),
    category: req.body.category,
    unit: req.body.unit || "piece",
    isAvailable: req.body.isAvailable === undefined ? true : (req.body.isAvailable === "true" || req.body.isAvailable === true),
    isBestSellingManual: req.body.isBestSellingManual === "true" || req.body.isBestSellingManual === true
  });

  const populated = await Fruit.findById(product._id).populate("shop", "shopName address city area shopCategory");
  res.status(201).json({ success: true, message: "Product added", product: populated, fruit: populated });
});

router.put("/:id", protect, allowRoles("shop_owner"), upload.single("image"), async (req, res) => {
  const product = await Fruit.findOne({ _id: req.params.id, owner: req.user._id });
  if (!product) {
    return res.status(404).json({ success: false, message: "Product not found" });
  }

  product.name = req.body.name || product.name;
  product.description = req.body.description ?? product.description;
  product.price = req.body.price ? Number(req.body.price) : product.price;
  product.stock = req.body.stock ? Number(req.body.stock) : product.stock;
  product.category = req.body.category || product.category;
  product.unit = req.body.unit || product.unit;
  product.isAvailable = req.body.isAvailable !== undefined
    ? (req.body.isAvailable === "true" || req.body.isAvailable === true)
    : product.isAvailable;
  product.isBestSellingManual = req.body.isBestSellingManual !== undefined
    ? (req.body.isBestSellingManual === "true" || req.body.isBestSellingManual === true)
    : product.isBestSellingManual;

  if (req.file) {
    product.image = buildImagePath(req);
  } else if (req.body.image) {
    product.image = req.body.image;
  }

  await product.save();
  const populated = await Fruit.findById(product._id).populate("shop", "shopName address city area shopCategory");
  res.json({ success: true, message: "Product updated", product: populated, fruit: populated });
});

router.delete("/:id", protect, allowRoles("shop_owner"), async (req, res) => {
  const product = await Fruit.findOneAndDelete({ _id: req.params.id, owner: req.user._id });
  if (!product) {
    return res.status(404).json({ success: false, message: "Product not found" });
  }

  res.json({ success: true, message: "Product deleted" });
});

export default router;
