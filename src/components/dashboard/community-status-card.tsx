'use client'

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Users } from "lucide-react";
import { Bar, BarChart as RechartsBarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts";
import { useEffect, useState } from "react";

const generateChartData = () => [
  { name: "Mon", total: Math.floor(Math.random() * 20) + 10 },
  { name: "Tue", total: Math.floor(Math.random() * 20) + 10 },
  { name: "Wed", total: Math.floor(Math.random() * 20) + 10 },
  { name: "Thu", total: Math.floor(Math.random() * 20) + 10 },
  { name: "Fri", total: Math.floor(Math.random() * 20) + 10 },
  { name: "Sat", total: Math.floor(Math.random() * 20) + 10 },
  { name: "Sun", total: Math.floor(Math.random() * 20) + 10 },
];

export default function CommunityStatusCard() {
  const [data, setData] = useState<Array<{name: string, total: number}>>([]);

  useEffect(() => {
    setData(generateChartData());
  }, []);

  return (
    <Card className="lg:col-span-2">
      <CardHeader>
        <div className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Community Grid</CardTitle>
          <Users className="h-4 w-4 text-muted-foreground" />
        </div>
        <CardDescription>Energy sharing activity this week (in kWh)</CardDescription>
      </CardHeader>
      <CardContent className="pl-2">
        <ResponsiveContainer width="100%" height={150}>
            <RechartsBarChart data={data}>
                <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${value}`} />
                <Tooltip
                    contentStyle={{
                        backgroundColor: 'hsl(var(--background))',
                        border: '1px solid hsl(var(--border))',
                        borderRadius: 'var(--radius)',
                    }}
                    cursor={{ fill: 'hsl(var(--muted))' }}
                />
                <Bar dataKey="total" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
            </RechartsBarChart>
        </ResponsiveContainer>
        <div className="flex justify-around mt-4 text-center">
            <div>
                <p className="text-xs text-muted-foreground">Grid Status</p>
                <p className="font-bold text-primary">Stable</p>
            </div>
            <div>
                <p className="text-xs text-muted-foreground">Total Shared Today</p>
                <p className="font-bold">120 kWh</p>
            </div>
        </div>
      </CardContent>
    </Card>
  );
}
