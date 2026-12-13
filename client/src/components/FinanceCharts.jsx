import { useMemo } from "react";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import dayjs from "dayjs";

const COLORS = ["#24c9b1", "#ff6584"];
const money = value => `Rp${Number(value).toLocaleString("id-ID")}`;
const shortMoney = value => { const n = Number(value); return n >= 1000000 ? `Rp${(n / 1000000).toFixed(1)}jt` : n >= 1000 ? `Rp${Math.round(n / 1000)}rb` : `Rp${n}`; };
const tooltip = value => money(value);

function ChartCard({ title, subtitle, children, className = "" }) {
  return <section className={`chart-surface ${className}`}><div className="chart-heading"><div><h3>{title}</h3><p>{subtitle}</p></div><span className="chart-dot" /></div>{children}</section>;
}

function ModernTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return <div className="chart-tooltip"><strong>{label}</strong>{payload.map(item => <div key={item.dataKey}><span style={{ background: item.color }} />{item.name || item.dataKey}<b>{money(item.value)}</b></div>)}</div>;
}

export default function FinanceCharts({ transactions = [] }) {
  const { pieData, categoryData, monthlyData, totalIncome, totalExpense } = useMemo(() => {
    const income = transactions.filter(t => t.category?.type === "income");
    const expense = transactions.filter(t => t.category?.type === "expense");
    const categories = {};
    transactions.forEach(t => { const name = t.category?.name || "Tanpa kategori"; categories[name] = (categories[name] || 0) + Number(t.amount); });
    const months = {};
    transactions.forEach(t => { const month = dayjs(t.date).format("YYYY-MM"); if (!months[month]) months[month] = { month, label: dayjs(t.date).format("MMM YY"), income: 0, expense: 0 }; months[month][t.category?.type] += Number(t.amount); });
    const totalIncome = income.reduce((sum, t) => sum + Number(t.amount), 0);
    const totalExpense = expense.reduce((sum, t) => sum + Number(t.amount), 0);
    return { totalIncome, totalExpense, pieData: [{ name: "Pemasukan", value: totalIncome }, { name: "Pengeluaran", value: totalExpense }], categoryData: Object.entries(categories).map(([category, total]) => ({ category, total })).sort((a,b) => b.total - a.total), monthlyData: Object.values(months).sort((a,b) => a.month.localeCompare(b.month)) };
  }, [transactions]);

  return <div className="charts-dashboard">
    <ChartCard title="Arus kas" subtitle="Perbandingan pemasukan dan pengeluaran">
      <div className="donut-layout"><div className="donut-wrap"><ResponsiveContainer width="100%" height={220}><PieChart><Pie data={pieData} dataKey="value" innerRadius={66} outerRadius={88} paddingAngle={5} stroke="none">{pieData.map((entry, index) => <Cell key={entry.name} fill={COLORS[index]} />)}</Pie><Tooltip formatter={tooltip} /></PieChart></ResponsiveContainer><div className="donut-center"><strong>{money(totalIncome - totalExpense)}</strong><span>Saldo bersih</span></div></div><div className="chart-legend">{pieData.map((item,index) => <div key={item.name}><span className="legend-swatch" style={{ background: COLORS[index] }} /><span>{item.name}</span><b>{money(item.value)}</b></div>)}</div></div>
    </ChartCard>
    <ChartCard title="Kategori terbesar" subtitle="Total aktivitas berdasarkan kategori"><ResponsiveContainer width="100%" height={230}><BarChart data={categoryData} layout="vertical" margin={{ top: 5, right: 18, left: 8, bottom: 5 }}><CartesianGrid horizontal={false} stroke="var(--chart-grid)" /><XAxis type="number" tickFormatter={shortMoney} axisLine={false} tickLine={false} tick={{ fill: "var(--muted)", fontSize: 11 }} /><YAxis type="category" dataKey="category" width={82} axisLine={false} tickLine={false} tick={{ fill: "var(--muted)", fontSize: 11 }} /><Tooltip content={<ModernTooltip />} cursor={{ fill: "rgba(86,103,245,.06)" }} /><Bar dataKey="total" name="Total" fill="url(#barGradient)" radius={[0, 8, 8, 0]} barSize={18} /></BarChart></ResponsiveContainer></ChartCard>
    <ChartCard title="Tren bulanan" subtitle="Pergerakan arus kas dari waktu ke waktu" className="chart-wide"><ResponsiveContainer width="100%" height={280}><AreaChart data={monthlyData} margin={{ top: 10, right: 8, left: 0, bottom: 0 }}><defs><linearGradient id="incomeGradient" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#24c9b1" stopOpacity=".35"/><stop offset="100%" stopColor="#24c9b1" stopOpacity="0"/></linearGradient><linearGradient id="expenseGradient" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#ff6584" stopOpacity=".28"/><stop offset="100%" stopColor="#ff6584" stopOpacity="0"/></linearGradient><linearGradient id="barGradient" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#5667f5"/><stop offset="100%" stopColor="#23c9dc"/></linearGradient></defs><CartesianGrid vertical={false} stroke="var(--chart-grid)" /><XAxis dataKey="label" axisLine={false} tickLine={false} tick={{ fill: "var(--muted)", fontSize: 11 }} /><YAxis tickFormatter={shortMoney} axisLine={false} tickLine={false} tick={{ fill: "var(--muted)", fontSize: 11 }} width={58} /><Tooltip content={<ModernTooltip />} /><Area type="monotone" dataKey="income" name="Pemasukan" stroke="#24c9b1" strokeWidth={3} fill="url(#incomeGradient)" /><Area type="monotone" dataKey="expense" name="Pengeluaran" stroke="#ff6584" strokeWidth={3} fill="url(#expenseGradient)" /></AreaChart></ResponsiveContainer></ChartCard>
  </div>;
}
