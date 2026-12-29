import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, MapPin, Package, Truck } from "lucide-react";
import { Field, inp, btnPrimary, btnGhost } from "../components/Modal";
import { addSchedule } from "../data/store";
// import api from "../api/axios";

export default function NewSchedule() {
  const nav = useNavigate();
  const [f, setF] = useState({ order: "#ORD-1006 — Sok Ravy", phone: "012 345 678", type: "Pickup", date: "", slot: "09:00 AM - 10:00 AM",
    address: "", driver: "Vannak Sovann (Moto #04)", status: "Scheduled", note: "" });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const submit = (e) => {
    e.preventDefault();
    if (!f.date || !f.address.trim()) return alert("សូមជ្រើសថ្ងៃ និងបញ្ចូលអាសយដ្ឋាន");
    // TODO: await api.post("/schedules", f);
    const day = new Date(f.date + "T00:00").toLocaleDateString("en-US", { month: "short", day: "numeric" });
    addSchedule({ id: f.order.split(" ")[0], type: f.type, address: f.address, schedule: `${day}, ${f.slot.split(" - ")[0]}`, status: f.status });
    nav("/pickup");
  };
  return (
    <div className="max-w-2xl">
      <Link to="/pickup" className="mb-2 flex items-center gap-1 text-xs text-brand"><ArrowLeft size={12} /> Back to Pickup & Delivery</Link>
      <h1 className="text-2xl font-bold">Create New Schedule</h1>
      <p className="mb-4 text-sm text-slate-500">Assign a pickup or delivery slot and driver for a customer order</p>
      <form onSubmit={submit} className="space-y-4 rounded-2xl bg-white p-6 shadow-sm">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Order ID"><select className={inp} value={f.order} onChange={set("order")}><option>#ORD-1006 — Sok Ravy</option><option>#ORD-1007 — Chan Dara</option></select></Field>
          <Field label="Customer Phone"><input className={inp} value={f.phone} onChange={set("phone")} /></Field>
        </div>
        <Field label="Schedule Type">
          <div className="grid grid-cols-2 gap-3">{[["Pickup", Package], ["Delivery", Truck]].map(([t, Icon]) => (
            <button type="button" key={t} onClick={() => setF({ ...f, type: t })}
              className={`flex items-center justify-center gap-2 rounded-xl border-2 py-3 text-sm font-semibold ${f.type === t ? "border-emerald-500 bg-emerald-50" : "border-transparent bg-page"}`}><Icon size={14} /> {t}</button>))}</div>
        </Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Schedule Date"><input type="date" className={inp} value={f.date} onChange={set("date")} /></Field>
          <Field label="Time Slot"><select className={inp} value={f.slot} onChange={set("slot")}>
            {["09:00 AM - 10:00 AM", "10:00 AM - 11:00 AM", "01:00 PM - 02:00 PM", "03:00 PM - 04:00 PM"].map((s) => <option key={s}>{s}</option>)}</select></Field>
        </div>
        <Field label={`${f.type} Address`}><div className="relative"><MapPin size={14} className="absolute left-3 top-3 text-brand" />
          <input className={`${inp} pl-9`} placeholder="No. 123, St. 271, Chamkarmon, Phnom Penh" value={f.address} onChange={set("address")} /></div></Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Assign Driver"><select className={inp} value={f.driver} onChange={set("driver")}><option>Vannak Sovann (Moto #04)</option><option>Sok Heng (Moto #07)</option></select></Field>
          <Field label="Status"><select className={inp} value={f.status} onChange={set("status")}><option>Scheduled</option><option>In Progress</option><option>Delivered</option></select></Field>
        </div>
        <Field label="Special Instructions"><textarea rows={3} className={inp} placeholder="e.g., Call customer upon arrival at the main gate..." value={f.note} onChange={set("note")} /></Field>
        <div className="flex justify-end gap-2"><button type="button" className={btnGhost} onClick={() => nav("/pickup")}>Cancel</button><button className={btnPrimary}>✓ Create Schedule</button></div>
      </form>
    </div>
  );
}