
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  BarChart3,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail
} from "lucide-react";
import { toast } from "react-hot-toast";
import API from "../services/api";

export default function Login() {
  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();

  const submit = async (event) => {
    event.preventDefault();

    try {
      const res = await API.post("/auth/login", form);

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      toast.success("Selamat datang kembali");

      navigate("/dashboard");
    } catch (error) {
      toast.error(error.response?.data?.message || "Login gagal");
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-brand">
        <div className="brand-mark">
          <BarChart3 size={20} />
        </div>

        <span>Finora</span>
      </div>

      <div className="auth-layout">
        <section className="auth-visual">
          <div className="visual-grid" />

          <span className="pill">
            Ruang finansial Anda
          </span>

          <h1>
            Bangun keputusan finansial dari data yang lebih jernih.
          </h1>

          <p>
            Kelola arus uang, rencana, dan kebiasaan finansial dalam
            satu pengalaman yang sederhana.
          </p>

          <div className="visual-metric">
            <span>Saldo terpantau</span>
            <strong>Rp12.450.000</strong>
          </div>
        </section>

        <section className="auth-card">
          <div className="auth-heading">
            <span className="eyebrow">
              Selamat datang
            </span>

            <h2>Masuk ke akun Anda</h2>

            <p className="muted">
              Lanjutkan perjalanan menuju keuangan yang lebih terarah.
            </p>
          </div>

          <form onSubmit={submit} className="form-grid">
            <label className="label">
              Email

              <div className="input-icon">
                <Mail size={17} />

                <input
                  className="field"
                  type="email"
                  value={form.email}
                  onChange={e => setForm({
                    ...form,
                    email: e.target.value
                  })}
                  placeholder="nama@email.com"
                  required
                />
              </div>
            </label>

            <label className="label">
              Kata sandi

              <div className="input-icon">
                <LockKeyhole size={17} />

                <input
                  className="field"
                  type={showPassword ? "text" : "password"}
                  value={form.password}
                  onChange={e => setForm({
                    ...form,
                    password: e.target.value
                  })}
                  placeholder="Masukkan kata sandi"
                  required
                />

                <button
                  type="button"
                  className="input-action"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label="Tampilkan kata sandi"
                >
                  {showPassword
                    ? <EyeOff size={17} />
                    : <Eye size={17} />}
                </button>
              </div>
            </label>

            <button
              className="button button-primary button-full"
              type="submit"
            >
              Masuk
              <ArrowRight size={17} />
            </button>
          </form>

          <p className="auth-foot muted">
            Belum memiliki akun?{" "}
            <Link to="/register">Daftar sekarang</Link>
          </p>

          <Link to="/guest" className="guest-link">
            Lanjutkan sebagai tamu
          </Link>
        </section>
      </div>
    </div>
  );
}
