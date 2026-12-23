import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../services/api";
import LoadingSpinner from "../components/LoadingSpinner";
import { formatCurrency, resolveImage } from "../utils/helpers";
import { useAuth } from "../context/AuthContext";

export default function FruitDetailsPage() {
  const { id } = useParams();
  const [fruit, setFruit] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const { user } = useAuth();

  useEffect(() => {
    api.get(`/products/${id}`).then((res) => setFruit(res.data.product || res.data.fruit));
  }, [id]);

  const addToCart = async () => {
    if (!user) return toast.error("Please login first");
    if (user.role !== "customer") return toast.error("Only customers can add to cart");

    try {
      const { data } = await api.post("/cart/items", { fruitId: fruit._id, quantity });
      toast.success(data.message);
    } catch (error) {
      toast.error(error.response?.data?.message || "Could not add to cart");
    }
  };

  const mapLink = fruit?.shop?.location?.lat && fruit?.shop?.location?.lng
    ? `https://www.google.com/maps?q=${fruit.shop.location.lat},${fruit.shop.location.lng}`
    : null;

  if (!fruit) return <LoadingSpinner text="Loading product details..." />;

  return (
    <div className="container-app py-10">
      <div className="grid gap-8 md:grid-cols-2">
        <img src={resolveImage(fruit.image)} alt={fruit.name} className="h-[420px] w-full rounded-3xl object-cover card" />
        <div className="card p-8">
          <span className="badge">{fruit.category?.replaceAll("_", " ")}</span>
          <h1 className="mt-4 text-4xl font-bold">{fruit.name}</h1>
          <p className="mt-4 text-slate-600">{fruit.description}</p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <Info label="Price" value={formatCurrency(fruit.price)} />
            <Info label="Available Stock" value={`${fruit.stock} ${fruit.unit || ""}`.trim()} />
            <Info label="Shop Name" value={fruit.shop?.shopName} />
            <Info label="Location" value={`${fruit.shop?.city}, ${fruit.shop?.area}`} />
          </div>

          <div className="mt-6 rounded-2xl bg-slate-50 p-4 space-y-2">
            <p className="font-semibold">Shop Details</p>
            <p className="text-slate-600">{fruit.shop?.address}</p>
            {fruit.shop?.phone && <p className="text-slate-600">Phone: {fruit.shop.phone}</p>}
            {fruit.shop?.shopCategory && <p className="text-slate-600">Shop type: {fruit.shop.shopCategory.replaceAll("_", " ")}</p>}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <input type="number" min="1" max={fruit.stock}
              value={quantity}
              onChange={(e) => setQuantity(Number(e.target.value))}
              className="input max-w-28" />
            <button onClick={addToCart} className="btn btn-primary">Add to Cart</button>
            {mapLink && <a href={mapLink} target="_blank" rel="noreferrer" className="btn btn-secondary">Open Map</a>}
          </div>
        </div>
      </div>
    </div>
  );
}

function Info({ label, value }) {
  return (
    <div className="rounded-2xl bg-slate-50 p-4">
      <p className="text-sm text-slate-500">{label}</p>
      <p className="mt-1 font-semibold text-slate-900">{value}</p>
    </div>
  );
}
