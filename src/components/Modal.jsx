import { X } from "lucide-react";
export const inp = "w-full rounded-lg border border-slate-200 bg-page/60 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-accent";
export const btnPrimary = "rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white";
export const btnGhost = "rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium";
export function Field({ label, children }) {
  return <label className="block text-xs font-semibold text-slate-600">{label}<div className="mt-1 font-normal">{children}</div></label>;
}
export default function Modal({ title, subtitle, onClose, children, footer }) {
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4" onClick={onClose}>
      <div className="w-full max-w-xl rounded-2xl bg-white shadow-xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-start justify-between border-b border-slate-200 p-5">
          <div><h2 className="font-semibold">{title}</h2>{subtitle && <p className="text-xs text-slate-500">{subtitle}</p>}</div>
          <button onClick={onClose}><X size={18} /></button>
        </div>
        <div className="max-h-[70vh] overflow-y-auto p-5">{children}</div>
        {footer && <div className="flex justify-end gap-2 border-t border-slate-200 p-4">{footer}</div>}
      </div>
    </div>
  );
}