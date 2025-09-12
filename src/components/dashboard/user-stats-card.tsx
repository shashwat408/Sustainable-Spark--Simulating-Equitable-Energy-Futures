
'use client';

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Zap, ArrowDownCircle, ArrowUpCircle, BatteryCharging, ShieldQuestion, LineChart } from "lucide-react";
import { Button } from "../ui/button";
import { useState, useEffect } from "react";
import { RequestEnergyDialog } from "./request-energy-dialog";
import dynamic from "next/dynamic";
import { Skeleton } from "../ui/skeleton";

const UserEnergyChart = dynamic(() => import("./user-energy-chart"), {
    ssr: false,
    loading: () => <Skeleton className="h-[100px] w-full" />,
});

const initialGenerated = 3.1;
const consumed = 5.2;

type UserStatsCardProps = {
    onAddRequest: (amount: number, reason: string) => void;
};

export default function UserStatsCard({ onAddRequest }: UserStatsCardProps) {
    const [isRequestDialogOpen, setIsRequestDialogOpen] = useState(false);
    const [generated, setGenerated] = useState(initialGenerated);
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
      setIsClient(true);
    }, []);

    useEffect(() => {
        const interval = setInterval(() => {
            setGenerated(prevGenerated => prevGenerated + 0.1);
        }, 3000); // Increase every 3 seconds

        return () => clearInterval(interval);
    }, []);

    const balance = Math.round((generated - consumed) * 10) / 10;
    const balanceIsPositive = balance >= 0;

    return (
        <>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Your Energy Stats</CardTitle>
                    <BatteryCharging className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        <div className="flex items-center">
                            <Zap className="h-6 w-6 text-accent mr-3" />
                            <div>
                                <p className="text-xs text-muted-foreground">Generated</p>
                                <p className="text-2xl font-bold">{generated.toFixed(1)} kWh</p>
                            </div>
                        </div>
                        <div className="flex items-center">
                            <ArrowDownCircle className="h-6 w-6 text-destructive mr-3" />
                            <div>
                                <p className="text-xs text-muted-foreground">Consumed</p>
                                <p className="text-2xl font-bold">{consumed.toFixed(1)} kWh</p>
                            </div>
                        </div>
                        <div className="flex items-center">
                            <ArrowUpCircle className={`h-6 w-6 mr-3 ${balanceIsPositive ? 'text-primary' : 'text-destructive'}`} />
                            <div>
                                <p className="text-xs text-muted-foreground">Net Balance</p>
                                <p className={`text-2xl font-bold ${balanceIsPositive ? 'text-primary' : 'text-destructive'}`}>
                                    {balanceIsPositive ? '+' : ''}{balance.toFixed(1)} kWh
                                </p>
                            </div>
                        </div>
                    </div>
                     <div className="mt-4">
                        <div className="flex items-center text-sm text-muted-foreground mb-2">
                            <LineChart className="h-4 w-4 mr-2" />
                            <span>Generation History (Last 30 mins)</span>
                        </div>
                        {isClient ? <UserEnergyChart lastValue={generated} /> : <Skeleton className="h-[100px] w-full" />}
                    </div>
                    {!balanceIsPositive && (
                        <Button className="w-full mt-6" onClick={() => setIsRequestDialogOpen(true)}>
                            <ShieldQuestion className="mr-2 h-4 w-4" />
                            Request Energy
                        </Button>
                    )}
                </CardContent>
            </Card>
            {isClient && !balanceIsPositive && (
                <RequestEnergyDialog 
                    isOpen={isRequestDialogOpen}
                    onClose={() => setIsRequestDialogOpen(false)}
                    deficit={balance}
                    onAddRequest={onAddRequest}
                />
            )}
        </>
    );
}
