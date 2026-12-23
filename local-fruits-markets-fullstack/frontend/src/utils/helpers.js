export function formatCurrency(value) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(value || 0);
}

export function resolveImage(image) {
  if (!image) return "https://placehold.co/600x400?text=Fruit";
  if (image.startsWith("http")) return image;
  return `${import.meta.env.VITE_UPLOADS_URL || "http://localhost:5000"}${image}`;
}
