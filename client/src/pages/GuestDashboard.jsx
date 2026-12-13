
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
    ArrowRight,
    Download,
    Filter,
    Plus,
    Search,
    Target,
    Trash2
} from "lucide-react";

import AppShell from "../components/AppShell";
import FinanceCharts from "../components/FinanceCharts";
import exportToCSV from "../utils/exportToCSV";

const seed = [
    {
        id: "1",
        type: "expense",
        amount: 85000,
        category: {
            name: "Makanan",
            type: "expense"
        },
        note: "Makan siang",
        date: new Date().toISOString()
    },
    {
        id: "2",
        type: "income",
        amount: 1200000,
        category: {
            name: "Gaji",
            type: "income"
        },
        note: "Pendapatan",
        date: new Date().toISOString()
    }
];

const cats = [
    { name: "Gaji", type: "income" },
    { name: "Bonus", type: "income" },
    { name: "Makanan", type: "expense" },
    { name: "Transportasi", type: "expense" },
    { name: "Tagihan", type: "expense" }
];

const money = n => `Rp${Number(n).toLocaleString("id-ID")}`;

export default function GuestDashboard() {
    const [tx, setTx] = useState(
        () => JSON.parse(localStorage.getItem("guestTransactions") || "null") || seed
    );

    const [query, setQuery] = useState("");
    const [type, setType] = useState("all");
    const [category, setCategory] = useState("all");
    const [sort, setSort] = useState("date");

    const [budget, setBudget] = useState(
        () => Number(localStorage.getItem("guestBudget") || 0)
    );

    const [target, setTarget] = useState(
        () => Number(localStorage.getItem("guestTarget") || 0)
    );

    const [form, setForm] = useState({
        type: "expense",
        category: "Makanan",
        amount: "",
        note: "",
        date: new Date().toISOString().slice(0, 10)
    });

    useEffect(() => {
        localStorage.setItem("guestTransactions", JSON.stringify(tx));
    }, [tx]);

    useEffect(() => {
        localStorage.setItem("guestBudget", budget);
    }, [budget]);

    useEffect(() => {
        localStorage.setItem("guestTarget", target);
    }, [target]);

    const income = tx
        .filter(t => t.category?.type === "income")
        .reduce((a, t) => a + Number(t.amount), 0);

    const expense = tx
        .filter(t => t.category?.type === "expense")
        .reduce((a, t) => a + Number(t.amount), 0);

    const filtered = useMemo(
        () =>
            tx
                .filter(
                    t =>
                        (!query ||
                            `${t.note} ${t.category?.name}`
                                .toLowerCase()
                                .includes(query.toLowerCase())) &&
                        (type === "all" || t.category?.type === type) &&
                        (category === "all" || t.category?.name === category)
                )
                .sort((a, b) =>
                    sort === "amount"
                        ? Number(b.amount) - Number(a.amount)
                        : new Date(b.date) - new Date(a.date)
                ),
        [tx, query, type, category, sort]
    );

    const biggest = tx
        .filter(t => t.category?.type === "expense")
        .reduce(
            (a, t) => Number(t.amount) > Number(a.amount || 0) ? t : a,
            {}
        );

    const add = e => {
        e.preventDefault();

        if (!form.amount || Number(form.amount) <= 0) return;

        const cat = cats.find(c => c.name === form.category);

        setTx([
            {
                ...form,
                id: Date.now().toString(),
                amount: Number(form.amount),
                category: cat,
                date: new Date(form.date).toISOString()
            },
            ...tx
        ]);

        setForm({
            ...form,
            amount: "",
            note: ""
        });
    };

    return (
        <AppShell guest>
            <div className="guest-banner surface">
                <div>
                    <strong>Mode tamu aktif</strong>
                    <p className="muted">
                        Data tersimpan di perangkat ini. Buat akun agar data tersinkronisasi.
                    </p>
                </div>

                <Link className="button button-primary" to="/register">
                    Buat akun <ArrowRight size={16} />
                </Link>
            </div>

            <div className="summary-grid">
                <Summary
                    label="Saldo saat ini"
                    value={money(income - expense)}
                    tone="blue"
                />

                <Summary
                    label="Total pemasukan"
                    value={money(income)}
                    tone="green"
                />

                <Summary
                    label="Total pengeluaran"
                    value={money(expense)}
                    tone="red"
                />

                <Summary
                    label="Transaksi"
                    value={tx.length}
                    tone="purple"
                />
            </div>

            <div className="dashboard-grid">
                <div className="surface form-card">
                    <div className="section-heading">
                        <div>
                            <h2>Tambah transaksi</h2>
                            <p className="muted">
                                Catat aktivitas keuangan Anda
                            </p>
                        </div>

                        <Plus size={20} />
                    </div>

                    <form onSubmit={add} className="form-grid">
                        <label className="label">
                            Jenis

                            <select
                                className="field"
                                value={form.type}
                                onChange={e =>
                                    setForm({
                                        ...form,
                                        type: e.target.value,
                                        category: e.target.value === "income"
                                            ? "Gaji"
                                            : "Makanan"
                                    })
                                }
                            >
                                <option value="expense">Pengeluaran</option>
                                <option value="income">Pemasukan</option>
                            </select>
                        </label>

                        <label className="label">
                            Kategori

                            <select
                                className="field"
                                value={form.category}
                                onChange={e =>
                                    setForm({
                                        ...form,
                                        category: e.target.value
                                    })
                                }
                            >
                                {cats
                                    .filter(c => c.type === form.type)
                                    .map(c => (
                                        <option key={c.name}>
                                            {c.name}
                                        </option>
                                    ))}
                            </select>
                        </label>

                        <label className="label">
                            Nominal

                            <input
                                className="field"
                                type="number"
                                min="1"
                                value={form.amount}
                                onChange={e =>
                                    setForm({
                                        ...form,
                                        amount: e.target.value
                                    })
                                }
                                required
                                placeholder="0"
                            />
                        </label>

                        <label className="label">
                            Catatan

                            <input
                                className="field"
                                value={form.note}
                                onChange={e =>
                                    setForm({
                                        ...form,
                                        note: e.target.value
                                    })
                                }
                                placeholder="Contoh: belanja bulanan"
                            />
                        </label>

                        <label className="label">
                            Tanggal

                            <input
                                className="field"
                                type="date"
                                value={form.date}
                                onChange={e =>
                                    setForm({
                                        ...form,
                                        date: e.target.value
                                    })
                                }
                            />
                        </label>

                        <button className="button button-primary" type="submit">
                            Simpan transaksi
                        </button>
                    </form>
                </div>

                <div className="surface chart-card">
                    <div className="section-heading">
                        <div>
                            <h2>Analisis keuangan</h2>
                            <p className="muted">
                                Gambaran dari transaksi Anda
                            </p>
                        </div>
                    </div>

                    <FinanceCharts transactions={tx} />
                </div>
            </div>

            <div className="insight-grid">
                <div className="surface insight-card">
                    <Target size={19} />

                    <div>
                        <strong>Target tabungan</strong>

                        <p>
                            {target
                                ? `${money(Math.max(0, income - expense))} dari ${money(target)}`
                                : "Tetapkan target untuk mulai memantau"}
                        </p>

                        <input
                            className="field"
                            type="number"
                            min="0"
                            value={target || ""}
                            onChange={e => setTarget(Number(e.target.value))}
                            placeholder="Nominal target"
                        />
                    </div>
                </div>

                <div className="surface insight-card">
                    <Filter size={19} />

                    <div>
                        <strong>Budget pengeluaran</strong>

                        <p>
                            {budget
                                ? `${money(expense)} dari ${money(budget)}`
                                : "Tetapkan budget bulanan"}
                        </p>

                        <input
                            className="field"
                            type="number"
                            min="0"
                            value={budget || ""}
                            onChange={e => setBudget(Number(e.target.value))}
                            placeholder="Nominal budget"
                        />
                    </div>
                </div>

                <div className="surface insight-card">
                    <strong>Insight otomatis</strong>

                    <p>
                        {biggest.category
                            ? `Pengeluaran terbesar: ${biggest.category.name} sebesar ${money(biggest.amount)}.`
                            : "Tambahkan transaksi untuk melihat insight."}
                    </p>
                </div>
            </div>

            <div className="surface transaction-panel">
                <div className="section-heading">
                    <div>
                        <h2>Transaksi</h2>
                        <p className="muted">
                            Cari, filter, dan urutkan catatan Anda
                        </p>
                    </div>

                    <button
                        className="button button-secondary"
                        onClick={() => exportToCSV(filtered)}
                    >
                        <Download size={16} />
                        Export CSV
                    </button>
                </div>

                <div className="filter-row">
                    <div className="search-box">
                        <Search size={17} />

                        <input
                            value={query}
                            onChange={e => setQuery(e.target.value)}
                            placeholder="Cari transaksi..."
                        />
                    </div>

                    <select
                        className="field"
                        value={type}
                        onChange={e => setType(e.target.value)}
                    >
                        <option value="all">Semua jenis</option>
                        <option value="income">Pemasukan</option>
                        <option value="expense">Pengeluaran</option>
                    </select>

                    <select
                        className="field"
                        value={category}
                        onChange={e => setCategory(e.target.value)}
                    >
                        <option value="all">Semua kategori</option>

                        {cats.map(c => (
                            <option key={c.name}>
                                {c.name}
                            </option>
                        ))}
                    </select>

                    <select
                        className="field"
                        value={sort}
                        onChange={e => setSort(e.target.value)}
                    >
                        <option value="date">Terbaru</option>
                        <option value="amount">Nominal terbesar</option>
                    </select>
                </div>

                <div className="transaction-list">
                    {filtered.length ? (
                        filtered.map(t => (
                            <div className="transaction-row" key={t.id || t._id}>
                                <div>
                                    <strong>{t.category?.name}</strong>

                                    <p>
                                        {t.note || "Tanpa catatan"} ·{" "}
                                        {new Date(t.date).toLocaleDateString("id-ID")}
                                    </p>
                                </div>

                                <div className="row-end">
                                    <strong
                                        className={
                                            t.category?.type === "income"
                                                ? "text-success"
                                                : "text-danger"
                                        }
                                    >
                                        {t.category?.type === "income" ? "+" : "-"}
                                        {money(t.amount)}
                                    </strong>

                                    <button
                                        className="icon-button"
                                        onClick={() =>
                                            setTx(
                                                tx.filter(
                                                    x =>
                                                        (x.id || x._id) !==
                                                        (t.id || t._id)
                                                )
                                            )
                                        }
                                        aria-label="Hapus transaksi"
                                    >
                                        <Trash2 size={16} />
                                    </button>
                                </div>
                            </div>
                        ))
                    ) : (
                        <p className="muted">
                            Tidak ada transaksi yang sesuai filter.
                        </p>
                    )}
                </div>
            </div>
        </AppShell>
    );
}

function Summary({ label, value, tone }) {
    return (
        <div className={`summary-card surface ${tone}`}>
            <p>{label}</p>
            <strong>{value}</strong>
            <span>Perbarui berdasarkan catatan Anda</span>
        </div>
    );
}
