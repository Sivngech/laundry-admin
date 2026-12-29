import { useState } from "react";
import { ShoppingBag, Users, Truck, DollarSign } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
// import api from "../api/axios";

const STATS = [
  { label: "Total Orders", value: "1,248", change: "+12%", icon: ShoppingBag, bg: "bg-sky-50" },
  { label: "Total Customers", value: "956", change: "+8%", icon: Users, bg: "bg-emerald-50" },
  { label: "Completed Orders", value: "872", change: "+14%", icon: Truck, bg: "bg-rose-50" },
  { label: "Total Revenue", value: "$2,450", change: "+15%", icon: DollarSign, bg: "bg-indigo-50" },
];
const RANGES = {
  "7D": [["Dec 04", 520, 380], ["Dec 06", 610, 450], ["Dec 08", 700, 520], ["Dec 10", 880, 740]],
  "30D": [["Nov 12", 320, 250], ["Nov 19", 450, 380], ["Nov 26", 520, 450], ["Dec 03", 680, 590], ["Dec 10", 900, 750]],
  "3M": [["Oct", 300, 220], ["Nov", 560, 430], ["Dec", 900, 750]],
  "1Y": [["Q1", 200, 150], ["Q2", 420, 300], ["Q3", 650, 520], ["Q4", 900, 750]],
};
const STATUS = [
  { name: "Pending", value: 18, color: "#f59e0b" },
  { name: "Processing", value: 32, color: "#0097c9" },
  { name: "On Delivery", value: 28, color: "#6366f1" },
  { name: "Completed", value: 22, color: "#10b981" },
];

export default function Dashboard() {
  const [range, setRange] = useState("30D");
  const data = RANGES[range].map(([name, orders, revenue]) => ({ name, orders, revenue }));

  return (
    <div>
      <h1 className="text-2xl font-bold">Dashboard</h1>
      <p className="mb-5 text-sm text-slate-500">Welcome back, Admin</p>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {STATS.map(({ label, value, change, icon: Icon, bg }) => (
          <div key={label} className={`flex items-center gap-3 rounded-2xl p-4 ${bg}`}>
            <div className="grid size-11 place-items-center rounded-xl bg-white"><Icon size={18} /></div>
            <div><div className="text-2xl font-bold">{value}</div><div className="text-xs text-slate-600">{label}</div></div>
            <span className="ml-auto self-end text-xs font-semibold text-emerald-700">{change}</span>
          </div>
        ))}
      </div>
      <div className="mt-5 grid gap-4 lg:grid-cols-3">
        <div className="rounded-2xl bg-white p-5 shadow-sm lg:col-span-2">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="font-semibold">Order Overview</h2>
            <div className="flex gap-1 rounded-full bg-page p-1">
              {Object.keys(RANGES).map((r) => (
                <button key={r} onClick={() => setRange(r)}
                  className={`rounded-full px-3 py-1 text-xs ${range === r ? "bg-brand text-white" : ""}`}>{r}</button>
              ))}
            </div>
          </div>
          <div className="h-64">
            <ResponsiveContainer>
              <AreaChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" fontSize={11} /><YAxis fontSize={11} /><Tooltip />
                <Area type="monotone" dataKey="orders" stroke="#0097c9" fill="#0097c9" fillOpacity={0.12} />
                <Area type="monotone" dataKey="revenue" stroke="#be3455" fill="#be3455" fillOpacity={0.06} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="rounded-2xl bg-white p-5 shadow-sm">
          <div className="mb-3 flex justify-between"><h2 className="font-semibold">Order Status</h2><span className="text-xs text-slate-500">All active</span></div>
          <div className="relative h-44">
            <ResponsiveContainer>
              <PieChart>
                <Pie data={STATUS} dataKey="value" innerRadius={55} outerRadius={80} paddingAngle={2}>
                  {STATUS.map((s) => <Cell key={s.name} fill={s.color} />)}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 grid place-items-center text-center">
              <div><div className="text-xl font-bold">1,248</div><div className="text-xs text-slate-500">Total</div></div>
            </div>
          </div>
          <ul className="mt-3 space-y-1.5 text-sm">
            {STATUS.map((s) => (
              <li key={s.name} className="flex items-center gap-2">
                <span className="size-2.5 rounded-full" style={{ background: s.color }} />{s.name}
                <span className="ml-auto font-semibold">{s.value}%</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}