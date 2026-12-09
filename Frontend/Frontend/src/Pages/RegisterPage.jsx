import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { User, Mail, Lock, Building2, Hash } from "lucide-react";
import AuthLayout from "../Component/AuthComponent/AuthLayout";
import InputField from "../Component/AuthComponent/InputField";
import { useAuth } from "../Context/AuthContext";
import { roleHome } from "../Utils/roles";

const emptyForm = {
  companyName: "",
  ownerName: "",
  name: "",
  email: "",
  password: "",
  confirmPassword: "",
  companyCode: "",
};

export default function RegisterPage() {
  // "company" = register as company, "employee" = join as employee
  const [mode, setMode] = useState("company");
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const { user } = useAuth();
  const navigate = useNavigate();

  if (user) return <Navigate to={roleHome[user.role]} replace />;

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const switchMode = (next) => {
    setMode(next);
    setErrors({});
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newErrors = {};
    if (form.password.length < 8) newErrors.password = "Password must be at least 8 characters";
    if (form.password !== form.confirmPassword) newErrors.confirmPassword = "Passwords do not match";
    if (mode === "company") {
      if (!form.companyName.trim()) newErrors.companyName = "Company name is required";
      if (!form.ownerName.trim()) newErrors.ownerName = "Owner name is required";
    } else {
      if (!form.name.trim()) newErrors.name = "Name is required";
      if (!form.companyCode.trim()) newErrors.companyCode = "Company code is required";
    }
    if (Object.keys(newErrors).length > 0) return setErrors(newErrors);

    setErrors({});
    setLoading(true);
    try {
      const email = form.email.trim().toLowerCase();

      // Do options, do endpoints. Role frontend se kabhi nahi bhejte.
      const url =
        mode === "company"
          ? "http://localhost:8080/api/auth/register-company"
          : "http://localhost:8080/api/auth/register-employee";

      const body =
        mode === "company"
          ? {
              companyName: form.companyName.trim(),
              ownerName: form.ownerName.trim(),
              email,
              password: form.password,
            }
          : {
              name: form.name.trim(),
              email,
              password: form.password,
              companyCode: form.companyCode.trim().toUpperCase(),
            };

      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      const data = await res.json().catch(() => null);

      if (!res.ok) {
        // Backend ka error message dikhao (jaise galat company code)
        setErrors({ form: data?.message || "Registration was not successful, please try again later." });
        return;
      }

      sessionStorage.setItem("pendingEmail", email);
      navigate("/verify-otp", { state: { email } });
    } catch (err) {
      console.error(err);
      setErrors({ form: "Server se connect nahi ho paya. Backend chal raha hai?" });
    } finally {
      setLoading(false);
    }
  };

  const isCompany = mode === "company";

  const tabClass = (active) =>
    `rounded-lg py-2 text-sm font-semibold transition ${
      active ? "bg-white text-indigo-600 shadow-sm" : "text-slate-500 hover:text-slate-700"
    }`;

  return (
    <AuthLayout
      title={isCompany ? "Create your company" : "Join your company"}
      subtitle={
        isCompany
          ? "Register your company and manage your own team."
          : "Enter your company code to join an existing team."
      }
      footerText="Already have an account?"
      footerLinkText="Login"
      footerHref="/login"
    >
      <div className="mb-6 grid grid-cols-2 gap-2 rounded-xl bg-slate-100 p-1">
        <button type="button" onClick={() => switchMode("company")} className={tabClass(isCompany)}>
          Register as Company
        </button>
        <button type="button" onClick={() => switchMode("employee")} className={tabClass(!isCompany)}>
          Join as Employee
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {isCompany ? (
          <>
            <InputField icon={Building2} name="companyName" placeholder="Company name" value={form.companyName}
              onChange={handleChange} error={errors.companyName} required />
            <InputField icon={User} name="ownerName" placeholder="Owner name" value={form.ownerName}
              onChange={handleChange} error={errors.ownerName} required />
          </>
        ) : (
          <>
            <InputField icon={User} name="name" placeholder="Full name" value={form.name}
              onChange={handleChange} error={errors.name} required />
            <InputField icon={Hash} name="companyCode" placeholder="Company code (e.g. TF-8K2P9)" value={form.companyCode}
              onChange={handleChange} error={errors.companyCode} required />
          </>
        )}

        <InputField icon={Mail} type="email" name="email" placeholder="Email address" value={form.email}
          onChange={handleChange} error={errors.email} required />
        <InputField icon={Lock} type="password" name="password" placeholder="Password (min 8 characters)" value={form.password}
          onChange={handleChange} error={errors.password} required />
        <InputField icon={Lock} type="password" name="confirmPassword" placeholder="Confirm password"
          value={form.confirmPassword} onChange={handleChange} error={errors.confirmPassword} required />

        {errors.form && (
          <p className="rounded-lg bg-red-50 px-4 py-2.5 text-sm text-red-600">{errors.form}</p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="mt-6! w-full rounded-lg bg-indigo-600 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? "Creating account..." : isCompany ? "Create company account" : "Create account"}
        </button>
      </form>
    </AuthLayout>
  );
}
