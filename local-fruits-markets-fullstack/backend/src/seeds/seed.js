import dotenv from "dotenv";
import { connectDB } from "../config/db.js";
import User from "../models/User.js";
import ShopProfile from "../models/ShopProfile.js";
import Fruit from "../models/Fruit.js";
import Cart from "../models/Cart.js";
import Order from "../models/Order.js";

dotenv.config();

async function seed() {
  await connectDB();

  await Promise.all([
    Order.deleteMany(),
    Cart.deleteMany(),
    Fruit.deleteMany(),
    ShopProfile.deleteMany(),
    User.deleteMany()
  ]);

  const customer = await User.create({
    name: "Asha Customer",
    email: "customer@example.com",
    password: "Password123",
    role: "customer",
    phone: "9999999999"
  });

  const owner = await User.create({
    name: "Ravi Owner",
    email: "owner@example.com",
    password: "Password123",
    role: "shop_owner",
    phone: "8888888888"
  });

  const shop = await ShopProfile.create({
    owner: owner._id,
    shopName: "Hisar Daily Market",
    shopCategory: "mixed",
    address: "12 Market Road, Near Bus Stand",
    city: "Hisar",
    area: "Model Town",
    phone: "8888888888",
    about: "Fresh produce, grocery staples, and daily essentials from a trusted local market.",
    isPopular: true,
    location: { lat: 29.1492, lng: 75.7217 }
  });

  await Fruit.insertMany([
    {
      owner: owner._id,
      shop: shop._id,
      name: "Apple",
      image: "https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?w=800",
      description: "Fresh apples for daily use.",
      price: 120,
      stock: 50,
      category: "fruits",
      unit: "kg",
      soldCount: 14
    },
    {
      owner: owner._id,
      shop: shop._id,
      name: "Banana",
      image: "https://images.unsplash.com/photo-1574226516831-e1dff420e37f?w=800",
      description: "Sweet ripe bananas.",
      price: 60,
      stock: 80,
      category: "fruits",
      unit: "dozen",
      soldCount: 22
    },
    {
      owner: owner._id,
      shop: shop._id,
      name: "Onion",
      image: "https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?w=800",
      description: "Daily kitchen essential.",
      price: 40,
      stock: 100,
      category: "vegetables",
      unit: "kg",
      soldCount: 35,
      isBestSellingManual: true
    },
    {
      owner: owner._id,
      shop: shop._id,
      name: "Rice Packet",
      image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=800",
      description: "Packed rice for home use.",
      price: 70,
      stock: 40,
      category: "grocery",
      unit: "packet",
      soldCount: 9
    }
  ]);

  await Cart.create({ user: customer._id, items: [] });

  console.log("Seeded successfully");
  console.log("Customer -> customer@example.com / Password123");
  console.log("Owner -> owner@example.com / Password123");
  process.exit(0);
}

seed().catch((error) => {
  console.error(error);
  process.exit(1);
});
