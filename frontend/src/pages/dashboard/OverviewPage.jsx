import { useQuery } from "@tanstack/react-query";
import { CheckCircle2, Clock, Mail, Package, ShoppingBag, Wallet } from "lucide-react";
import StatCard from "../../components/ui/StatCard";
import Skeleton from "../../components/ui/Skeleton";
import OrdersBarChart from "../../components/charts/OrdersBarChart";
import RevenueAreaChart from "../../components/charts/RevenueAreaChart";
import StatusDonut from "../../components/charts/StatusDonut";
import { QueryError } from "../../components/common/QueryState";
import RecentOrders from "./RecentOrders";
import { useAuth } from "../../hooks/useAuth";
import { orderService } from "../../services/order.service";
import { productService } from "../../services/product.service";
import { contactService } from "../../services/contact.service";
import { queryKeys } from "../../lib/queryKeys";
import { formatCurrency } from "../../lib/format";
import { deliveredPercent, monthlyRevenue, ordersComparison, statusCounts, totalRevenue } from "../../lib/analytics";

function LoadingGrid() {
  return (
    <div className="space-y-5" aria-busy="true" aria-label="Loading dashboard">
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {[0, 1, 2, 3].map((i) => (
          <Skeleton key={i} className="h-32" />
        ))}
      </div>
      <div className="grid gap-5 xl:grid-cols-[2fr_1fr]">
        <Skeleton className="h-80" />
        <Skeleton className="h-80" />
      </div>
    </div>
  );
}

function Charts({ orders, revenueTitle }) {
  const year = new Date().getFullYear();
  return (
    <>
      <div className="grid gap-5 xl:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <OrdersBarChart data={ordersComparison(orders, year)} year={year} />
        <StatusDonut percent={deliveredPercent(orders)} counts={statusCounts(orders)} />
      </div>
      <div className="grid gap-5 xl:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <RevenueAreaChart data={monthlyRevenue(orders, year)} title={revenueTitle} />
        <RecentOrders orders={orders} />
      </div>
    </>
  );
}

function AdminOverview() {
  const orders = useQuery({ queryKey: queryKeys.allOrders, queryFn: orderService.all });
  const products = useQuery({ queryKey: queryKeys.productCount, queryFn: () => productService.list({ limit: 1 }) });
  const contacts = useQuery({ queryKey: queryKeys.contacts, queryFn: contactService.all });

  if (orders.isError) return <QueryError error={orders.error} onRetry={orders.refetch} />;
  if (orders.isPending) return <LoadingGrid />;

  const list = orders.data;
  const newMessages = (contacts.data || []).filter((c) => c.status === "NEW").length;

  return (
    <div className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard highlight label="Revenue" value={formatCurrency(totalRevenue(list))} icon={Wallet} />
        <StatCard label="Orders" value={list.length} icon={ShoppingBag} />
        <StatCard label="Products" value={products.data?.total ?? "-"} icon={Package} />
        <StatCard label="New messages" value={contacts.data ? newMessages : "-"} icon={Mail} />
      </div>
      <Charts orders={list} revenueTitle="Revenue this year" />
    </div>
  );
}

function UserOverview() {
  const orders = useQuery({ queryKey: queryKeys.myOrders, queryFn: orderService.mine });

  if (orders.isError) return <QueryError error={orders.error} onRetry={orders.refetch} />;
  if (orders.isPending) return <LoadingGrid />;

  const list = orders.data;
  const delivered = list.filter((o) => o.orderStatus === "DELIVERED").length;
  const inProgress = list.filter((o) => !["DELIVERED", "CANCELLED"].includes(o.orderStatus)).length;

  return (
    <div className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard highlight label="Total spent" value={formatCurrency(totalRevenue(list))} icon={Wallet} />
        <StatCard label="Orders" value={list.length} icon={ShoppingBag} />
        <StatCard label="Delivered" value={delivered} icon={CheckCircle2} />
        <StatCard label="In progress" value={inProgress} icon={Clock} />
      </div>
      <Charts orders={list} revenueTitle="Spending this year" />
    </div>
  );
}

export default function OverviewPage() {
  const { isAdmin } = useAuth();
  return isAdmin ? <AdminOverview /> : <UserOverview />;
}
