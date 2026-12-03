import { Link } from "react-router-dom";
import { site } from "../../config/site";
import { cn } from "../../lib/cn";

export function LogoMark({ className }) {
  return (
    <svg viewBox="0 0 32 32" className={cn("size-8", className)} aria-hidden="true">
      <rect width="32" height="32" rx="8" fill="#1b3d66" />
      <path
        d="M9 21V11h6.2a3 3 0 0 1 1.6 5.5A3.2 3.2 0 0 1 15.6 21H9Zm3-7.8v2h2.7a1 1 0 0 0 0-2H12Zm0 4.2v2.2h3.1a1.1 1.1 0 0 0 0-2.2H12Z"
        fill="#f7a21b"
      />
      <rect x="19" y="14" width="4" height="7" rx="1" fill="#fff" />
    </svg>
  );
}

export default function Logo({ light = false, to = "/", className }) {
  return (
    <Link to={to} className={cn("inline-flex items-center gap-2.5", className)} aria-label={`${site.name} home`}>
      <LogoMark />
      <span className={cn("text-xl font-extrabold tracking-tight", light ? "text-white" : "text-navy-900")}>{site.name}</span>
    </Link>
  );
}
