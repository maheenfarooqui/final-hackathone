import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ShoppingBag } from "lucide-react";
import toast from "react-hot-toast";
import PageHeader from "../../components/common/PageHeader";
import { QueryError } from "../../components/common/QueryState";
import Card from "../../components/ui/Card";
import Badge from "../../components/ui/Badge";
import Button from "../../components/ui/Button";
import Select from "../../components/ui/Select";
import EmptyState from "../../components/ui/EmptyState";
import Skeleton from "../../components/ui/Skeleton";
import { useAuth } from "../../hooks/useAuth";
import { orderService } from "../../services/order.service";
import { getErrorMessage } from "../../lib/api";
import { queryKeys } from "../../lib/queryKeys";
import { formatCurrency, formatDate, shortId } from "../../lib/format";

const STATUSES = ["PLACED", "CONFIRMED", "PROCESSING", "SHIPPED", "DELIVERED", "CANCELLED"];

export default function OrdersPage() {
  const { isAdmin } = useAuth();
  const queryClient = useQueryClient();
  const key = isAdmin ? queryKeys.allOrders : queryKeys.myOrders;

  const { data, isPending, isError, error, refetch } = useQuery({
    queryKey: key,
    queryFn: isAdmin ? orderService.all : orderService.mine,
  });

  const statusMutation = useMutation({
    mutationFn: ({ id, status }) => orderService.updateStatus(id, status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["orders"] });
      queryClient.invalidateQueries({ queryKey: ["products"] }); // cancel par stock wapas aata hai
      toast.success("Order status updated");
    },
    onError: (err) => toast.error(getErrorMessage(err, "Could not update the status")),
  });

  return (
    <div>
      <PageHeader
        title="Orders"
        description={isAdmin ? "Every order placed in the store. Update the status as it moves along." : "Everything you have ordered so far."}
      />

      {isError ? (
        <QueryError error={error} onRetry={refetch} />
      ) : isPending ? (
        <Skeleton className="h-72" />
      ) : data.length === 0 ? (
        <Card>
          <EmptyState
            icon={ShoppingBag}
            title="No orders yet"
            text={isAdmin ? "Orders will appear here once customers check out." : "Add something to your cart and place your first order."}
            action={!isAdmin && <Button to="/dashboard/products">Browse products</Button>}
          />
        </Card>
      ) : (
        <Card className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <caption className="sr-only">{isAdmin ? "All orders" : "Your orders"}</caption>
            <thead className="border-b border-mist-200 text-xs font-bold text-muted">
              <tr>
                <th scope="col" className="px-5 py-3.5">Order</th>
                <th scope="col" className="px-5 py-3.5">Date</th>
                {isAdmin && <th scope="col" className="px-5 py-3.5">Customer</th>}
                <th scope="col" className="px-5 py-3.5">Items</th>
                <th scope="col" className="px-5 py-3.5">Total</th>
                <th scope="col" className="px-5 py-3.5">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-mist-200">
              {data.map((o) => (
                <tr key={o._id} className="align-top">
                  <td className="px-5 py-4 font-bold text-navy-900">{shortId(o._id)}</td>
                  <td className="px-5 py-4 text-muted">{formatDate(o.createdAt)}</td>
                  {isAdmin && (
                    <td className="px-5 py-4">
                      <p className="font-semibold text-ink">{o.shippingAddress?.fullName}</p>
                      <p className="text-xs text-muted">{o.user?.email}</p>
                      <p className="text-xs text-muted">{o.shippingAddress?.city}</p>
                    </td>
                  )}
                  <td className="px-5 py-4">
                    <ul className="space-y-0.5">
                      {o.items.map((i) => (
                        <li key={i.product} className="text-muted">
                          {i.quantity} &times; {i.name}
                        </li>
                      ))}
                    </ul>
                  </td>
                  <td className="px-5 py-4 font-bold text-navy-900">{formatCurrency(o.totalAmount)}</td>
                  <td className="px-5 py-4">
                    {isAdmin ? (
                      <Select
                        aria-label={`Status of order ${shortId(o._id)}`}
                        value={o.orderStatus}
                        disabled={o.orderStatus === "CANCELLED" || statusMutation.isPending}
                        onChange={(e) => statusMutation.mutate({ id: o._id, status: e.target.value })}
                        className="w-40"
                      >
                        {STATUSES.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </Select>
                    ) : (
                      <Badge status={o.orderStatus} />
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      )}
    </div>
  );
}
