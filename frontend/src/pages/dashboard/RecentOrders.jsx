import { Link } from "react-router-dom";
import Card from "../../components/ui/Card";
import Badge from "../../components/ui/Badge";
import EmptyState from "../../components/ui/EmptyState";
import { ShoppingBag } from "lucide-react";
import { formatCurrency, formatDate, shortId } from "../../lib/format";

export default function RecentOrders({ orders }) {
  const recent = orders.slice(0, 5);

  return (
    <Card>
      <div className="flex items-center justify-between px-5 pt-5">
        <h2 className="text-base font-bold text-navy-900">Recent orders</h2>
        <Link to="/dashboard/orders" className="text-sm font-bold text-navy-800 hover:underline">
          View all
        </Link>
      </div>

      {recent.length === 0 ? (
        <EmptyState icon={ShoppingBag} title="No orders yet" text="Orders will show up here as soon as they are placed." />
      ) : (
        <ul className="divide-y divide-mist-200 p-5 pt-2">
          {recent.map((o) => (
            <li key={o._id} className="flex items-center justify-between gap-3 py-3">
              <div className="min-w-0">
                <p className="font-bold text-navy-900">{shortId(o._id)}</p>
                <p className="text-xs text-muted">{formatDate(o.createdAt)}</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-bold text-navy-900">{formatCurrency(o.totalAmount)}</p>
                <Badge status={o.orderStatus} className="mt-1" />
              </div>
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}
