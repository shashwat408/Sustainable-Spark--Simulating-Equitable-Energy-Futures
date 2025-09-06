"use client";

import { useEffect, useState } from "react";
import {
  LineChart,
  Line,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

const generateInitialData = (lastValue: number) => {
    const data = [];
    let currentValue = lastValue;
    for (let i = 6; i >= 0; i--) {
        data.push({
            name: i === 0 ? "Now" : `${i * 5}m ago`,
            generated: Math.max(0.5, currentValue),
        });
        currentValue -= (Math.random() * 0.3) + 0.1;
    }
    return data.reverse();
}

export default function UserEnergyChart({ lastValue }: { lastValue: number }) {
  const [data, setData] = useState(generateInitialData(lastValue));

  useEffect(() => {
    const interval = setInterval(() => {
      setData(currentData => {
        const newPointValue = Math.max(0.5, currentData[currentData.length - 1].generated + (Math.random() - 0.5) * 0.2);
        const newPoint = {
          name: "Now",
          generated: newPointValue,
        };
        const shiftedData = [...currentData.slice(1), newPoint];

        return shiftedData.map((d, i) => ({
            ...d,
            name: i === shiftedData.length - 1 ? "Now" : `${(shiftedData.length - 1 - i) * 5}m`
        }));
      });
    }, 5000); // Update every 5 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <ResponsiveContainer width="100%" height={100}>
      <LineChart 
        data={data}
        margin={{ top: 5, right: 20, left: -20, bottom: 5 }}
      >
        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
        <XAxis
          dataKey="name"
          stroke="hsl(var(--muted-foreground))"
          fontSize={10}
          tickLine={false}
          axisLine={false}
          interval={1}
        />
        <YAxis
          stroke="hsl(var(--muted-foreground))"
          fontSize={10}
          tickLine={false}
          axisLine={false}
          domain={['dataMin - 0.5', 'dataMax + 0.5']}
          tickFormatter={(value) => `${value.toFixed(1)}`}
        />
        <Tooltip
          contentStyle={{
            backgroundColor: "hsl(var(--background))",
            border: "1px solid hsl(var(--border))",
            borderRadius: "var(--radius)",
            fontSize: "12px",
          }}
          labelStyle={{ fontWeight: 'bold' }}
          formatter={(value: number) => [`${value.toFixed(2)} kWh`, "Generated"]}
          cursor={{ stroke: "hsl(var(--primary))", strokeWidth: 1, strokeDasharray: "3 3" }}
        />
        <Line
          type="monotone"
          dataKey="generated"
          stroke="hsl(var(--primary))"
          strokeWidth={2}
          dot={false}
          activeDot={{ r: 6, style: { fill: "hsl(var(--primary))", stroke: "hsl(var(--card))" } }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
