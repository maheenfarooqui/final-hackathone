import { cn } from "../../lib/cn";

const tones = {
  navy: "bg-navy-100 text-navy-900",
  orange: "bg-brand-100 text-brand-700",
  green: "bg-emerald-100 text-emerald-800",
  red: "bg-red-100 text-red-700",
  grey: "bg-mist-200 text-muted",
};

// Order / contact status ke colors
const statusTone = {
  PLACED: "navy",
  CONFIRMED: "navy",
  PROCESSING: "orange",
  SHIPPED: "orange",
  DELIVERED: "green",
  CANCELLED: "red",
  NEW: "orange",
  CONTACTED: "navy",
  RESOLVED: "green",
  PENDING: "grey",
  PAID: "green",
  FAILED: "red",
};

export default function Badge({ tone = "grey", status, children, className }) {
  const t = status ? statusTone[status] || "grey" : tone;
  return (
    <span className={cn("inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-bold", tones[t], className)}>
      {children ?? status}
    </span>
  );
}
