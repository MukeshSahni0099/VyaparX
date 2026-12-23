import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

export default function ProfilePage() {
  const { user, refreshMe } = useAuth();
  const { register, handleSubmit, formState: { isSubmitting } } = useForm({
    defaultValues: {
      name: user?.name || "",
      phone: user?.phone || "",
      avatar: user?.avatar || "",
      password: ""
    }
  });

  const onSubmit = async (values) => {
    try {
      await api.put("/auth/me", values);
      toast.success("Profile updated");
      refreshMe();
    } catch (error) {
      toast.error(error.response?.data?.message || "Update failed");
    }
  };

  return (
    <div className="container-app py-10">
      <div className="mx-auto max-w-2xl card p-8">
        <h1 className="text-3xl font-bold">Profile</h1>
        <p className="mt-2 text-slate-600">Update your account information.</p>

        <form onSubmit={handleSubmit(onSubmit)} className="mt-6 grid gap-4">
          <Field label="Name"><input className="input" {...register("name")} /></Field>
          <Field label="Email"><input className="input bg-slate-100" value={user.email} disabled /></Field>
          <Field label="Phone"><input className="input" {...register("phone")} /></Field>
          <Field label="Avatar URL"><input className="input" {...register("avatar")} /></Field>
          <Field label="New Password"><input className="input" type="password" {...register("password")} /></Field>

          <button disabled={isSubmitting} className="btn btn-primary">
            {isSubmitting ? "Saving..." : "Save Changes"}
          </button>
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
