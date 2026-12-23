import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../services/api";

export default function CheckoutPage() {
  const { register, handleSubmit, formState: { isSubmitting } } = useForm();
  const navigate = useNavigate();

  const onSubmit = async (values) => {
    try {
      const payload = {
        shippingAddress: {
          fullName: values.fullName,
          phone: values.phone,
          address: values.address,
          city: values.city,
          area: values.area
        }
      };
      const { data } = await api.post("/orders", payload);
      toast.success(data.message);
      navigate("/orders");
    } catch (error) {
      toast.error(error.response?.data?.message || "Checkout failed");
    }
  };

  return (
    <div className="container-app py-10">
      <div className="mx-auto max-w-2xl card p-8">
        <h1 className="text-3xl font-bold">Checkout</h1>
        <p className="mt-2 text-slate-600">Enter delivery details and place your order.</p>

        <form onSubmit={handleSubmit(onSubmit)} className="mt-6 grid gap-4 md:grid-cols-2">
          <Field label="Full Name"><input className="input" {...register("fullName", { required: true })} /></Field>
          <Field label="Phone"><input className="input" {...register("phone", { required: true })} /></Field>
          <Field label="City"><input className="input" {...register("city", { required: true })} /></Field>
          <Field label="Area"><input className="input" {...register("area", { required: true })} /></Field>
          <div className="md:col-span-2">
            <Field label="Address"><textarea className="input min-h-28" {...register("address", { required: true })} /></Field>
          </div>
          <div className="md:col-span-2">
            <button disabled={isSubmitting} className="btn btn-primary w-full">
              {isSubmitting ? "Placing order..." : "Place Order"}
            </button>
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
