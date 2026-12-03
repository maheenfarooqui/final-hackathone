import { Mail, Package, ShoppingCart, Truck, Users } from "lucide-react";
import { cn } from "../../lib/cn";

const features = [
  {
    icon: Users,
    title: "Two roles, one app",
    text: "Customers shop and track their orders. Admins manage products, orders and messages. Everyone signs in with email or Google.",
    className: "bg-gradient-to-br from-navy-800 to-navy-950 text-white sm:col-span-2",
    tone: "dark",
  },
  {
    icon: Package,
    title: "Product catalogue",
    text: "Upload photos, set prices and keep stock up to date.",
  },
  {
    icon: ShoppingCart,
    title: "Cart and checkout",
    text: "Customers pay on delivery in a few taps. Stock updates by itself.",
  },
  {
    icon: Truck,
    title: "Order tracking",
    text: "Move each order from placed to delivered and see sales on the dashboard.",
  },
  {
    icon: Mail,
    title: "Message inbox",
    text: "Questions from the contact form reach the admin with a clear status.",
    className: "bg-brand-100",
  },
];

export default function Features() {
  return (
    <section id="features" className="bg-white py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="max-w-xl text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
          Everything you need to sell online, nothing you do not
        </h2>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon: Icon, title, text, className, tone }) => {
            const dark = tone === "dark";
            return (
              <article key={title} className={cn("rounded-lg p-6", className || "bg-mist-50 ring-1 ring-mist-200")}>
                <span
                  className={cn(
                    "grid size-11 place-items-center rounded-full",
                    dark ? "bg-brand-500 text-navy-950" : "bg-navy-800 text-white"
                  )}
                >
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <h3 className={cn("mt-5 text-xl font-bold", dark ? "text-white" : "text-navy-900")}>{title}</h3>
                <p className={cn("mt-2 max-w-md leading-relaxed", dark ? "text-navy-100" : "text-muted")}>{text}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
