import { useState } from "react";
import { Link } from "react-router-dom";
import { SlidersHorizontal, Bell, CreditCard, MapPin, Palette, Info, Navigation } from "lucide-react";
import { applyTheme, readTheme } from "../theme";
import Toggle from "../components/Toggle";
import { Field, inp, btnPrimary, btnGhost } from "../components/Modal";
// import api from "../api/axios";

const TABS = [["General", SlidersHorizontal], ["Notifications", Bell], ["Payment", CreditCard], ["Location", MapPin], ["Appearance", Palette]];
const INITIAL = {
  appName: "Khmer Laundry Service", email: "support@laundrykhmer.com", phone: "012 345 678", address: "Phnom Penh, Cambodia",
  notif: { "New Order Notifications": true, "Payment Notifications": true, "Pickup Notifications": true, "Delivery Notifications": true, "System Alerts": true, "Email Notifications": true, "In-App Notifications": true },
  pay: { cod: true, khqr: true, merchant: "Khmer Laundry Service", currency: "USD ($)", account: "khmerlaundry@aba", instructions: "Please include your Order ID (e.g. #ORD-1001) in the transfer note and send the receipt slip." },
  loc: { branch: "Khmer Laundry Service — Toul Kork", branchPhone: "+855 12 345 678", street: "No. 45, Street 289, Sangkat Boeung Kak 1, Khan Toul Kork", city: "Phnom Penh", pin: "11.5761, 104.8929", maxKm: "10", freeMin: "15.00",
    zones: [["Toul Kork & Sen Sok", "Within 3 km radius · Free pickup & delivery", "Free", true], ["Daun Penh & 7 Makara", "3–6 km radius · Standard dispatch", "$1.50", true], ["Chamkarmon & BKK1", "3–7 km radius · Standard dispatch", "$1.50", true], ["Chbar Ampov & Meanchey", "7–12 km radius · Extended coverage", "$2.50", false]] },
  ...readTheme(),
};
const HEAD = {
  General: [SlidersHorizontal, "General Settings", ""],
  Notifications: [Bell, "Notifications", "Set up how you want to receive notifications from the system."],
  Payment: [CreditCard, "Payment", "Manage payment methods, KHQR and payment instructions."],
  Location: [MapPin, "Location", "Manage business address, pickup and delivery service areas."],
  Appearance: [Palette, "Appearance", "Customize logo, colors, theme and interface preferences."],
};
const Qr = () => (
  <div className="hidden w-44 shrink-0 rounded-xl bg-page/70 p-3 text-center sm:block">
    <img src="/khqr.png" alt="KHQR" className="mx-auto size-36 rounded-lg bg-white object-contain p-1" />
    <div className="mt-2 text-xs font-semibold">KHQR Preview</div>
    <div className="text-[10px] text-slate-500">USD · KHR Supported</div>
  </div>
);
const Row = ({ title, desc, checked, onChange }) => (
  <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3 last:border-0">
    <div><div className="text-sm font-semibold">{title}</div><div className="text-xs text-slate-500">{desc}</div></div><Toggle checked={checked} onChange={onChange} /></div>);

export default function Settings() {
  const [tab, setTab] = useState("General");
  const [s, setS] = useState(INITIAL);
  const [saved, setSaved] = useState(false);
  const up = (patch) => { setS({ ...s, ...patch }); setSaved(false); };
  const save = () => { /* TODO: api.put("/settings", s) */ applyTheme({ dark: s.dark, compact: s.compact }); setSaved(true); };
  const reset = () => { setS({ ...INITIAL, ...readTheme() }); setSaved(false); };
  const inpFor = (obj, key, set) => ({ className: inp, value: s[obj]?.[key] ?? s[key], onChange: (e) => set(e.target.value) });

  return (
    <div>
      <h1 className="text-2xl font-bold">Settings</h1><p className="mb-4 text-sm text-slate-500">Manage system settings</p>
      <div className="flex flex-col gap-4 md:flex-row">
        <div className="h-fit rounded-2xl bg-white p-3 shadow-sm md:w-56">
          {TABS.map(([t, Icon]) => (
            <button key={t} onClick={() => setTab(t)} className={`mb-1 flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm ${tab === t ? "bg-sky-100 font-semibold" : ""}`}><Icon size={14} /> {t}</button>))}
        </div>
        <div className="flex-1 rounded-2xl bg-white p-6 shadow-sm">
          {(() => { const [I, title, sub] = HEAD[tab]; return (
            <div className="mb-4 border-b border-slate-200 pb-3"><h2 className="flex items-center gap-2 font-semibold"><I size={18} className="text-brand" /> {title}</h2>{sub && <p className="ml-7 text-xs text-slate-500">{sub}</p>}</div>); })()}
          {tab === "General" && <div className="space-y-4">
            <Field label="Application Name"><input {...inpFor(null, "appName", (v) => up({ appName: v }))} /></Field>
            <Field label="Contact Email"><input type="email" {...inpFor(null, "email", (v) => up({ email: v }))} /></Field>
            <Field label="Phone Number"><input {...inpFor(null, "phone", (v) => up({ phone: v }))} /></Field>
            <Field label="Address"><input {...inpFor(null, "address", (v) => up({ address: v }))} /></Field></div>}
          {tab === "Notifications" && <div>
            <p className="mb-2 text-sm font-semibold">Notification Types</p>
            <div className="mb-4 rounded-xl border border-slate-200">{["New Order Notifications", "Payment Notifications", "Pickup Notifications", "Delivery Notifications", "System Alerts"].map((k) => (
              <Row key={k} title={k} desc={`Notify about ${k.toLowerCase()}`} checked={s.notif[k]} onChange={(v) => up({ notif: { ...s.notif, [k]: v } })} />))}</div>
            <p className="mb-2 text-sm font-semibold">Notification Preferences</p>
            <div className="rounded-xl border border-slate-200">{["Email Notifications", "In-App Notifications"].map((k) => (
              <Row key={k} title={k} desc={k.startsWith("Email") ? "Receive notifications via email." : "Show notifications in the admin dashboard."} checked={s.notif[k]} onChange={(v) => up({ notif: { ...s.notif, [k]: v } })} />))}</div></div>}
          {tab === "Payment" && <div>
            <div className="mb-4 rounded-xl border border-slate-200">
              <Row title="Cash on Delivery / Counter" desc="Accept cash payments at shop counter or upon delivery." checked={s.pay.cod} onChange={(v) => up({ pay: { ...s.pay, cod: v } })} />
              <Row title="KHQR (Bakong)" desc="Display Bakong KHQR code for instant local bank transfers." checked={s.pay.khqr} onChange={(v) => up({ pay: { ...s.pay, khqr: v } })} /></div>
            <p className="mb-2 text-sm font-semibold">KHQR & Bank Details</p>
            <div className="flex gap-4"><div className="grid flex-1 gap-4 sm:grid-cols-2">
              <Field label="Merchant Name"><input {...inpFor("pay", "merchant", (v) => up({ pay: { ...s.pay, merchant: v } }))} /></Field>
              <Field label="Default Currency"><select className={inp} value={s.pay.currency} onChange={(e) => up({ pay: { ...s.pay, currency: e.target.value } })}><option>USD ($)</option><option>KHR (៛)</option></select></Field>
              <Field label="Bakong Account ID"><input {...inpFor("pay", "account", (v) => up({ pay: { ...s.pay, account: v } }))} /></Field>
              <Field label="Payment Instructions"><textarea rows={3} className={inp} value={s.pay.instructions} onChange={(e) => up({ pay: { ...s.pay, instructions: e.target.value } })} /></Field></div><Qr /></div></div>}
          {tab === "Location" && <div className="space-y-4">
            <p className="text-sm font-semibold">Shop Address & Coordinates</p>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Branch Name"><input {...inpFor("loc", "branch", (v) => up({ loc: { ...s.loc, branch: v } }))} /></Field>
              <Field label="Branch Phone"><input {...inpFor("loc", "branchPhone", (v) => up({ loc: { ...s.loc, branchPhone: v } }))} /></Field></div>
            <Field label="Street Address"><input {...inpFor("loc", "street", (v) => up({ loc: { ...s.loc, street: v } }))} /></Field>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="City / Province"><select className={inp} value={s.loc.city} onChange={(e) => up({ loc: { ...s.loc, city: e.target.value } })}><option>Phnom Penh</option><option>Siem Reap</option></select></Field>
              <Field label="Map Pin Coordinates"><div className="relative"><MapPin size={14} className="absolute left-3 top-2.5 text-brand" /><input {...inpFor("loc", "pin", (v) => up({ loc: { ...s.loc, pin: v } }))} className={`${inp} pl-9`} /></div></Field></div>
            <div className="flex items-center justify-between"><p className="text-sm font-semibold">Pickup & Delivery Service Areas</p><span className="rounded-full bg-sky-100 px-2 py-0.5 text-[11px] font-semibold text-brand">{s.loc.zones.filter((z) => z[3]).length} Active Zones</span></div>
            <div className="rounded-xl border border-slate-200">{s.loc.zones.map(([n, d, fee, on], i) => (
              <div key={n} className="flex items-center gap-3 border-b border-slate-100 px-4 py-3 last:border-0">
                <div className="grid size-8 place-items-center rounded-lg bg-sky-100 text-brand"><Navigation size={14} /></div>
                <div className="flex-1"><div className="text-sm font-semibold">{n}</div><div className="text-xs text-slate-500">{d}</div></div>
                <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${fee === "Free" ? "bg-emerald-100 text-emerald-700" : "bg-sky-100"}`}>{fee}</span>
                <Toggle checked={on} onChange={(v) => up({ loc: { ...s.loc, zones: s.loc.zones.map((z, j) => (j === i ? [n, d, fee, v] : z)) } })} /></div>))}</div>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Max Service Radius (km)"><input type="number" {...inpFor("loc", "maxKm", (v) => up({ loc: { ...s.loc, maxKm: v } }))} /></Field>
              <Field label="Free Delivery Minimum ($)"><input type="number" {...inpFor("loc", "freeMin", (v) => up({ loc: { ...s.loc, freeMin: v } }))} /></Field></div></div>}
          {tab === "Appearance" && <div><p className="mb-2 text-sm font-semibold">Interface Preferences</p><div className="rounded-xl border border-slate-200">
            <Row title="Compact Mode" desc="Reduce spacing for more content on screen" checked={s.compact} onChange={(v) => up({ compact: v })} />
            <Row title="Dark Mode" desc="Enable dark theme for the admin panel" checked={s.dark} onChange={(v) => up({ dark: v })} /></div></div>}
          {tab === "Notifications" && <div className="mt-4 flex items-center gap-3 rounded-xl bg-sky-100 p-3 text-xs"><Info size={14} className="text-brand" /><span className="flex-1">You can also manage individual notifications from the notification list.</span><Link to="/notifications" className="rounded-lg bg-white px-3 py-1.5 font-semibold">View Notifications →</Link></div>}
          <div className="mt-6 flex items-center justify-end gap-2 border-t border-slate-200 pt-4">
            {saved && <span className="mr-auto text-sm text-emerald-700">✓ បានរក្សាទុក</span>}
            <button className={btnGhost} onClick={reset}>{tab === "General" ? "Cancel" : "Reset"}</button><button className={btnPrimary} onClick={save}>Save Changes</button></div>
        </div>
      </div>
    </div>
  );
}