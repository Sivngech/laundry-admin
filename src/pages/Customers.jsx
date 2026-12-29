import { useMemo, useState } from "react";
import { Pencil, Trash2, Plus, Search } from "lucide-react";
import StatusBadge from "../components/StatusBadge";
import Modal, { Field, inp, btnPrimary, btnGhost } from "../components/Modal";
import ImageUpload from "../components/ImageUpload";
// import api from "../api/axios";

const MOCK = [
  { id: 1, name: "Sok Ravy", phone: "012 345 678", email: "sokravy@gmail.com", status: "Active" },
  { id: 2, name: "Chan Dara", phone: "097 111 222", email: "chandara@gmail.com", status: "Active" },
  { id: 3, name: "Chea SreyLeak", phone: "086 222 333", email: "cheasrey@gmail.com", status: "Active" },
  { id: 4, name: "Jung kook", phone: "088 333 444", email: "jungkook@gmail.com", status: "Active" },
  { id: 5, name: "Dara Phally", phone: "092 555 666", email: "daraphally@gmail.com", status: "Inactive" },
];
const PER_PAGE = 5;
const EMPTY = { name: "", phone: "", email: "", status: "Active" };

export default function Customers() {
  const [rows, setRows] = useState(MOCK);
  const [q, setQ] = useState(""); const [status, setStatus] = useState("All"); const [page, setPage] = useState(1);
  const [form, setForm] = useState(null); // null = ปិទ, object = modal បើក
  const filtered = useMemo(() => rows.filter((r) => (status === "All" || r.status === status) &&
    (r.name + r.email + r.phone).toLowerCase().includes(q.toLowerCase())), [rows, q, status]);
  const pages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const view = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  const save = () => {
    if (!form.name.trim() || !form.phone.trim()) return alert("សូមបំពេញឈ្មោះ និងលេខទូរស័ព្ទ");
    // TODO: api.post("/customers", form) ឬ api.put(`/customers/${form.id}`, form)
    setRows(form.id ? rows.map((r) => (r.id === form.id ? form : r)) : [{ ...form, id: Date.now() }, ...rows]);
    setForm(null);
  };
  const remove = (id) => window.confirm("តើអ្នកចង់លុបអតិថិជននេះមែនទេ?") && setRows(rows.filter((r) => r.id !== id));

  return (
    <div>
      <div className="mb-4 flex items-start justify-between">
        <div><h1 className="text-2xl font-bold">Customers</h1><p className="text-sm text-slate-500">Manage your customers</p></div>
        <button onClick={() => setForm(EMPTY)} className={`${btnPrimary} flex items-center gap-2 rounded-full`}><Plus size={16} /> Add Customer</button>
      </div>
      <div className="rounded-2xl bg-white p-5 shadow-sm">
        <div className="mb-4 flex justify-between">
          <div className="relative w-64"><Search size={14} className="absolute left-3 top-2.5 text-slate-500" />
            <input value={q} onChange={(e) => { setQ(e.target.value); setPage(1); }} placeholder="Search customer..." className="w-full rounded-lg bg-page py-2 pl-9 text-sm outline-none" /></div>
          <select value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }} className="rounded-lg border border-slate-200 px-3 text-sm">
            <option>All</option><option>Active</option><option>Inactive</option></select>
        </div>
        <table className="w-full text-left text-sm">
          <thead className="text-xs text-slate-600"><tr className="border-b border-slate-200">
            {["#", "Avatar", "Name", "Phone", "Email", "Status"].map((h) => <th key={h} className="py-3">{h}</th>)}<th className="text-right">Action</th></tr></thead>
          <tbody>
            {view.map((r, i) => (
              <tr key={r.id} className="border-b border-slate-100">
                <td className="py-4">{(page - 1) * PER_PAGE + i + 1}</td>
                <td><div className="grid size-8 place-items-center overflow-hidden rounded-full bg-sky-100 text-xs font-bold text-brand">
                  {r.avatar ? <img src={r.avatar} alt="" className="size-full object-cover" /> : r.name[0]}</div></td>
                <td className="font-medium">{r.name}</td><td>{r.phone}</td><td>{r.email}</td><td><StatusBadge status={r.status} /></td>
                <td className="text-right">
                  <button onClick={() => setForm(r)} className="mr-3 text-sky-700"><Pencil size={14} /></button>
                  <button onClick={() => remove(r.id)} className="text-red-600"><Trash2 size={14} /></button></td>
              </tr>))}
            {!view.length && <tr><td colSpan={7} className="py-8 text-center text-slate-500">រកមិនឃើញអតិថិជន</td></tr>}
          </tbody>
        </table>
        <div className="mt-4 flex items-center justify-between text-xs text-slate-500">
          <span>Showing {view.length} of {filtered.length}</span>
          <div className="flex gap-1">{Array.from({ length: pages }, (_, n) => n + 1).map((n) => (
            <button key={n} onClick={() => setPage(n)} className={`size-7 rounded-md border ${n === page ? "bg-brand text-white" : "border-slate-200"}`}>{n}</button>))}</div>
        </div>
      </div>
      {form && (
        <Modal title={form.id ? "Edit Customer" : "Add Customer"} subtitle="Enter customer details" onClose={() => setForm(null)}
          footer={<><button className={btnGhost} onClick={() => setForm(null)}>Cancel</button><button className={btnPrimary} onClick={save}>Save Customer</button></>}>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Full Name *"><input className={inp} placeholder="Enter customer name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></Field>
            <Field label="Phone Number *"><input className={inp} placeholder="012 345 678" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></Field>
            <Field label="Email"><input type="email" className={inp} placeholder="customer@gmail.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></Field>
            <Field label="Status"><select className={inp} value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}><option>Active</option><option>Inactive</option></select></Field>
          </div>
          <div className="mt-4 text-xs font-semibold text-slate-600">Avatar (Optional)</div>
          <div className="mt-1"><ImageUpload onFile={(f) => setForm({ ...form, avatar: URL.createObjectURL(f) })} /></div>
        </Modal>
      )}
    </div>
  );
}