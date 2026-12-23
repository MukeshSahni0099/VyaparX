import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";

export default function SignupPage() {
  const [role, setRole] = useState("customer");
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm();
  const { signup } = useAuth();
  const navigate = useNavigate();

  const onSubmit = async (values) => {
    try {
      const user = await signup({ ...values, role });
      navigate(user.role === "shop_owner" ? "/owner/dashboard" : "/customer/dashboard");
    } catch (error) {
      toast.error(error.response?.data?.message || "Signup failed");
    }
  };

  return (
    <div className="container-app py-12">
      <div className="mx-auto max-w-2xl card p-8">
        <h1 className="text-3xl font-bold">Create account</h1>
        <p className="mt-2 text-slate-600">Choose your role and start using Local Fruits Markets.</p>

        <div className="mt-6 flex rounded-2xl bg-slate-100 p-1">
          {["customer", "shop_owner"].map((item) => (
            <button key={item} type="button" onClick={() => setRole(item)}
              className={`flex-1 rounded-xl px-4 py-2 text-sm font-semibold ${role === item ? "bg-white shadow" : "text-slate-500"}`}>
              {item === "customer" ? "Customer" : "Shop Owner"}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="mt-6 grid gap-4 md:grid-cols-2">
          <Field label="Full Name" error={errors.name?.message}>
            <input className="input" {...register("name", { required: "Name is required" })} />
          </Field>
          <Field label="Email" error={errors.email?.message}>
            <input className="input" type="email" {...register("email", { required: "Email is required" })} />
          </Field>
          <Field label="Phone" error={errors.phone?.message}>
            <input className="input" {...register("phone")} />
          </Field>
          <Field label="Password" error={errors.password?.message}>
            <input className="input" type="password" {...register("password", { required: "Password is required", minLength: { value: 6, message: "Minimum 6 characters" } })} />
          </Field>

          {role === "shop_owner" && (
            <>
              <div className="md:col-span-2 text-lg font-semibold text-slate-800">Shop details</div>
              <Field label="Shop Name" error={errors.shopName?.message}>
                <input className="input" {...register("shopName", { required: role === "shop_owner" ? "Shop name is required" : false })} />
              </Field>
              <Field label="City" error={errors.city?.message}>
                <input className="input" {...register("city", { required: role === "shop_owner" ? "City is required" : false })} />
              </Field>
              <Field label="Area" error={errors.area?.message}>
                <input className="input" {...register("area", { required: role === "shop_owner" ? "Area is required" : false })} />
              </Field>
              <Field label="Address" error={errors.address?.message}>
                <input className="input" {...register("address", { required: role === "shop_owner" ? "Address is required" : false })} />
              </Field>
              <Field label="About Shop" error={errors.about?.message} className="md:col-span-2">
                <textarea className="input min-h-28" {...register("about")} />
              </Field>
            </>
          )}

          <div className="md:col-span-2">
            <button disabled={isSubmitting} className="btn btn-primary w-full">
              {isSubmitting ? "Creating account..." : "Create account"}
            </button>
          </div>
        </form>
        <p className="mt-6 text-center text-sm text-slate-600">
          Already have an account? <Link to="/login" className="font-semibold text-emerald-700">Login</Link>
        </p>
      </div>
    </div>
  );
}

function Field({ label, error, children, className = "" }) {
  return (
    <div className={className}>
      <label className="label">{label}</label>
      {children}
      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
    </div>
  );
}
