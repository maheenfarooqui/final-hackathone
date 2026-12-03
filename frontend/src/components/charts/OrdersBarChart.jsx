import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import ChartCard, { ChartFill } from "./ChartCard";

// Screenshot ke "Result" bar chart jaisa: is saal (navy) vs pichle saal (orange)
export default function OrdersBarChart({ data, year }) {
  return (
    <ChartCard title="Orders per month">
      <ChartFill minHeight={260} role="img" aria-label={`Bar chart comparing orders per month in ${year} and ${year - 1}`}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 8, right: 4, left: -20, bottom: 0 }} barGap={3}>
            <CartesianGrid vertical={false} stroke="#e1e6ef" />
            <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: "#5f6f86" }} />
            <YAxis allowDecimals={false} tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: "#5f6f86" }} />
            <Tooltip cursor={{ fill: "#f6f8fb" }} contentStyle={{ borderRadius: 8, border: "none", boxShadow: "0 8px 24px rgba(18,41,74,.18)" }} />
            <Legend iconType="square" wrapperStyle={{ fontSize: 12 }} />
            <Bar dataKey={String(year - 1)} fill="#f7a21b" radius={[2, 2, 0, 0]} maxBarSize={14} />
            <Bar dataKey={String(year)} fill="#1b3d66" radius={[2, 2, 0, 0]} maxBarSize={14} />
          </BarChart>
        </ResponsiveContainer>
      </ChartFill>
    </ChartCard>
  );
}
