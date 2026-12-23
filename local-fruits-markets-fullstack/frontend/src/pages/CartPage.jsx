import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../services/api";
import LoadingSpinner from "../components/LoadingSpinner";
import { formatCurrency, resolveImage } from "../utils/helpers";

export default function CartPage() {
  const [loading, setLoading] = useState(true);
  const [cart, setCart] = useState(null);

  const fetchCart = async () => {
    setLoading(true);
    try {
      const { data } = await api.get("/cart");
      setCart(data.cart);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchCart(); }, []);

  const total = useMemo(() => {
    return (cart?.items || []).reduce((sum, item) => sum + item.fruit.price * item.quantity, 0);
  }, [cart]);

  const updateQty = async (fruitId, quantity) => {
    try {
      const { data } = await api.put(`/cart/items/${fruitId}`, { quantity });
      setCart(data.cart);
    } catch (error) {
      toast.error(error.response?.data?.message || "Could not update cart");
    }
  };

  const removeItem = async (fruitId) => {
    const { data } = await api.delete(`/cart/items/${fruitId}`);
    setCart(data.cart);
    toast.success("Item removed");
  };

  if (loading) return <LoadingSpinner text="Loading cart..." />;

  return (
    <div className="container-app py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Your Cart</h1>
        <p className="text-slate-600">Review your fruits and continue to checkout.</p>
      </div>

      {!cart?.items?.length ? (
        <div className="card p-8 text-center">
          <p className="text-slate-600">Your cart is empty.</p>
          <Link to="/fruits" className="btn btn-primary mt-4">Browse Fruits</Link>
        </div>
      ) : (
        <div className="grid gap-8 lg:grid-cols-[2fr_1fr]">
          <div className="space-y-4">
            {cart.items.map((item) => (
              <div key={item.fruit._id} className="card flex gap-4 p-4">
                <img src={resolveImage(item.fruit.image)} alt={item.fruit.name} className="h-24 w-24 rounded-2xl object-cover" />
                <div className="flex-1">
                  <h3 className="font-semibold">{item.fruit.name}</h3>
                  <p className="text-sm text-slate-500">{item.fruit.shop?.shopName}</p>
                  <p className="mt-2 font-bold text-emerald-700">{formatCurrency(item.fruit.price)}</p>
                </div>
                <div className="flex flex-col items-end gap-3">
                  <input type="number" min="1" className="input max-w-24"
                    value={item.quantity}
                    onChange={(e) => updateQty(item.fruit._id, Number(e.target.value))} />
                  <button onClick={() => removeItem(item.fruit._id)} className="text-sm font-semibold text-red-600">Remove</button>
                </div>
              </div>
            ))}
          </div>

          <div className="card h-fit p-6">
            <h2 className="text-xl font-bold">Order Summary</h2>
            <div className="mt-4 flex items-center justify-between text-slate-600">
              <span>Items</span>
              <span>{cart.items.length}</span>
            </div>
            <div className="mt-3 flex items-center justify-between text-lg font-bold">
              <span>Total</span>
              <span>{formatCurrency(total)}</span>
            </div>
            <Link to="/checkout" className="btn btn-primary mt-6 w-full">Proceed to Checkout</Link>
          </div>
        </div>
      )}
    </div>
  );
}
