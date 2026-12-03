import { Loader2 } from "lucide-react";
import { cn } from "../../lib/cn";

export default function Spinner({ className, label = "Loading" }) {
  return <Loader2 role="status" aria-label={label} className={cn("size-6 animate-spin text-navy-800", className)} />;
}

export function PageLoader() {
  return (
    <div className="grid min-h-[50vh] place-items-center">
      <Spinner className="size-8" />
    </div>
  );
}
