const green = "bg-emerald-100 text-emerald-700", blue = "bg-sky-100 text-sky-700";
const styles = {
  Active: green, Completed: green, Delivered: green, Pickup: green,
  Inactive: "bg-red-100 text-red-600", Delivery: "bg-rose-100 text-rose-600",
  Pending: "bg-amber-100 text-amber-700", "In Progress": "bg-amber-100 text-amber-700",
  Processing: blue, Scheduled: blue, "On Delivery": "bg-indigo-100 text-indigo-700",
};
export default function StatusBadge({ status }) {
  return <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${styles[status] || "bg-slate-100"}`}>{status}</span>;
}