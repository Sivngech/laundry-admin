import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Mail, Lock, Eye, EyeOff, LogIn, ShieldCheck, WashingMachine } from "lucide-react";
// import api from "../api/axios"; // បើកពេលតភ្ជាប់ Backend

const Google = () => (
  <svg viewBox="0 0 48 48" className="size-5"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z" /><path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.6 5.9c4.5-4.1 7-10.2 7-17.6z" /><path fill="#FBBC05" d="M10.5 28.7A14.5 14.5 0 0 1 9.5 24c0-1.6.3-3.2.8-4.7l-7.9-6.1A24 24 0 0 0 0 24c0 3.9.9 7.5 2.6 10.8l7.9-6.1z" /><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.6-5.9c-2.1 1.4-4.9 2.3-8.3 2.3-6.3 0-11.6-4.1-13.5-9.8l-7.9 6.1C6.5 42.6 14.6 48 24 48z" /></svg>
);
const Illustration = () => (
  <svg viewBox="0 0 220 160" className="w-full max-w-xs rounded-2xl bg-gradient-to-b from-sky-400 to-sky-200">
    <circle cx="30" cy="25" r="6" fill="#fff" opacity=".6" /><circle cx="195" cy="20" r="8" fill="#fff" opacity=".5" />
    <rect x="75" y="25" width="100" height="110" rx="10" fill="#fff" /><rect x="85" y="33" width="80" height="12" rx="3" fill="#e0f2fe" />
    <circle cx="125" cy="88" r="32" fill="#bae6fd" stroke="#38bdf8" strokeWidth="5" /><path d="M95 90q15-10 30 0t30 0v20a30 30 0 0 1-60 0z" fill="#38bdf8" opacity=".8" />
    <rect x="15" y="100" width="70" height="38" rx="6" fill="#38bdf8" /><rect x="20" y="82" width="60" height="9" rx="3" fill="#f9a8d4" /><rect x="20" y="91" width="60" height="9" rx="3" fill="#fff" />
    <rect x="182" y="95" width="22" height="42" rx="5" fill="#2dd4bf" /><rect x="188" y="87" width="10" height="9" rx="2" fill="#0f766e" />
    <path d="M60 80c-6-14 4-24 14-26-4 12-2 20-14 26z" fill="#22c55e" />
  </svg>
);

export default function Login() {
  const nav = useNavigate();
  const [form, setForm] = useState({ email: localStorage.getItem("rememberEmail") || "", password: "" });
  const [show, setShow] = useState(false);
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState(""); const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault(); setError(""); setLoading(true);
    try {
      // TODO: const { data } = await api.post("/login", form); localStorage.setItem("token", data.token);
      localStorage.setItem("token", "demo-token"); // ប្រើបណ្តោះអាសន្ន
      if (remember) localStorage.setItem("rememberEmail", form.email); else localStorage.removeItem("rememberEmail");
      nav("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Email ឬ Password មិនត្រឹមត្រូវ");
    } finally { setLoading(false); }
  };
  const input = "w-full rounded-lg bg-page/70 px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-accent";
  return (
    <div className="grid min-h-screen place-items-center p-4">
      <div className="grid w-full max-w-4xl overflow-hidden rounded-3xl bg-white shadow-xl md:grid-cols-2">
        <div className="hidden flex-col items-center justify-between bg-sky-100 p-8 text-center md:flex">
          <div className="mt-2"><div className="mx-auto mb-3 grid size-12 place-items-center rounded-full bg-sky-400 text-white"><WashingMachine size={24} /></div>
            <h1 className="text-xl font-semibold text-brand">Khmer Laundry Service</h1><p className="text-xs text-slate-600">Clean Clothes, Happy Life.</p></div>
          <Illustration />
        </div>
        <form onSubmit={submit} className="p-8 md:p-10">
          <div className="mb-4 flex justify-end"><span className="flex items-center gap-1 rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-brand"><ShieldCheck size={12} /> Admin Portal</span></div>
          <h2 className="text-3xl font-bold text-brand">Welcome Back!</h2>
          <p className="mb-5 text-sm text-slate-500">Sign in to manage your laundry service system</p>
          <label className="flex items-center gap-1 text-xs font-semibold"><Mail size={12} /> Email Address</label>
          <input type="email" required className={`${input} mb-4 mt-1`} placeholder="Enter your email address" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          <label className="flex items-center gap-1 text-xs font-semibold"><Lock size={12} /> Password</label>
          <div className="relative mt-1">
            <input type={show ? "text" : "password"} required className={input} placeholder="Enter your password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
            <button type="button" onClick={() => setShow(!show)} className="absolute right-3 top-2.5 text-slate-500">{show ? <Eye size={16} /> : <EyeOff size={16} />}</button>
          </div>
          <div className="mt-3 flex items-center justify-between text-xs">
            <label className="flex items-center gap-2"><input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} className="size-4 accent-[#0a4561]" /> Remember me</label>
            <button type="button" className="font-semibold text-brand" onClick={() => alert("TODO: Forgot password")}>Forgot password?</button>
          </div>
          {error && <p className="mt-3 text-sm text-red-600">{error}</p>}
          <button disabled={loading} className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-brand py-3 text-sm font-semibold text-white disabled:opacity-60"><LogIn size={16} /> {loading ? "Signing in..." : "Sign In"}</button>
          <div className="my-4 flex items-center gap-3 text-xs text-slate-500"><hr className="flex-1" /> or continue with <hr className="flex-1" /></div>
          <button type="button" onClick={() => alert("TODO: Google login")} className="flex w-full items-center justify-center gap-2 rounded-full border border-slate-200 py-2.5 text-sm font-semibold"><Google /> Login with Google</button>
          <p className="mt-5 text-center text-xs text-slate-500">© 2026 Khmer Laundry Service. All rights reserved.</p>
        </form>
      </div>
    </div>
  );
}