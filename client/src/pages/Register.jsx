
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  BarChart3,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  UserRound
} from "lucide-react";
import { toast } from "react-hot-toast";
import API from "../services/api";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const submit = async (event) => {
    event.preventDefault();

    try {
      await API.post("/auth/register", form);
      toast.success("Akun berhasil dibuat");
      navigate("/login");
    } catch (error) {
      toast.error(error.response?.data?.message || "Registrasi gagal");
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
          <span className="pill">Mulai dalam beberapa langkah</span>

          <h1>
            Ruang yang lebih tenang untuk mengatur uang Anda.
          </h1>

          <p>
            Bangun kebiasaan finansial yang konsisten dengan insight
            yang mudah dipahami.
          </p>

          <div className="visual-list">
            <span>
              01 <b>Catat transaksi</b>
            </span>
            <span>
              02 <b>Pahami pola</b>
            </span>
            <span>
              03 <b>Capai tujuan</b>
            </span>
          </div>
        </section>

        <section className="auth-card">
          <div className="auth-heading">
            <span className="eyebrow">Buat akun</span>
            <h2>Mulai perjalanan Anda</h2>
            <p className="muted">
              Satu akun untuk pengalaman finansial yang lebih
              teratur.
            </p>
          </div>

          <form onSubmit={submit} className="form-grid">
            <label className="label">
              Nama lengkap

              <div className="input-icon">
                <UserRound size={17} />

                <input
                  className="field"
                  value={form.name}
                  onChange={e =>
                    setForm({
                      ...form,
                      name: e.target.value
                    })
                  }
                  placeholder="Nama Anda"
                  required
                />
              </div>
            </label>

            <label className="label">
              Email

              <div className="input-icon">
                <Mail size={17} />

                <input
                  className="field"
                  type="email"
                  value={form.email}
                  onChange={e =>
                    setForm({
                      ...form,
                      email: e.target.value
                    })
                  }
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
                  onChange={e =>
                    setForm({
                      ...form,
                      password: e.target.value
                    })
                  }
                  placeholder="Minimal 6 karakter"
                  required
                />

                <button
                  type="button"
                  className="input-action"
                  onClick={() =>
                    setShowPassword(!showPassword)
                  }
                  aria-label="Tampilkan kata sandi"
                >
                  {showPassword ? (
                    <EyeOff size={17} />
                  ) : (
                    <Eye size={17} />
                  )}
                </button>
              </div>
            </label>

            <button
              className="button button-primary button-full"
              type="submit"
            >
              Buat akun <ArrowRight size={17} />
            </button>
          </form>

          <p className="auth-foot muted">
            Sudah memiliki akun?{" "}
            <Link to="/login">Masuk sekarang</Link>
          </p>

          <Link to="/guest" className="guest-link">
            Coba tanpa membuat akun
          </Link>
        </section>
      </div>
    </div>
  );
}
