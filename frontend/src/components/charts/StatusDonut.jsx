import { Cell, Pie, PieChart, ResponsiveContainer } from "recharts";
import ChartCard from "./ChartCard";
import Badge from "../ui/Badge";

const ORDER = ["PLACED", "CONFIRMED", "PROCESSING", "SHIPPED", "DELIVERED", "CANCELLED"];

// Screenshot ke 45% donut jaisa: kitne orders deliver ho chuke
export default function StatusDonut({ percent, counts }) {
  const data = [
    { name: "Delivered", value: percent },
    { name: "Other", value: 100 - percent },
  ];

  return (
    <ChartCard title="Delivered orders">
      <div className="relative mx-auto h-44 w-44" role="img" aria-label={`${percent} percent of orders are delivered`}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={data} dataKey="value" innerRadius="68%" outerRadius="100%" startAngle={90} endAngle={-270} stroke="none">
              <Cell fill="#f7a21b" />
              <Cell fill="#1b3d66" />
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <div className="pointer-events-none absolute inset-0 grid place-items-center text-3xl font-extrabold text-navy-900">
          {percent}%
        </div>
      </div>

      <ul className="mt-4 divide-y divide-mist-200 text-sm">
        {ORDER.map((s) => (
          <li key={s} className="flex items-center justify-between py-1.5">
            <Badge status={s} />
            <span className="font-bold text-navy-900">{counts[s] || 0}</span>
          </li>
        ))}
      </ul>
    </ChartCard>
  );
}
