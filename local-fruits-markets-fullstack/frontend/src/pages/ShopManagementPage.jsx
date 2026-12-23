import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import api from "../services/api";
import LoadingSpinner from "../components/LoadingSpinner";

const shopTypes = ["mixed", "fruits", "vegetables", "grocery", "clothes", "fast_food", "dairy", "bakery", "other"];

export default function ShopManagementPage() {
  const [shop, setShop] = useState(null);

  useEffect(() => {
    api.get("/shops/me").then((res) => setShop(res.data.shop));
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    try {
      await api.put("/shops/me", shop);
      toast.success("Shop profile updated");
    } catch (error) {
      toast.error(error.response?.data?.message || "Could not save shop");
    }
  };

  const fillCurrentLocation = () => {
    if (!navigator.geolocation) {
      toast.error("Location is not supported in this browser");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setShop((prev) => ({
          ...prev,
          location: {
            lat: position.coords.latitude,
            lng: position.coords.longitude
          }
        }));
        toast.success("Current location added");
      },
      () => toast.error("Could not get current location")
    );
  };

  if (!shop) return <LoadingSpinner text="Loading shop profile..." />;

  const mapLink = shop.location?.lat && shop.location?.lng
    ? `https://www.google.com/maps?q=${shop.location.lat},${shop.location.lng}`
    : null;

  return (
    <div className="container-app py-10">
      <div className="mx-auto max-w-4xl card p-8">
        <h1 className="text-3xl font-bold">Shop Management</h1>
        <p className="mt-2 text-slate-600">Manage your shop details, category, contact info, and customer-visible location.</p>

        <form onSubmit={submit} className="mt-6 grid gap-4 md:grid-cols-2">
          <Field label="Shop Name"><input className="input" value={shop.shopName || ""} onChange={(e) => setShop({ ...shop, shopName: e.target.value })} /></Field>
          <Field label="Shop Category">
            <select className="input" value={shop.shopCategory || "mixed"} onChange={(e) => setShop({ ...shop, shopCategory: e.target.value })}>
              {shopTypes.map((type) => <option key={type} value={type}>{type.replaceAll("_", " ")}</option>)}
            </select>
          </Field>
          <Field label="City"><input className="input" value={shop.city || ""} onChange={(e) => setShop({ ...shop, city: e.target.value })} /></Field>
          <Field label="Area"><input className="input" value={shop.area || ""} onChange={(e) => setShop({ ...shop, area: e.target.value })} /></Field>
          <Field label="Phone Number"><input className="input" value={shop.phone || ""} onChange={(e) => setShop({ ...shop, phone: e.target.value })} /></Field>
          <Field label="Image URL"><input className="input" value={shop.image || ""} onChange={(e) => setShop({ ...shop, image: e.target.value })} /></Field>
          <div className="md:col-span-2">
            <Field label="Full Address"><input className="input" value={shop.address || ""} onChange={(e) => setShop({ ...shop, address: e.target.value })} /></Field>
          </div>
          <Field label="Latitude">
            <input className="input" value={shop.location?.lat ?? ""} onChange={(e) => setShop({ ...shop, location: { ...shop.location, lat: e.target.value } })} />
          </Field>
          <Field label="Longitude">
            <input className="input" value={shop.location?.lng ?? ""} onChange={(e) => setShop({ ...shop, location: { ...shop.location, lng: e.target.value } })} />
          </Field>
          <div className="md:col-span-2 flex flex-wrap gap-3">
            <button type="button" className="btn btn-secondary" onClick={fillCurrentLocation}>Use Current Location</button>
            {mapLink && <a href={mapLink} target="_blank" rel="noreferrer" className="btn btn-secondary">Preview on Map</a>}
          </div>
          <div className="md:col-span-2">
            <Field label="About Shop"><textarea className="input min-h-32" value={shop.about || ""} onChange={(e) => setShop({ ...shop, about: e.target.value })} /></Field>
          </div>
          <label className="md:col-span-2 flex items-center gap-3">
            <input type="checkbox" checked={!!shop.isPopular} onChange={(e) => setShop({ ...shop, isPopular: e.target.checked })} />
            Mark as popular shop
          </label>
          <div className="md:col-span-2">
            <button className="btn btn-primary">Save Shop Details</button>
          </div>
        </form>
      </div>
    </div>
  );
}

function Field({ label, children }) {
  return (
    <div>
      <label className="label">{label}</label>
      {children}
    </div>
  );
}
