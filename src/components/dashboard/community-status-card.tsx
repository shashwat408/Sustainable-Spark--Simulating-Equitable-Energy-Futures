
'use client'

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Users } from "lucide-react";
import { Skeleton } from "../ui/skeleton";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const CommunityChart = dynamic(() => import("./community-chart"), {
  ssr: false,
  loading: () => <Skeleton className="h-[150px] w-full" />,
});

type CommunityStatusCardProps = {
  totalShared: number;
};

export default function CommunityStatusCard({ totalShared }: CommunityStatusCardProps) {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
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
        {isClient ? <CommunityChart /> : <Skeleton className="h-[150px] w-full" />}
        <div className="flex justify-around mt-4 text-center">
            <div>
                <p className="text-xs text-muted-foreground">Grid Status</p>
                <p className="font-bold text-primary">Stable</p>
            </div>
            <div>
                <p className="text-xs text-muted-foreground">Total Shared Today</p>
                <p className="font-bold">{totalShared.toFixed(1)} kWh</p>
            </div>
        </div>
      </CardContent>
    </Card>
  );
}
