import { useState } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { Mail, Lock } from "lucide-react";
import AuthLayout from "../Component/AuthComponent/AuthLayout";
import InputField from "../Component/AuthComponent/InputField";
import { useAuth } from "../Context/AuthContext";
import { roleHome } from "../Utils/roles";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const { user, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const message = location.state?.message;

  if (user) return <Navigate to={roleHome[user.role]} replace />;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});
    setLoading(true);
    try {
      const res = await fetch("http://localhost:8080/api/auth/login", {
        method: "POST",
        headers: {"Content-Type" : "application/json"},
        body: JSON.stringify({email: email.trim().toLowerCase(), password}),
      });

      const data = await res.json().catch(() => null);

      if (!res.ok) {
        setErrors({password: data?.message || "Login failed, Plz Try Again"});
        return;
      }
      login({
        token: data.token,
        user: {name: data.name, email: data.email, role: data.role},
      });
      navigate(roleHome[data.role], { replace: true });
    } catch (err) {
      console.error(err);
      setErrors({ password: "Server se connect nahi ho paya. Backend chal raha hai?" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Sign in to your account to continue to TaskFlow."
      footerText="Don't have an account?"
      footerLinkText="Sign up"
      footerHref="/register"
    >
      {message && (
        <p className="mb-4 rounded-lg bg-green-50 px-4 py-2.5 text-sm text-green-700">{message}</p>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <InputField
          icon={Mail}
          type="email"
          name="email"
          placeholder="Email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={errors.email}
          required
        />
        <InputField
          icon={Lock}
          type="password"
          name="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={errors.password}
          required
        />

        <div className="text-right">
          <a href="/forgot-password" className="text-sm font-medium text-indigo-600 hover:text-indigo-700">
            Forgot password?
          </a>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-lg bg-indigo-600 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>
    </AuthLayout>
  );
}