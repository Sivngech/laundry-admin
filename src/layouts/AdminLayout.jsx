import { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { LayoutDashboard, Users, Shirt, ClipboardList, Truck, BarChart3, Settings, LogOut, Search, Bell, ShoppingBag, CreditCard, CheckCircle2, WashingMachine, ChevronDown } from "lucide-react";
import Modal, { btnPrimary, btnGhost } from "../components/Modal";

const menu = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/customers", label: "Customers", icon: Users },
  { to: "/services", label: "Services", icon: Shirt },
  { to: "/orders", label: "Orders", icon: ClipboardList },
  { to: "/pickup", label: "Pickup & Delivery", icon: Truck },
  { to: "/reports", label: "Reports", icon: BarChart3 },
  { to: "/settings", label: "Settings", icon: Settings },
];
const INIT = [
  { id: 1, icon: ShoppingBag, tag: "New Order", title: "New Order Received", text: "Order #ORD-004 has been placed.", ago: "2 min ago", unread: true, info: [["Order ID", "#ORD-004"], ["Customer", "Sok Ravy"], ["Service", "Wash & Fold"], ["Total Amount", "$3.50"]] },
  { id: 2, icon: CreditCard, tag: "Payment", title: "Payment Successful", text: "Payment for order #ORD-003 received.", ago: "10 min ago", unread: true, info: [["Order ID", "#ORD-003"], ["Method", "KHQR"], ["Amount", "$7.50"]] },
  { id: 3, icon: Truck, tag: "Pickup", title: "Pickup Request", text: "A customer requested laundry pickup.", ago: "30 min ago", unread: true, info: [["Customer", "Chan Dara"], ["Address", "No. 456, St. 163"]] },
  { id: 4, icon: CheckCircle2, tag: "Delivery", title: "Order Delivered", text: "Order #ORD-002 was delivered successfully.", ago: "1 hour ago", unread: false, info: [["Order ID", "#ORD-002"], ["Customer", "Chan Dara"]] },
];

export default function AdminLayout() {
  const nav = useNavigate();
  const [notifs, setNotifs] = useState(INIT);
  const [open, setOpen] = useState(false);
  const [sel, setSel] = useState(null);
  const unread = notifs.filter((n) => n.unread).length;
  const markRead = (id) => setNotifs((l) => l.map((n) => (n.id === id ? { ...n, unread: false } : n)));
  const logout = () => { localStorage.removeItem("token"); nav("/login"); };

  return (
    <div className="flex min-h-screen">
      <aside className="w-60 shrink-0 bg-sidebar text-white flex flex-col p-3">
        <div className="flex items-center gap-3 px-2 py-4 font-semibold leading-tight">
          <div className="grid size-9 place-items-center rounded-full bg-sky-300 text-brand"><WashingMachine size={18} /></div> Khmer Laundry<br />Service
        </div>
        <nav className="mt-4 flex-1 space-y-1">
          {menu.map(({ to, label, icon: Icon }) => (
            <NavLink key={to} to={to}
              className={({ isActive }) => `flex items-center gap-3 rounded-lg px-3 py-2 text-sm ${isActive ? "bg-accent" : "hover:bg-white/10"}`}>
              <Icon size={16} /> {label}
            </NavLink>
          ))}
        </nav>
        <button onClick={logout} className="flex items-center gap-3 border-t border-white/20 px-3 py-4 text-sm"><LogOut size={16} /> Logout</button>
      </aside>
      <div className="flex-1 min-w-0">
        <header className="relative flex items-center justify-between bg-white px-6 py-3">
          <div className="relative w-80">
            <Search size={14} className="absolute left-3 top-2.5 text-slate-500" />
            <input placeholder="Search anything..." className="w-full rounded-full bg-page py-2 pl-9 pr-3 text-sm outline-none" />
          </div>
          <div className="flex items-center gap-4">
            <button onClick={() => setOpen(!open)} className="relative grid size-9 place-items-center rounded-full border border-slate-200"><Bell size={16} />
              {unread > 0 && <span className="absolute -right-1 -top-1 grid size-4 place-items-center rounded-full bg-red-700 text-[10px] text-white">{unread}</span>}
            </button>
            <div className="flex items-center gap-2 rounded-full border border-slate-200 py-1 pl-1 pr-3 text-sm"><span className="grid size-7 place-items-center rounded-full bg-sky-200 text-xs font-bold text-brand">A</span>Admin<ChevronDown size={12} /></div>
          </div>
          {open && (
            <div className="absolute right-6 top-14 z-40 w-80 rounded-xl bg-white shadow-xl ring-1 ring-slate-200">
              <div className="flex items-center justify-between border-b border-slate-200 p-3 text-sm">
                <b>Notifications <span className="ml-1 rounded-full bg-brand px-2 py-0.5 text-[10px] text-white">{unread} New</span></b>
                <button className="text-xs font-semibold text-brand" onClick={() => setNotifs(notifs.map((n) => ({ ...n, unread: false })))}>Mark all as read</button>
              </div>
              {notifs.map((n) => (
                <button key={n.id} onClick={() => { setSel(n); setOpen(false); }} className="flex w-full items-start gap-3 border-b border-slate-100 p-3 text-left">
                  <div className="grid size-8 shrink-0 place-items-center rounded-lg bg-sky-100"><n.icon size={14} /></div>
                  <div className="flex-1 text-xs"><div className="font-semibold">{n.title}</div><div className="text-slate-600">{n.text}</div><div className="text-slate-400">{n.ago}</div></div>
                  {n.unread && <span className="mt-1 size-2 rounded-full bg-accent" />}
                </button>
              ))}
              <div className="p-3"><button onClick={() => { setOpen(false); nav("/notifications"); }} className="w-full rounded-lg bg-sky-100 py-2 text-xs font-semibold text-brand">View all notifications →</button></div>
            </div>
          )}
        </header>
        <main className="p-6"><Outlet context={{ notifs, setSel }} /></main>
      </div>
      {sel && (
        <Modal title="Notification Details" onClose={() => setSel(null)}
          footer={<><button className={btnGhost} onClick={() => { markRead(sel.id); setSel(null); }}>✓ Mark as Read</button><button className={btnPrimary} onClick={() => setSel(null)}>Close</button></>}>
          <span className="rounded bg-sky-100 px-2 py-0.5 text-[11px] text-sky-700">{sel.tag}</span>
          <h3 className="mt-1 font-bold">{sel.title}</h3>
          <p className="text-sm text-slate-600">{sel.text}</p><p className="mb-4 text-xs text-slate-400">{sel.ago}</p>
          <div className="rounded-xl bg-page/70 p-4 text-sm">
            {sel.info.map(([k, v]) => <div key={k} className="flex py-0.5"><span className="w-32 text-slate-500">{k}</span><span className="font-medium">{v}</span></div>)}
          </div>
        </Modal>
      )}
    </div>
  );
}