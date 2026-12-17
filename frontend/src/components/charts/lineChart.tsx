import { Card } from "@/components/ui/card";
import {
  CartesianGrid,
  Line,
  LineChart as RechartsLineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
} from "recharts";
interface LineChartProps<T extends Record<string, string | number>> {
  title: string;
  data: T[];
  dataKey1: Extract<keyof T, string>;
}
export default function LineChart<T extends Record<string, string | number>>({ title, data, dataKey1 }: LineChartProps<T>) {
  return (
    <Card className="my-0">
      <div className="mb-6 flex items-center justify-between gap-3">
        <h2 className="text-sm font-semibold">{title}</h2>
        <span className="inline-flex items-center gap-2 text-xs text-muted-foreground">
          <span className="size-2 rounded-full bg-primary" />
          فروش
        </span>
      </div>
      <ResponsiveContainer width="100%" height={280}>
        <RechartsLineChart
          data={data}
          margin={{ top: 10, right: 15, left: 15, bottom: 10 }}
        >
          <CartesianGrid
            vertical={false}
            stroke="var(--border)"
            strokeDasharray="4 4"
          />
          <XAxis
            dataKey="month"
            axisLine={false}
            tickLine={false}
            dy={12}
            minTickGap={24}
          />
          <Line
            type="monotone"
            dataKey={dataKey1}
            stroke="var(--primary)"
            strokeWidth={3}
            dot={false}
            activeDot={{ r: 5, strokeWidth: 3, stroke: "var(--card)" }}
            name="فروش"
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "var(--popover)",
              border: "1px solid var(--border)",
              borderRadius: 12,
              direction: "rtl",
              fontSize: 12,
            }}
            labelStyle={{ color: "var(--foreground)" }}
          />
        </RechartsLineChart>
      </ResponsiveContainer>
    </Card>
  );
}
