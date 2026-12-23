import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import api from "../services/api";
import LoadingSpinner from "../components/LoadingSpinner";
import { formatCurrency, resolveImage } from "../utils/helpers";

const initialProduct = {
  name: "", description: "", price: "", stock: "", category: "fruits", unit: "piece", image: "", isBestSellingManual: false, isAvailable: true
};

const productCategories = ["fruits", "vegetables", "grocery", "clothes", "fast_food", "dairy", "bakery", "other"];
const units = ["piece", "kg", "packet", "dozen", "plate", "box", "pair", "set", "liter"];

export default function OwnerDashboardPage() {
  const [data, setData] = useState(null);
  const [form, setForm] = useState(initialProduct);
  const [imageFile, setImageFile] = useState(null);
  const [editingId, setEditingId] = useState("");

  const fetchDashboard = async () => {
    const { data } = await api.get("/shops/dashboard");
    setData(data);
  };

  useEffect(() => { fetchDashboard(); }, []);

  const submitProduct = async (e) => {
    e.preventDefault();
    try {
      const payload = new FormData();
      Object.entries(form).forEach(([key, value]) => payload.append(key, value));
      if (imageFile) payload.append("image", imageFile);

      if (editingId) {
        await api.put(`/products/${editingId}`, payload, { headers: { "Content-Type": "multipart/form-data" } });
        toast.success("Product updated");
      } else {
        await api.post("/products", payload, { headers: { "Content-Type": "multipart/form-data" } });
        toast.success("Product added");
      }

      setForm(initialProduct);
      setImageFile(null);
      setEditingId("");
      fetchDashboard();
    } catch (error) {
      toast.error(error.response?.data?.message || "Could not save product");
    }
  };

  const editProduct = (product) => {
    setEditingId(product._id);
    setForm({
      name: product.name,
      description: product.description,
      price: product.price,
      stock: product.stock,
      category: product.category,
      unit: product.unit || "piece",
      image: product.image.startsWith("http") ? product.image : "",
      isBestSellingManual: product.isBestSellingManual,
      isAvailable: product.isAvailable ?? true
    });
  };

  const deleteProduct = async (id) => {
    if (!confirm("Delete this product?")) return;
    await api.delete(`/products/${id}`);
    toast.success("Product deleted");
    fetchDashboard();
  };

  if (!data) return <LoadingSpinner text="Loading owner dashboard..." />;

  const products = data.products || data.fruits || [];

  return (
    <div className="container-app py-10">
      <div className="grid gap-6 md:grid-cols-3">
        <StatCard label="Total Products" value={data.summary.totalProducts || data.summary.totalFruits || 0} />
        <StatCard label="Total Orders" value={data.summary.totalOrders} />
        <StatCard label="Total Sales" value={formatCurrency(data.summary.totalSales)} />
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1.1fr_1.4fr]">
        <div className="card p-6">
          <h2 className="text-2xl font-bold">{editingId ? "Edit Product" : "Add New Product"}</h2>
          <p className="mt-2 text-slate-600">Upload products with price, stock, category, unit, and image.</p>

          <form onSubmit={submitProduct} className="mt-6 grid gap-4">
            <input className="input" placeholder="Product name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
            <textarea className="input min-h-28" placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
            <div className="grid gap-4 md:grid-cols-2">
              <input className="input" placeholder="Price" type="number" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} required />
              <input className="input" placeholder="Stock" type="number" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} required />
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <select className="input" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                {productCategories.map((category) => <option key={category} value={category}>{category.replaceAll("_", " ")}</option>)}
              </select>
              <select className="input" value={form.unit} onChange={(e) => setForm({ ...form, unit: e.target.value })}>
                {units.map((unit) => <option key={unit} value={unit}>{unit}</option>)}
              </select>
            </div>
            <input className="input" placeholder="Image URL (optional)" value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} />
            <input className="input" type="file" accept="image/*" onChange={(e) => setImageFile(e.target.files?.[0] || null)} />
            <label className="flex items-center gap-3 text-sm text-slate-700">
              <input type="checkbox" checked={form.isBestSellingManual} onChange={(e) => setForm({ ...form, isBestSellingManual: e.target.checked })} />
              Mark as featured / best-selling
            </label>
            <label className="flex items-center gap-3 text-sm text-slate-700">
              <input type="checkbox" checked={form.isAvailable} onChange={(e) => setForm({ ...form, isAvailable: e.target.checked })} />
              Product available for customers
            </label>
            <button className="btn btn-primary">{editingId ? "Update Product" : "Add Product"}</button>
          </form>
        </div>

        <div className="card p-6">
          <h2 className="text-2xl font-bold">Your Product Listings</h2>
          <div className="mt-6 space-y-4">
            {products.map((product) => (
              <div key={product._id} className="flex gap-4 rounded-2xl bg-slate-50 p-4">
                <img src={resolveImage(product.image)} alt={product.name} className="h-24 w-24 rounded-2xl object-cover" />
                <div className="flex-1">
                  <h3 className="font-semibold">{product.name}</h3>
                  <p className="text-sm text-slate-500 capitalize">{product.category?.replaceAll("_", " ")}</p>
                  <p className="mt-1 font-bold text-emerald-700">{formatCurrency(product.price)}</p>
                  <p className="text-sm text-slate-500">Stock: {product.stock} • Unit: {product.unit || "piece"} • Sold: {product.soldCount}</p>
                </div>
                <div className="flex flex-col gap-2">
                  <button className="btn btn-secondary" onClick={() => editProduct(product)}>Edit</button>
                  <button className="btn bg-red-600 text-white hover:bg-red-700" onClick={() => deleteProduct(product._id)}>Delete</button>
                </div>
              </div>
            ))}
          </div>
          {products.length === 0 && <p className="mt-4 text-slate-500">No products uploaded yet.</p>}
        </div>
      </div>
    </div>
  );
}

function StatCard({ label, value }) {
  return (
    <div className="card p-6">
      <p className="text-sm text-slate-500">{label}</p>
      <p className="mt-2 text-3xl font-bold">{value}</p>
    </div>
  );
}
