import mongoose from "mongoose";

const shopProfileSchema = new mongoose.Schema({
  owner: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, unique: true },
  shopName: { type: String, required: true, trim: true },
  shopCategory: {
    type: String,
    trim: true,
    enum: ["fruits", "vegetables", "grocery", "clothes", "fast_food", "dairy", "bakery", "mixed", "other"],
    default: "mixed"
  },
  address: { type: String, required: true, trim: true },
  city: { type: String, required: true, trim: true },
  area: { type: String, required: true, trim: true },
  phone: { type: String, default: "", trim: true },
  about: { type: String, default: "" },
  image: { type: String, default: "" },
  isPopular: { type: Boolean, default: false },
  location: {
    lat: { type: Number, default: null },
    lng: { type: Number, default: null }
  }
}, { timestamps: true });

export default mongoose.model("ShopProfile", shopProfileSchema);
