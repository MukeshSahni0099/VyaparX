import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function CustomerDashboardPage() {
  const { user } = useAuth();

  return (
    <div className="container-app py-10">
      <div className="rounded-3xl bg-gradient-to-r from-emerald-600 to-lime-500 p-8 text-white">
        <h1 className="text-3xl font-bold">Hello, {user.name}</h1>
        <p className="mt-2 max-w-2xl text-emerald-50">
          Discover the best fruits from local markets, manage your cart, and review your orders.
        </p>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-3">
        <Card title="Browse Fruits" text="Search fruits by price, category, and location." link="/fruits" />
        <Card title="My Cart" text="Review fruits added to your cart before checkout." link="/cart" />
        <Card title="Order History" text="Track all your previous orders in one place." link="/orders" />
      </div>
    </div>
  );
}

function Card({ title, text, link }) {
  return (
    <Link to={link} className="card p-6 transition hover:-translate-y-1 hover:shadow-md">
      <h3 className="text-xl font-semibold">{title}</h3>
      <p className="mt-2 text-slate-600">{text}</p>
      <span className="mt-4 inline-block font-semibold text-emerald-700">Open →</span>
    </Link>
  );
}
