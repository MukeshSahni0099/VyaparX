import { Link, NavLink, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="container-app flex items-center justify-between py-4">
        <Link to="/" className="flex items-center gap-3 text-xl font-extrabold text-emerald-700">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-600 to-lime-500 text-white shadow-md">
            LM
          </span>
          <span>{t("brand")}</span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          <NavLink to="/products" className="text-slate-700 hover:text-emerald-700">{t("browseProducts")}</NavLink>
          {user?.role === "customer" && <NavLink to="/cart" className="text-slate-700 hover:text-emerald-700">{t("cart")}</NavLink>}
          {user?.role === "customer" && <NavLink to="/orders" className="text-slate-700 hover:text-emerald-700">{t("orders")}</NavLink>}
          {user?.role === "shop_owner" && <NavLink to="/owner/dashboard" className="text-slate-700 hover:text-emerald-700">{t("ownerDashboard")}</NavLink>}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <button onClick={() => i18n.changeLanguage("en")} className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">EN</button>
          <button onClick={() => i18n.changeLanguage("hi")} className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">हिंदी</button>
          {user ? (
            <>
              <Link to="/profile" className="btn btn-secondary">{user.name}</Link>
              <button onClick={handleLogout} className="btn btn-primary">{t("logout")}</button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-secondary">{t("login")}</Link>
              <Link to="/signup" className="btn btn-primary">{t("signup")}</Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
