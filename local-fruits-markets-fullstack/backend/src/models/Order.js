import mongoose from "mongoose";

const orderItemSchema = new mongoose.Schema({
  fruit: { type: mongoose.Schema.Types.ObjectId, ref: "Fruit", required: true },
  shop: { type: mongoose.Schema.Types.ObjectId, ref: "ShopProfile", required: true },
  name: String,
  image: String,
  price: Number,
  quantity: Number
}, { _id: false });

const orderSchema = new mongoose.Schema({
  customer: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  items: [orderItemSchema],
  shippingAddress: {
    fullName: String,
    phone: String,
    address: String,
    city: String,
    area: String
  },
  totalAmount: { type: Number, required: true },
  status: {
    type: String,
    enum: ["pending", "confirmed", "delivered", "cancelled"],
    default: "pending"
  }
}, { timestamps: true });

export default mongoose.model("Order", orderSchema);
