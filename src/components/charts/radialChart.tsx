import {
  Legend,
  RadialBar,
  RadialBarChart,
  ResponsiveContainer,
} from "recharts";
interface RadialChartProps<T extends Record<string, string | number>> {
  title: string;
  data: T[];
  dataKey: Extract<keyof T, string>;
}

export default function RadialChart<T extends Record<string, string | number>>({
  title,
  data,
  dataKey,
}: RadialChartProps<T>) {
  return (
    <>
      <h2 className="mb-5 text-sm font-semibold">{title}</h2>
      <ResponsiveContainer width="100%" height={280}>
        <RadialBarChart
          cx="50%"
          cy="42%"
          innerRadius="10%"
          outerRadius="70%"
          barSize={10}
          data={data}
        >
          <RadialBar
            label={{ position: "insideStart", fill: "var(--chart-label)", fontSize: 11 }}
            background={{ fill: "var(--muted)" }}
            dataKey={dataKey}
          />
          <Legend
            iconSize={10}
            layout="horizontal"
            verticalAlign="bottom"
            wrapperStyle={{
              direction: "ltr",
              fontSize: "11px",
              lineHeight: "24px",
            }}
          />
        </RadialBarChart>
      </ResponsiveContainer>
    </>
  );
}
