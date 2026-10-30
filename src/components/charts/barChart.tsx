import {
  Bar,
  BarChart as RechartsBarChart,
  Legend,
  ResponsiveContainer,
  XAxis,
  YAxis,
} from "recharts";
interface BarChartProps<T extends Record<string, string | number>> {
  title: string;
  data: T[];
  dataKey: Extract<keyof T, string>;
  XAxisDataKey: Extract<keyof T, string>;
  fill: string;
}

const compactNumberFormatter = new Intl.NumberFormat("fa-IR", { notation: "compact" });

export default function BarChart<T extends Record<string, string | number>>({
  title,
  data,
  dataKey,
  XAxisDataKey,
  fill,
}: BarChartProps<T>) {
  return (
    <>
      <h2 className="mb-5 text-sm font-semibold">{title}</h2>
      <ResponsiveContainer width="100%" height={280}>
        <RechartsBarChart
          width={150}
          height={40}
          data={data}
          margin={{
            top: 20,
            right: 30,
            left: 20,
            bottom: 5,
          }}
        >
          <Bar
            dataKey={dataKey}
            fill={fill}
            radius={[4, 4, 0, 0]}
            name="فروش"
          />
          <XAxis
            dataKey={XAxisDataKey}
            axisLine={false}
            tickLine={false}
            minTickGap={24}
          />
          <YAxis
            axisLine={false}
            tickLine={false}
            width={45}
            tickFormatter={(value: number) => compactNumberFormatter.format(value)}
          />
          <Legend />
        </RechartsBarChart>
      </ResponsiveContainer>
    </>
  );
}
