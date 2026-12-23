import { Link } from "react-router-dom";
import { formatCurrency, resolveImage } from "../utils/helpers";

export default function FruitCard({ fruit, compact = false }) {
  const mapLink = fruit.shop?.location?.lat && fruit.shop?.location?.lng
    ? `https://www.google.com/maps?q=${fruit.shop.location.lat},${fruit.shop.location.lng}`
    : null;

  return (
    <div className="card overflow-hidden">
      <img
        src={resolveImage(fruit.image)}
        alt={fruit.name}
        className={`w-full object-cover ${compact ? "h-36" : "h-48"}`}
      />
      <div className="space-y-3 p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-lg font-semibold text-slate-900">{fruit.name}</h3>
            <p className="text-sm text-slate-500">{fruit.shop?.shopName}</p>
          </div>
          <span className="badge">{fruit.category?.replaceAll("_", " ")}</span>
        </div>
        <div className="flex items-center justify-between">
          <p className="text-xl font-bold text-emerald-700">{formatCurrency(fruit.price)}</p>
          <p className="text-sm text-slate-500">Stock: {fruit.stock} {fruit.unit ? `• ${fruit.unit}` : ""}</p>
        </div>
        <p className="line-clamp-2 text-sm text-slate-600">{fruit.description}</p>
        <p className="text-sm text-slate-500">{fruit.shop?.city}, {fruit.shop?.area}</p>
        <div className="grid gap-2 sm:grid-cols-2">
          <Link to={`/products/${fruit._id}`} className="btn btn-primary w-full">View Details</Link>
          {mapLink ? (
            <a href={mapLink} target="_blank" rel="noreferrer" className="btn btn-secondary w-full">View Map</a>
          ) : (
            <span className="btn btn-secondary w-full opacity-60">Map N/A</span>
          )}
        </div>
      </div>
    </div>
  );
}
