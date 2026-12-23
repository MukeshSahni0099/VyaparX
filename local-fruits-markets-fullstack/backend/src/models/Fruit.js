import mongoose from "mongoose";

const fruitSchema = new mongoose.Schema({
  owner: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  shop: { type: mongoose.Schema.Types.ObjectId, ref: "ShopProfile", required: true },
  name: { type: String, required: true, trim: true },
  image: { type: String, default: "" },
  description: { type: String, default: "" },
  price: { type: Number, required: true, min: 0 },
  stock: { type: Number, required: true, min: 0 },
  category: {
    type: String,
    required: true,
    trim: true,
    enum: ["fruits", "vegetables", "grocery", "clothes", "fast_food", "dairy", "bakery", "other"]
  },
  unit: {
    type: String,
    trim: true,
    enum: ["kg", "piece", "packet", "dozen", "plate", "box", "pair", "set", "liter"],
    default: "piece"
  },
  soldCount: { type: Number, default: 0 },
  isBestSellingManual: { type: Boolean, default: false },
  isAvailable: { type: Boolean, default: true }
}, { timestamps: true, toJSON: { virtuals: true }, toObject: { virtuals: true } });

fruitSchema.index({ name: "text", category: "text", description: "text" });

fruitSchema.virtual("productName").get(function () {
  return this.name;
});

export default mongoose.model("Fruit", fruitSchema);
