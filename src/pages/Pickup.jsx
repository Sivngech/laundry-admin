import { useState } from "react";
import { Link } from "react-router-dom";
import { Plus, MapPin } from "lucide-react";
import StatusBadge from "../components/StatusBadge";
import { btnPrimary } from "../components/Modal";
import { schedules } from "../data/store";
// import api from "../api/axios";


export default function Pickup() {
  const [tab, setTab] = useState("All");
  const rows = schedules.filter((r) => tab === "All" || r.status === tab);
  return (
    <div>
      <div className="mb-4 flex items-start justify-between">
        <div><h1 className="text-2xl font-bold">Pickup & Delivery</h1><p className="text-sm text-slate-500">Manage pickup and delivery schedule</p></div>
        <Link to="/pickup/new" className={`${btnPrimary} flex items-center gap-2 rounded-full`}><Plus size={16} /> New Schedule</Link>
      </div>
      <div className="rounded-2xl bg-white p-5 shadow-sm">
        <div className="mb-4 flex gap-2">{["All", "Scheduled", "In Progress", "Delivered"].map((t) => (
          <button key={t} onClick={() => setTab(t)} className={`rounded-full px-3 py-1 text-xs ${tab === t ? "bg-brand text-white" : "bg-page"}`}>{t}</button>))}</div>
        <table className="w-full text-left text-sm">
          <thead className="text-xs text-slate-600"><tr className="border-b border-slate-200">
            {["#", "Order ID", "Type", "Address", "Schedule", "Status"].map((h) => <th key={h} className="py-3">{h}</th>)}<th className="text-right">Action</th></tr></thead>
          <tbody>{rows.map((r, i) => (
            <tr key={r.id} className="border-b border-slate-100">
              <td className="py-4">{i + 1}</td><td className="font-mono text-xs font-semibold text-sky-800">{r.id}</td>
              <td><StatusBadge status={r.type} /></td><td>{r.address}</td><td>{r.schedule}</td><td><StatusBadge status={r.status} /></td>
              <td className="text-right"><button className="text-brand"><MapPin size={14} /></button></td>
            </tr>))}</tbody>
        </table>
      </div>
    </div>
  );
}