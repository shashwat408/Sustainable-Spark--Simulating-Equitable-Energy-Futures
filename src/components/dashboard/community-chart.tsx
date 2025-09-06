"use client";

import { useEffect, useState } from "react";
import {
  Bar,
  BarChart as RechartsBarChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

const generateChartData = () => [
  { name: "Mon", total: Math.floor(Math.random() * 20) + 10 },
  { name: "Tue", total: Math.floor(Math.random() * 20) + 10 },
  { name: "Wed", total: Math.floor(Math.random() * 20) + 10 },
  { name: "Thu", total: Math.floor(Math.random() * 20) + 10 },
  { name: "Fri", total: Math.floor(Math.random() * 20) + 10 },
  { name: "Sat", total: Math.floor(Math.random() * 20) + 10 },
  { name: "Sun", total: Math.floor(Math.random() * 20) + 10 },
];

export default function CommunityChart() {
  const [data, setData] = useState<Array<{ name: string; total: number }>>([]);

  useEffect(() => {
    setData(generateChartData());
  }, []);

  return (
    <ResponsiveContainer width="100%" height={150}>
      <RechartsBarChart data={data}>
        <XAxis
          dataKey="name"
          stroke="#888888"
          fontSize={12}
          tickLine={false}
          axisLine={false}
        />
        <YAxis
          stroke="#888888"
          fontSize={12}
          tickLine={false}
          axisLine={false}
          tickFormatter={(value) => `${value}`}
        />
        <Tooltip
          contentStyle={{
            backgroundColor: "hsl(var(--background))",
            border: "1px solid hsl(var(--border))",
            borderRadius: "var(--radius)",
          }}
          cursor={{ fill: "hsl(var(--muted))" }}
        />
        <Bar dataKey="total" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
      </RechartsBarChart>
    </ResponsiveContainer>
  );
}
