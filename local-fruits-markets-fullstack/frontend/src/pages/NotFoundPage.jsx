import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div className="container-app py-20 text-center">
      <h1 className="text-5xl font-extrabold">404</h1>
      <p className="mt-4 text-slate-600">The page you are looking for does not exist.</p>
      <Link to="/" className="btn btn-primary mt-6">Go Home</Link>
    </div>
  );
}
