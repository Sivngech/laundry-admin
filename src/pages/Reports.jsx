import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

const STATS = [["$2,450", "Total Revenue", "+10%", "bg-sky-50"], ["1,248", "Total Orders", "+12%", "bg-indigo-50"],
  ["956", "Total Customers", "+8%", "bg-emerald-50"], ["92%", "Success Rate", "+2%", "bg-rose-50"]];
const WEEK = [["Mon", 37], ["Tue", 50], ["Wed", 62], ["Thu", 55], ["Fri", 74], ["Sat", 61], ["Sun", 49]].map(([day, revenue]) => ({ day, revenue }));
const BY_SERVICE = [{ name: "Wash & Fold", value: 40, color: "#0097c9" }, { name: "Dry Cleaning", value: 30, color: "#f59e0b" },
  { name: "Wash & Iron", value: 20, color: "#10b981" }, { name: "Others", value: 10, color: "#be3455" }];

export default function Reports() {
  return (
    <div>
      <div className="mb-4 flex items-start justify-between">
        <div><h1 className="text-2xl font-bold">Reports</h1><p className="text-sm text-slate-500">View reports and analytics</p></div>
        <select className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm"><option>Last 30 Days</option><option>Last 7 Days</option><option>Last 3 Months</option></select>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {STATS.map(([v, l, c, bg]) => (
          <div key={l} className={`rounded-2xl p-4 ${bg}`}><div className="text-2xl font-bold">{v}</div>
            <div className="flex justify-between text-xs text-slate-600"><span>{l}</span><b className="text-emerald-700">{c}</b></div></div>))}
      </div>
      <div className="mt-5 grid gap-4 lg:grid-cols-2">
        <div className="rounded-2xl bg-white p-5 shadow-sm"><h2 className="mb-3 font-semibold">Revenue Chart</h2>
          <div className="h-64"><ResponsiveContainer><BarChart data={WEEK}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} /><XAxis dataKey="day" fontSize={11} /><YAxis fontSize={11} /><Tooltip />
            <Bar dataKey="revenue" fill="#5b9bc2" radius={[4, 4, 0, 0]} /></BarChart></ResponsiveContainer></div></div>
        <div className="rounded-2xl bg-white p-5 shadow-sm"><h2 className="mb-3 font-semibold">Orders by Service</h2>
          <div className="flex items-center gap-4">
            <div className="relative h-52 w-52 shrink-0"><ResponsiveContainer><PieChart>
              <Pie data={BY_SERVICE} dataKey="value" innerRadius={60} outerRadius={85} paddingAngle={2}>{BY_SERVICE.map((s) => <Cell key={s.name} fill={s.color} />)}</Pie></PieChart></ResponsiveContainer>
              <div className="absolute inset-0 grid place-items-center text-center"><div><div className="text-xl font-bold">1,248</div><div className="text-xs text-slate-500">Orders</div></div></div></div>
            <ul className="flex-1 space-y-2 text-sm">{BY_SERVICE.map((s) => (
              <li key={s.name} className="flex items-center gap-2"><span className="size-2.5 rounded-full" style={{ background: s.color }} />{s.name}<b className="ml-auto">{s.value}%</b></li>))}</ul>
          </div></div>
      </div>
    </div>
  );
}