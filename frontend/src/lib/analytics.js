// Orders se dashboard ke numbers nikalne wale helpers (pure functions)

export const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const counted = (o) => o.orderStatus !== "CANCELLED";

export function monthlyOrders(orders, year) {
  const rows = MONTHS.map((month) => ({ month, count: 0 }));
  orders.forEach((o) => {
    const d = new Date(o.createdAt);
    if (d.getFullYear() === year) rows[d.getMonth()].count += 1;
  });
  return rows;
}

export function monthlyRevenue(orders, year) {
  const rows = MONTHS.map((month) => ({ month, revenue: 0 }));
  orders.filter(counted).forEach((o) => {
    const d = new Date(o.createdAt);
    if (d.getFullYear() === year) rows[d.getMonth()].revenue += o.totalAmount || 0;
  });
  return rows;
}

export function ordersComparison(orders, year) {
  const current = monthlyOrders(orders, year);
  const previous = monthlyOrders(orders, year - 1);
  return MONTHS.map((month, i) => ({
    month,
    [year]: current[i].count,
    [year - 1]: previous[i].count,
  }));
}

export function totalRevenue(orders) {
  return orders.filter(counted).reduce((sum, o) => sum + (o.totalAmount || 0), 0);
}

export function statusCounts(orders) {
  return orders.reduce((acc, o) => {
    acc[o.orderStatus] = (acc[o.orderStatus] || 0) + 1;
    return acc;
  }, {});
}

export function deliveredPercent(orders) {
  if (!orders.length) return 0;
  return Math.round((orders.filter((o) => o.orderStatus === "DELIVERED").length / orders.length) * 100);
}
