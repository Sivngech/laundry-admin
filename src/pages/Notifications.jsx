import { useOutletContext } from "react-router-dom";
export default function Notifications() {
  const { notifs, setSel } = useOutletContext();
  return (
    <div>
      <h1 className="text-2xl font-bold">Notifications</h1><p className="mb-4 text-sm text-slate-500">All system notifications</p>
      <div className="rounded-2xl bg-white shadow-sm">
        {notifs.map((n) => (
          <button key={n.id} onClick={() => setSel(n)} className="flex w-full items-center gap-3 border-b border-slate-100 p-4 text-left last:border-0">
            <div className="grid size-10 place-items-center rounded-xl bg-sky-100"><n.icon size={16} /></div>
            <div className="flex-1 text-sm"><div className="font-semibold">{n.title}</div><div className="text-slate-600">{n.text}</div></div>
            <span className="text-xs text-slate-400">{n.ago}</span>{n.unread && <span className="size-2 rounded-full bg-accent" />}
          </button>))}
      </div>
    </div>
  );
}