import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";

export default function LoginPage() {
  const [searchParams] = useSearchParams();
  const defaultRole = searchParams.get("role") || "customer";
  const [role, setRole] = useState(defaultRole);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    defaultValues: { email: "", password: "", role: defaultRole }
  });
  const { login } = useAuth();
  const navigate = useNavigate();

  const onSubmit = async (values) => {
    try {
      const user = await login({ ...values, role });
      navigate(user.role === "shop_owner" ? "/owner/dashboard" : "/customer/dashboard");
    } catch (error) {
      toast.error(error.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="container-app py-12">
      <div className="mx-auto max-w-md card p-8">
        <h1 className="text-3xl font-bold">Login</h1>
        <p className="mt-2 text-slate-600">Welcome back to Local Fruits Markets.</p>
        <div className="mt-6 flex rounded-2xl bg-slate-100 p-1">
          {["customer", "shop_owner"].map((item) => (
            <button key={item} type="button" onClick={() => setRole(item)}
              className={`flex-1 rounded-xl px-4 py-2 text-sm font-semibold ${role === item ? "bg-white shadow" : "text-slate-500"}`}>
              {item === "customer" ? "Customer" : "Shop Owner"}
            </button>
          ))}
        </div>
        <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4">
          <div>
            <label className="label">Email</label>
            <input className="input" type="email" {...register("email", { required: "Email is required" })} />
            {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>}
          </div>
          <div>
            <label className="label">Password</label>
            <input className="input" type="password" {...register("password", { required: "Password is required" })} />
            {errors.password && <p className="mt-1 text-sm text-red-600">{errors.password.message}</p>}
          </div>
          <button disabled={isSubmitting} className="btn btn-primary w-full">
            {isSubmitting ? "Logging in..." : "Login"}
          </button>
        </form>
        <p className="mt-6 text-center text-sm text-slate-600">
          New here? <Link to="/signup" className="font-semibold text-emerald-700">Create an account</Link>
        </p>
      </div>
    </div>
  );
}
