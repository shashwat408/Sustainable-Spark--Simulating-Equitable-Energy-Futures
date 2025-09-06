'use client';

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Zap, ArrowDownCircle, ArrowUpCircle, BatteryCharging, ShieldQuestion } from "lucide-react";
import { Button } from "../ui/button";
import { useState } from "react";
import { RequestEnergyDialog } from "./request-energy-dialog";

// Example user stats to demonstrate a deficit
const generated = 3.1;
const consumed = 5.2;
const balance = Math.round((generated - consumed) * 10) / 10;

type UserStatsCardProps = {
    onAddRequest: (amount: number, reason: string) => void;
};

export default function UserStatsCard({ onAddRequest }: UserStatsCardProps) {
    const [isRequestDialogOpen, setIsRequestDialogOpen] = useState(false);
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
                    {!balanceIsPositive && (
                        <Button className="w-full mt-6" onClick={() => setIsRequestDialogOpen(true)}>
                            <ShieldQuestion className="mr-2 h-4 w-4" />
                            Request Energy
                        </Button>
                    )}
                </CardContent>
            </Card>
            {!balanceIsPositive && (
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
