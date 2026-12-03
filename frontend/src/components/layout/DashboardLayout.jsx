import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { LayoutDashboard, LogOut, Mail, Menu, Package, ShoppingBag, ShoppingCart, User, X } from "lucide-react";
import toast from "react-hot-toast";
import Logo from "./Logo";
import Badge from "../ui/Badge";
import { useAuth } from "../../hooks/useAuth";
import { cn } from "../../lib/cn";

const navItems = [
  { to: "/dashboard", label: "Overview", icon: LayoutDashboard, end: true },
  { to: "/dashboard/products", label: "Products", icon: Package },
  { to: "/dashboard/cart", label: "Cart", icon: ShoppingCart, roles: ["user"] },
  { to: "/dashboard/orders", label: "Orders", icon: ShoppingBag },
  { to: "/dashboard/messages", label: "Messages", icon: Mail, roles: ["admin"] },
];

function SidebarContent({ onNavigate }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const items = navItems.filter((i) => !i.roles || i.roles.includes(user.role));

  const handleLogout = async () => {
    await logout();
    toast.success("You have been logged out");
    navigate("/login", { replace: true });
  };

  return (
    <div className="flex h-full flex-col px-5 py-7 text-white">
      <div className="flex flex-col items-center text-center">
        <div className="grid size-24 place-items-center overflow-hidden rounded-full bg-navy-950 ring-4 ring-navy-700/60">
          {user.avatar ? (
            <img src={user.avatar} alt="" referrerPolicy="no-referrer" className="size-full object-cover" />
          ) : (
            <span className="grid size-16 place-items-center rounded-full bg-white text-navy-800">
              <User className="size-9" aria-hidden="true" />
            </span>
          )}
        </div>
        <p className="mt-4 max-w-full truncate text-xl font-extrabold uppercase tracking-wide">{user.username}</p>
        <p className="mt-1 max-w-full truncate text-xs text-navy-100/80">{user.email}</p>
        <Badge tone="orange" className="mt-3 capitalize">
          {user.role}
        </Badge>
      </div>

      <nav aria-label="Dashboard" className="mt-8 flex-1">
        <ul className="divide-y divide-white/10 border-y border-white/10">
          {items.map(({ to, label, icon: Icon, end }) => (
            <li key={to}>
              <NavLink
                to={to}
                end={end}
                onClick={onNavigate}
                className={({ isActive }) =>
                  cn(
                    "flex items-center gap-4 px-3 py-3.5 text-[15px] font-semibold transition-colors",
                    isActive ? "bg-white/10 text-brand-500" : "text-navy-100 hover:bg-white/5 hover:text-white"
                  )
                }
              >
                <Icon className="size-[18px]" aria-hidden="true" />
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <button
        type="button"
        onClick={handleLogout}
        className="mt-6 flex items-center gap-4 rounded-md px-3 py-3 text-[15px] font-semibold text-navy-100 hover:bg-white/5 hover:text-white"
      >
        <LogOut className="size-[18px]" aria-hidden="true" />
        Log out
      </button>
    </div>
  );
}

export default function DashboardLayout() {
  const { user } = useAuth();
  const location = useLocation();
  const [drawerOpen, setDrawerOpen] = useState(false);

  // Page badalne par mobile drawer band
  useEffect(() => setDrawerOpen(false), [location.pathname]);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (e) => e.key === "Escape" && setDrawerOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [drawerOpen]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-mist-300/70 to-mist-100 lg:p-6">
      <div className="mx-auto flex min-h-screen max-w-[1440px] overflow-hidden bg-mist-50 shadow-lift lg:min-h-[calc(100vh-3rem)] lg:rounded-xl">
        {/* Desktop sidebar */}
        <aside className="hidden w-72 shrink-0 bg-navy-800 lg:block">
          <div className="sticky top-0 h-screen max-h-[calc(100vh-3rem)] overflow-y-auto">
            <SidebarContent />
          </div>
        </aside>

        {/* Mobile drawer */}
        {drawerOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <div className="absolute inset-0 bg-navy-950/60" onClick={() => setDrawerOpen(false)} />
            <aside className="absolute inset-y-0 left-0 w-72 max-w-[85%] overflow-y-auto bg-navy-800" aria-label="Menu">
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close menu"
                className="absolute right-3 top-3 grid size-9 place-items-center rounded-md text-white hover:bg-white/10"
              >
                <X className="size-5" aria-hidden="true" />
              </button>
              <SidebarContent onNavigate={() => setDrawerOpen(false)} />
            </aside>
          </div>
        )}

        <div className="flex min-w-0 flex-1 flex-col">
          <header className="flex items-center justify-between gap-4 border-b border-mist-200 bg-white/60 px-5 py-4 sm:px-8">
            <div className="flex items-center gap-3">
              <Logo className="lg:hidden [&>span]:hidden" />
              <h1 className="text-xl font-bold text-navy-900">
                Dashboard <span className="capitalize">{user.role}</span>
              </h1>
            </div>
            <div className="flex items-center gap-3">
              <Link to="/" className="hidden text-sm font-semibold text-muted hover:text-navy-900 sm:block">
                View website
              </Link>
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                aria-label="Open menu"
                className="grid size-10 place-items-center rounded-md text-navy-900 hover:bg-mist-200 lg:hidden"
              >
                <Menu className="size-6" aria-hidden="true" />
              </button>
            </div>
          </header>

          <main className="flex-1 p-5 sm:p-8">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
}
