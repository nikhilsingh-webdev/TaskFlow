import { useEffect, useState } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import AuthLayout from "../Component/AuthComponent/AuthLayout";
import OtpInput from "../Component/AuthComponent/OtpInput";
import { useAuth } from "../Context/AuthContext";
import { roleHome } from "../Utils/roles";

export default function VerifyOtpPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const email = location.state?.email || sessionStorage.getItem("pendingEmail");

  const [otp, setOtp] = useState("");
  const [errors, setErrors] = useState({});
  const [info, setInfo] = useState("");
  const [loading, setLoading] = useState(false);
  const [seconds, setSeconds] = useState(60);

  useEffect(() => {
    if (seconds <= 0) return;
    const t = setTimeout(() => setSeconds((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [seconds]);

  if (user) return <Navigate to={roleHome[user.role]} replace />;
  if (!email) return <Navigate to="/register" replace />;

  const handleVerify = async (e) => {
    e.preventDefault();
    setErrors({});
    setInfo("");
    setLoading(true);
    try {
      const res = await fetch("http://localhost:8080/api/auth/verifyotp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, otp }),
      });

      const data = await res.json().catch(() => null);

      if (!res.ok) {
        setErrors({ otp: data?.message || "Otp Verification not successfull, Plz Try again later" });
        return;
      }
      sessionStorage.removeItem("pendingEmail");
      navigate("/login", { state: { message: "Email verified! Please login." }, replace: true });
    } catch {
      setErrors({ otp: "Server se connect nahi ho paya. Backend chal raha hai?" });
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    setErrors({});
    setInfo("");
    try {
      const res = await fetch("http://localhost:8080/api/auth/resendotp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await res.json().catch(() => null);

      if (!res.ok) {
        setErrors({ otp: data?.message || "Unable to send Otp Plz try again later" });
        return;
      }
      setOtp("");
      setInfo("Naya OTP bhej diya gaya hai.");
      setSeconds(60);
    } catch {
      setErrors({ otp: "Server se connect nahi ho paya. Backend chal raha hai?" });
    }
  };

  return (
    <AuthLayout
      title="Verify your email"
      subtitle={`We sent a 6-digit code to ${email}`}
      footerText="Wrong email?"
      footerLinkText="Register again"
      footerHref="/register"
    >
      <form onSubmit={handleVerify} className="space-y-4">
        <OtpInput value={otp} onChange={setOtp} error={errors.otp} />

        {info && (
          <p className="rounded-lg bg-green-50 px-4 py-2.5 text-sm text-green-700">{info}</p>
        )}

        <button
          type="submit"
          disabled={loading || otp.length !== 6}
          className="w-full rounded-lg bg-indigo-600 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? "Verifying..." : "Verify email"}
        </button>

        <button
          type="button"
          onClick={handleResend}
          disabled={seconds > 0}
          className="w-full rounded-lg border border-slate-200 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {seconds > 0 ? `Resend OTP in ${seconds}s` : "Resend OTP"}
        </button>
      </form>
    </AuthLayout>
  );
}