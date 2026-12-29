import { useMemo, useState } from "react";
import { Eye, Trash2, Search, WashingMachine, Sparkles, Waves, Zap } from "lucide-react";
import StatusBadge from "../components/StatusBadge";
// import api from "../api/axios";

const MOCK = [
  { id: "#ORD-1001", customer: "Sok Ravy", service: "Wash & Fold", date: "2026-12-10", time: "10:00 AM", status: "Processing", total: 6.5 },
  { id: "#ORD-1002", customer: "Chan Dara", service: "Dry Cleaning", date: "2026-12-10", time: "02:00 PM", status: "Pending", total: 8 },
  { id: "#ORD-1003", customer: "Chea SreyLeak", service: "Wash & Iron", date: "2026-12-09", time: "04:00 PM", status: "Completed", total: 7.5 },
  { id: "#ORD-1004", customer: "Lim Vannak", service: "Laundry Express", date: "2026-12-09", time: "08:00 PM", status: "On Delivery", total: 10 },
  { id: "#ORD-1005", customer: "Dara Phally", service: "Wash & Fold", date: "2026-12-08", time: "03:00 PM", status: "Completed", total: 8.5 },
];
const ICONS = { "Wash & Fold": [WashingMachine, "text-sky-600"], "Dry Cleaning": [Sparkles, "text-indigo-600"], "Wash & Iron": [Waves, "text-teal-600"], "Laundry Express": [Zap, "text-emerald-600"] };
const TABS = ["All", "Pending", "Processing", "On Delivery", "Completed"];
const PER_PAGE = 5;

export default function Orders() {
  const [rows, setRows] = useState(MOCK);
  const [tab, setTab] = useState("All");
  const [q, setQ] = useState("");
  const [date, setDate] = useState("");
  const [page, setPage] = useState(1);

  // ពេល Backend រួច: useEffect(() => { api.get("/orders").then(r => setRows(r.data.data)) }, []);

  const count = (t) => (t === "All" ? rows.length : rows.filter((r) => r.status === t).length);
  const filtered = useMemo(() => rows.filter((r) =>
    (tab === "All" || r.status === tab) &&
    (!date || r.date === date) &&
    (r.id + r.customer + r.service).toLowerCase().includes(q.toLowerCase())), [rows, tab, q, date]);
  const pages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const view = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);
  const remove = (id) => window.confirm("តើអ្នកចង់លុបការកម្ម៉ង់នេះមែនទេ?") && setRows(rows.filter((r) => r.id !== id));

  return (
    <div>
      <h1 className="text-2xl font-bold">Orders</h1>
      <p className="mb-4 text-sm text-slate-500">Manage customer orders</p>
      <div className="rounded-2xl bg-white p-5 shadow-sm">
        <div className="mb-4 flex flex-wrap gap-2">
          {TABS.map((t) => (
            <button key={t} onClick={() => { setTab(t); setPage(1); }}
              className={`rounded-full px-3 py-1 text-xs ${tab === t ? "bg-brand text-white" : "bg-page"}`}>
              {t} ({count(t)})
            </button>
          ))}
        </div>
        <div className="mb-4 flex justify-between">
          <div className="relative w-64">
            <Search size={14} className="absolute left-3 top-2.5 text-slate-500" />
            <input value={q} onChange={(e) => { setQ(e.target.value); setPage(1); }}
              placeholder="Search order..." className="w-full rounded-lg bg-page py-2 pl-9 text-sm outline-none" />
          </div>
          <select value={date} onChange={(e) => { setDate(e.target.value); setPage(1); }} className="rounded-lg border border-slate-200 px-3 text-sm">
            <option value="">All Date</option>{[...new Set(rows.map((r) => r.date))].map((d) => <option key={d} value={d}>{d}</option>)}</select>
        </div>
        <table className="w-full text-left text-sm">
          <thead className="text-xs text-slate-600">
            <tr className="border-b border-slate-200">
              {["#", "Order ID", "Customer", "Service", "Pickup Date", "Status", "Total"].map((h) => <th key={h} className="py-3">{h}</th>)}
              <th className="py-3 text-right">Action</th>
            </tr>
          </thead>
          <tbody>
            {view.map((r, i) => (
              <tr key={r.id} className="border-b border-slate-100">
                <td className="py-4">{(page - 1) * PER_PAGE + i + 1}</td>
                <td className="font-mono text-xs font-semibold text-sky-800">{r.id}</td>
                <td className="font-medium">{r.customer}</td><td><span className="flex items-center gap-1.5">{(() => { const [I, c] = ICONS[r.service] || [WashingMachine, ""]; return <I size={13} className={c} />; })()}{r.service}</span></td>
                <td>{r.date} {r.time}</td>
                <td><StatusBadge status={r.status} /></td>
                <td className="font-semibold">${r.total.toFixed(2)}</td>
                <td className="text-right">
                  <button className="mr-3 text-brand"><Eye size={14} /></button>
                  <button onClick={() => remove(r.id)} className="text-red-600"><Trash2 size={14} /></button>
                </td>
              </tr>
            ))}
            {!view.length && <tr><td colSpan={8} className="py-8 text-center text-slate-500">រកមិនឃើញការកម្ម៉ង់</td></tr>}
          </tbody>
        </table>
        <div className="mt-4 flex items-center justify-between text-xs text-slate-500">
          <span>Showing {view.length} of {filtered.length}</span>
          <div className="flex gap-1">
            {Array.from({ length: pages }, (_, n) => n + 1).map((n) => (
              <button key={n} onClick={() => setPage(n)}
                className={`size-7 rounded-md border ${n === page ? "bg-brand text-white" : "border-slate-200"}`}>{n}</button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}