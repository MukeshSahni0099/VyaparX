import { useEffect, useState } from "react";
import api from "../services/api";
import FruitCard from "../components/FruitCard";
import LoadingSpinner from "../components/LoadingSpinner";

const defaultFilters = {
  search: "",
  category: "",
  city: "",
  area: "",
  minPrice: "",
  maxPrice: "",
  sort: "best-selling",
  page: 1
};

const categoryOptions = [
  "fruits",
  "vegetables",
  "grocery",
  "clothes",
  "fast_food",
  "dairy",
  "bakery",
  "other"
];

export default function FruitListPage() {
  const [filters, setFilters] = useState(defaultFilters);
  const [loading, setLoading] = useState(true);
  const [result, setResult] = useState({ products: [], pagination: {} });

  const fetchProducts = async (activeFilters = filters) => {
    setLoading(true);
    const { data } = await api.get("/products", { params: activeFilters });
    setResult({ products: data.products || data.fruits || [], pagination: data.pagination || {} });
    setLoading(false);
  };

  useEffect(() => {
    fetchProducts();
  }, [filters.page]);

  const applyFilters = (e) => {
    e.preventDefault();
    const nextFilters = { ...filters, page: 1 };
    setFilters(nextFilters);
    fetchProducts(nextFilters);
  };

  return (
    <div className="container-app py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Browse Products</h1>
        <p className="text-slate-600">Search products by name, category, city, area, and price.</p>
      </div>

      <form onSubmit={applyFilters} className="card mb-8 grid gap-4 p-6 md:grid-cols-6">
        <input className="input md:col-span-2" placeholder="Search product name"
          value={filters.search} onChange={(e) => setFilters({ ...filters, search: e.target.value })} />
        <select className="input"
          value={filters.category} onChange={(e) => setFilters({ ...filters, category: e.target.value })}>
          <option value="">All categories</option>
          {categoryOptions.map((category) => <option key={category} value={category}>{category.replaceAll("_", " ")}</option>)}
        </select>
        <input className="input" placeholder="City"
          value={filters.city} onChange={(e) => setFilters({ ...filters, city: e.target.value })} />
        <input className="input" placeholder="Area"
          value={filters.area} onChange={(e) => setFilters({ ...filters, area: e.target.value })} />
        <input className="input" type="number" placeholder="Min price"
          value={filters.minPrice} onChange={(e) => setFilters({ ...filters, minPrice: e.target.value })} />
        <input className="input" type="number" placeholder="Max price"
          value={filters.maxPrice} onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value })} />
        <select className="input md:col-span-2"
          value={filters.sort} onChange={(e) => setFilters({ ...filters, sort: e.target.value })}>
          <option value="best-selling">Best Selling</option>
          <option value="recent">Recently Added</option>
          <option value="price_asc">Price Low to High</option>
          <option value="price_desc">Price High to Low</option>
        </select>
        <button className="btn btn-primary">Apply Filters</button>
      </form>

      {loading ? <LoadingSpinner text="Finding products..." /> : (
        <>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {result.products.map((fruit) => <FruitCard key={fruit._id} fruit={fruit} />)}
          </div>
          {result.products.length === 0 && <div className="card p-8 text-center text-slate-500">No products found.</div>}

          <div className="mt-8 flex items-center justify-center gap-3">
            <button
              className="btn btn-secondary"
              disabled={filters.page <= 1}
              onClick={() => setFilters((prev) => ({ ...prev, page: prev.page - 1 }))}
            >
              Previous
            </button>
            <span className="text-sm text-slate-600">
              Page {result.pagination.page || 1} of {result.pagination.pages || 1}
            </span>
            <button
              className="btn btn-secondary"
              disabled={(result.pagination.page || 1) >= (result.pagination.pages || 1)}
              onClick={() => setFilters((prev) => ({ ...prev, page: prev.page + 1 }))}
            >
              Next
            </button>
          </div>
        </>
      )}
    </div>
  );
}
