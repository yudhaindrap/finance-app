
import { Link } from "react-router-dom";
import {
    ArrowRight,
    BarChart3,
    Check,
    ShieldCheck,
    Sparkles,
    Wallet
} from "lucide-react";

export default function Landing() {
    return (
        <div className="landing">
            <header className="landing-nav">
                <div className="brand">
                    <div className="brand-mark">
                        <BarChart3 size={20} />
                    </div>

                    <span>Finora</span>
                </div>

                <div className="landing-actions">
                    <Link className="button button-secondary" to="/login">
                        Masuk
                    </Link>

                    <Link className="button button-primary" to="/register">
                        Daftar gratis
                    </Link>
                </div>
            </header>

            <main className="landing-main">
                <section className="hero">
                    <div className="hero-copy">
                        <span className="pill">
                            <Sparkles size={15} />
                            Keuangan lebih terarah
                        </span>

                        <h1>
                            Rencanakan uang hari ini, bangun masa depan yang lebih tenang.
                        </h1>

                        <p>
                            Finora membantu Anda mencatat transaksi, memahami kebiasaan
                            belanja, dan mengambil keputusan finansial dengan data yang jelas.
                        </p>

                        <div className="hero-actions">
                            <Link className="button button-primary" to="/guest">
                                Coba sebagai tamu
                                <ArrowRight size={17} />
                            </Link>

                            <Link className="text-link" to="/register">
                                Buat akun untuk sinkronisasi
                                <ArrowRight size={16} />
                            </Link>
                        </div>
                    </div>

                    <div className="hero-card surface">
                        <div className="hero-card-top">
                            <span>Saldo tersedia</span>
                            <Wallet size={19} />
                        </div>

                        <strong>Rp12.450.000</strong>

                        <div className="mini-chart">
                            <span />
                            <span />
                            <span />
                            <span />
                            <span />
                            <span />
                            <span />
                        </div>

                        <div className="hero-stats">
                            <div>
                                <small>Pemasukan</small>
                                <b className="text-success">
                                    Rp18.200.000
                                </b>
                            </div>

                            <div>
                                <small>Pengeluaran</small>
                                <b className="text-danger">
                                    Rp5.750.000
                                </b>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="feature-grid">
                    <div className="feature-card surface">
                        <BarChart3 size={22} />

                        <h3>Ringkasan yang jelas</h3>

                        <p>
                            Pantau saldo, pemasukan, pengeluaran, dan tren bulanan
                            dalam satu tempat.
                        </p>
                    </div>

                    <div className="feature-card surface">
                        <ShieldCheck size={22} />

                        <h3>Kontrol milik Anda</h3>

                        <p>
                            Mulai tanpa login dengan data tersimpan lokal atau buat
                            akun untuk sinkronisasi.
                        </p>
                    </div>

                    <div className="feature-card surface">
                        <Check size={22} />

                        <h3>Kebiasaan lebih baik</h3>

                        <p>
                            Temukan kategori terbesar dan buat keputusan berdasarkan
                            pola nyata.
                        </p>
                    </div>
                </section>
            </main>
        </div>
    );
}
