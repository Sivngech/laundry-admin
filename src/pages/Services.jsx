import { useState } from "react";
import { Plus, Pencil, Trash2 } from "lucide-react";
import Modal, { Field, inp, btnPrimary, btnGhost } from "../components/Modal";
import ImageUpload from "../components/ImageUpload";
// import api from "../api/axios";

const MOCK = [
  { id: 1, name: "Wash & Fold", type: "Per kg", price: 1.5, unit: "kg", status: "Active" },
  { id: 2, name: "Dry Cleaning", type: "Per piece", price: 2.5, unit: "piece", status: "Active" },
  { id: 3, name: "Wash & Iron", type: "Per piece", price: 2, unit: "piece", status: "Active" },
  { id: 4, name: "Laundry Express", type: "Per kg", price: 3, unit: "kg", status: "Active" },
];
const EMPTY = { name: "", type: "", price: "", description: "", status: "Active" };

export default function Services() {
  const [rows, setRows] = useState(MOCK);
  const [form, setForm] = useState(null);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const save = () => {
    if (!form.name.trim() || !form.type || form.price === "") return alert("សូមបំពេញឈ្មោះ ប្រភេទ និងតម្លៃ");
    // TODO: api.post("/services", form) / api.put(...)
    const item = { ...form, price: Number(form.price), unit: form.type === "Per kg" ? "kg" : "piece" };
    setRows(form.id ? rows.map((r) => (r.id === form.id ? item : r)) : [...rows, { ...item, id: Date.now() }]);
    setForm(null);
  };
  const remove = (id) => window.confirm("តើអ្នកចង់លុបសេវានេះមែនទេ?") && setRows(rows.filter((r) => r.id !== id));

  return (
    <div>
      <div className="mb-4 flex items-start justify-between">
        <div><h1 className="text-2xl font-bold">Services</h1><p className="text-sm text-slate-500">Manage laundry services</p></div>
        <button onClick={() => setForm(EMPTY)} className={`${btnPrimary} flex items-center gap-2 rounded-full`}><Plus size={16} /> Add Service</button>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {rows.map((s) => (
          <div key={s.id} className="rounded-2xl bg-white p-3 shadow-sm">
            <div className="mb-3 h-28 overflow-hidden rounded-xl bg-sky-100">{s.image && <img src={s.image} alt="" className="size-full object-cover" />}</div>
            <div className="font-semibold">{s.name}</div>
            <div className="mb-3 text-xs font-semibold text-brand">${s.price.toFixed(2)} / {s.unit}</div>
            <div className="flex gap-2 border-t border-slate-100 pt-3">
              <button onClick={() => setForm(s)} className="flex flex-1 items-center justify-center gap-1 rounded-md bg-page py-1.5 text-xs"><Pencil size={12} /> Edit</button>
              <button onClick={() => remove(s.id)} className="flex flex-1 items-center justify-center gap-1 rounded-md bg-red-100 py-1.5 text-xs text-red-600"><Trash2 size={12} /> Delete</button>
            </div>
          </div>
        ))}
      </div>
      {form && (
        <Modal title={form.id ? "Edit Service" : "Create Service"} subtitle="Add a new laundry service to your system" onClose={() => setForm(null)}
          footer={<><button className={btnGhost} onClick={() => setForm(null)}>Cancel</button><button className={btnPrimary} onClick={save}>Save Service</button></>}>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Service Name *"><input className={inp} placeholder="e.g. Wash & Fold" value={form.name} onChange={set("name")} /></Field>
            <Field label="Service Type *"><select className={inp} value={form.type} onChange={set("type")}><option value="">Select service type</option><option>Per kg</option><option>Per piece</option></select></Field>
            <Field label="Price *"><input type="number" min="0" step="0.01" className={inp} placeholder="0.00" value={form.price} onChange={set("price")} /></Field>
            <Field label="Description"><textarea rows={2} className={inp} placeholder="Enter service description (optional)" value={form.description || ""} onChange={set("description")} /></Field>
          </div>
          <div className="mt-4 text-xs font-semibold text-slate-600">Service Image</div>
          <div className="mt-1"><ImageUpload onFile={(f) => setForm({ ...form, image: URL.createObjectURL(f) })} /></div>
          <div className="mt-4 text-xs font-semibold text-slate-600">Status</div>
          <div className="mt-1 flex gap-4 text-sm">{["Active", "Inactive"].map((s) => (
            <label key={s} className="flex items-center gap-1"><input type="radio" checked={form.status === s} onChange={() => setForm({ ...form, status: s })} /> {s}</label>))}</div>
        </Modal>
      )}
    </div>
  );
}