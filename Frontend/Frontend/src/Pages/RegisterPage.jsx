import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { User, Mail, Lock } from "lucide-react";
import AuthLayout from "../Component/AuthComponent/AuthLayout";
import InputField from "../Component/AuthComponent/InputField";
import { useAuth } from "../Context/AuthContext";
import { roleHome } from "../Utils/roles";

export default function RegisterPage() {
  const [form, setForm] = useState({ name: "", email: "", password: "", confirmPassword: "" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const { user } = useAuth();
  const navigate = useNavigate();

  if (user) return <Navigate to={roleHome[user.role]} replace />;

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newErrors = {};
    if (form.password.length < 8) newErrors.password = "Password must be at least 8 characters";
    if (form.password !== form.confirmPassword) newErrors.confirmPassword = "Passwords do not match";
    if (Object.keys(newErrors).length > 0) return setErrors(newErrors);

    setErrors({});
    setLoading(true);
    try {
      const email = form.email.trim().toLowerCase();

      const res = await fetch("http://localhost:8080/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name.trim(),
          email,
          password: form.password,
        }),
      });

      const data = await res.json().catch(() => null);

      if(!res.ok) {
        setErrors({ email: data?.message || "Registration was not successful, please try again later." })
        return;
      }

      sessionStorage.setItem("pendingEmail", email);
      navigate("/verify-otp", { state: { email } });
    } catch (err) {
      console.error(err);
      setErrors({ email: "Server se connect nahi ho paya. Backend chal raha hai?" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Create your account"
      subtitle="Get started with TaskFlow and manage your tasks efficiently."
      footerText="Already have an account?"
      footerLinkText="Login"
      footerHref="/login"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <InputField icon={User} name="name" placeholder="Full name" value={form.name}
          onChange={handleChange} error={errors.name} required />
        <InputField icon={Mail} type="email" name="email" placeholder="Email address" value={form.email}
          onChange={handleChange} error={errors.email} required />
        <InputField icon={Lock} type="password" name="password" placeholder="Password (min 8 characters)" value={form.password}
          onChange={handleChange} error={errors.password} required />
        <InputField icon={Lock} type="password" name="confirmPassword" placeholder="Confirm password"
          value={form.confirmPassword} onChange={handleChange} error={errors.confirmPassword} required />

        <button
          type="submit"
          disabled={loading}
          className="mt-6! w-full rounded-lg bg-indigo-600 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? "Creating account..." : "Create account"}
        </button>
      </form>
    </AuthLayout>
  );
}