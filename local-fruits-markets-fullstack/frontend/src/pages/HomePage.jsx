import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import api from "../services/api";
import FruitCard from "../components/FruitCard";
import LoadingSpinner from "../components/LoadingSpinner";

const categories = [
  { label: "All", value: "" },
  { label: "Fruits", value: "fruits" },
  { label: "Vegetables", value: "vegetables" },
  { label: "Grocery", value: "grocery" },
  { label: "Clothes", value: "clothes" },
  { label: "Fast Food", value: "fast_food" },
];

export default function HomePage() {
  const [data, setData] = useState({
    bestSelling: [],
    recent: [],
    popularShops: [],
    nearYou: [],
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const { t, i18n } = useTranslation();

  useEffect(() => {
    const fetchHomepage = async () => {
      try {
        setLoading(true);
        setError("");

        const res = await api.get("/products/homepage");

        setData({
          bestSelling: Array.isArray(res.data?.bestSelling) ? res.data.bestSelling : [],
          recent: Array.isArray(res.data?.recent) ? res.data.recent : [],
          popularShops: Array.isArray(res.data?.popularShops) ? res.data.popularShops : [],
          nearYou: Array.isArray(res.data?.nearYou) ? res.data.nearYou : [],
        });
      } catch (err) {
        console.error("Homepage API error:", err);
        setError("Failed to load homepage data.");
      } finally {
        setLoading(false);
      }
    };

    fetchHomepage();
  }, []);

  const matchesSearch = (item) => {
    const value = searchTerm.toLowerCase();
    return (
      (item?.name || "").toLowerCase().includes(value) ||
      (item?.category || "").toLowerCase().includes(value) ||
      (item?.shop?.shopName || "").toLowerCase().includes(value) ||
      (item?.shop?.city || "").toLowerCase().includes(value) ||
      (item?.shop?.area || "").toLowerCase().includes(value)
    );
  };

  const matchesCategory = (item) =>
    !selectedCategory || item?.category === selectedCategory;

  const filteredBestSelling = data.bestSelling.filter(
    (item) => matchesSearch(item) && matchesCategory(item)
  );

  const filteredRecent = data.recent.filter(
    (item) => matchesSearch(item) && matchesCategory(item)
  );

  if (loading) {
    return <LoadingSpinner text="Loading homepage..." />;
  }

  if (error) {
    return (
      <div className="container-app py-16 text-center">
        <p className="text-lg font-semibold text-red-600">{error}</p>
      </div>
    );
  }

  return (
    <div>
      <section className="bg-gradient-to-br from-emerald-700 via-emerald-600 to-lime-500 text-white">
        <div className="container-app grid gap-8 py-18 md:grid-cols-2 md:items-center">
          <div>
            <span className="badge !bg-white/20 !text-white">
              {t("tagline")}
            </span>

            <h1 className="mt-4 text-4xl font-extrabold leading-tight md:text-6xl">
              {t("title")}
            </h1>

            <p className="mt-5 max-w-xl text-lg text-emerald-50">
              {t("heroDescription")}
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/products"
                className="btn bg-white text-emerald-700 hover:bg-emerald-50"
              >
                {t("browse")}
              </Link>

              <Link
                to="/signup"
                className="btn border border-white/50 bg-transparent text-white hover:bg-white/10"
              >
                {t("getStarted")}
              </Link>
            </div>

            <div className="mt-6 relative">
              <input
                type="text"
                placeholder={t("search")}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full max-w-md rounded-xl border border-gray-200 bg-white px-10 py-3 text-black shadow-md outline-none focus:ring-2 focus:ring-emerald-400"
              />
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                🔍
              </span>
            </div>

            <div className="mt-4 flex gap-3">
              <button
                onClick={() => i18n.changeLanguage("en")}
                className={`rounded-lg px-4 py-2 text-sm font-semibold shadow ${
                  i18n.language === "en"
                    ? "bg-white text-emerald-700"
                    : "border border-white/30 bg-white/20 text-white"
                }`}
              >
                EN
              </button>

              <button
                onClick={() => i18n.changeLanguage("hi")}
                className={`rounded-lg px-4 py-2 text-sm font-semibold shadow ${
                  i18n.language === "hi"
                    ? "bg-white text-emerald-700"
                    : "border border-white/30 bg-white/20 text-white"
                }`}
              >
                हिंदी
              </button>
            </div>

            <div className="mt-4 flex flex-wrap gap-3">
              {categories.map((category) => (
                <button
                  key={category.label}
                  onClick={() => setSelectedCategory(category.value)}
                  className={`rounded-full px-4 py-2 text-sm font-semibold ${
                    selectedCategory === category.value
                      ? "bg-white text-emerald-700"
                      : "border border-white/30 bg-white/15 text-white"
                  }`}
                >
                  {category.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {data.bestSelling.slice(0, 4).map((item) => {
              const imageSrc =
                item?.image && item.image.startsWith("http")
                  ? item.image
                  : item?.image
                  ? `${import.meta.env.VITE_UPLOADS_URL}${item.image}`
                  : "https://placehold.co/600x400?text=Product";

              return (
                <img
                  key={item._id}
                  src={imageSrc}
                  alt={item?.name || "Product"}
                  className="h-40 w-full rounded-3xl object-cover shadow-xl"
                />
              );
            })}
          </div>
        </div>
      </section>

      <Section
        title={t("bestSellingTitle")}
        subtitle={t("bestSellingSubtitle")}
        viewAllText={t("viewAll")}
      >
        {filteredBestSelling.length > 0 ? (
          filteredBestSelling.map((item) => (
            <FruitCard key={item._id} fruit={item} compact />
          ))
        ) : (
          <p className="col-span-full text-center text-slate-500">
            {t("noProductsFound")}
          </p>
        )}
      </Section>

      <Section
        title={t("recentTitle")}
        subtitle={t("recentSubtitle")}
        viewAllText={t("viewAll")}
      >
        {filteredRecent.length > 0 ? (
          filteredRecent.map((item) => (
            <FruitCard key={item._id} fruit={item} compact />
          ))
        ) : (
          <p className="col-span-full text-center text-slate-500">
            {t("noProductsFound")}
          </p>
        )}
      </Section>

      <section className="container-app mt-14">
        <div className="mb-6">
          <h2 className="text-2xl font-bold">{t("popularShopsTitle")}</h2>
          <p className="text-slate-600">{t("popularShopsSubtitle")}</p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {data.popularShops.map((shop) => {
            const mapLink =
              shop?.location?.lat && shop?.location?.lng
                ? `https://www.google.com/maps?q=${shop.location.lat},${shop.location.lng}`
                : null;

            return (
              <div key={shop._id} className="card p-6">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-xl font-semibold">{shop?.shopName}</h3>
                    <p className="mt-1 text-sm capitalize text-slate-500">
                      {shop?.shopCategory?.replaceAll("_", " ") || "mixed"}
                    </p>
                  </div>
                  <span className="badge">{t("popularShopBadge")}</span>
                </div>

                <p className="mt-4 text-slate-600">{shop?.address}</p>
                <p className="mt-1 text-slate-500">
                  {shop?.city}, {shop?.area}
                </p>

                {shop?.phone && (
                  <p className="mt-1 text-slate-500">{shop.phone}</p>
                )}

                <div className="mt-4 flex gap-3">
                  {mapLink && (
                    <a
                      href={mapLink}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-secondary"
                    >
                      View Map
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

function Section({ title, subtitle, children, viewAllText }) {
  return (
    <section className="container-app mt-14">
      <div className="mb-6 flex items-end justify-between">
        <div>
          <h2 className="text-2xl font-bold">{title}</h2>
          <p className="text-slate-600">{subtitle}</p>
        </div>

        <Link to="/products" className="text-sm font-semibold text-emerald-700">
          {viewAllText}
        </Link>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {children}
      </div>
    </section>
  );
}