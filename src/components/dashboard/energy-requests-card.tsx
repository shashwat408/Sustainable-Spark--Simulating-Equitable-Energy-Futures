'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { HelpingHand } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import type { EnergyRequest } from "@/app/page";

type EnergyRequestsCardProps = {
  requests: EnergyRequest[];
  onFulfillRequest: (requestId: string) => void;
};

export default function EnergyRequestsCard({ requests, onFulfillRequest }: EnergyRequestsCardProps) {
    const { toast } = useToast();

    const handleFulfill = (request: EnergyRequest) => {
        onFulfillRequest(request.id);
        toast({
            title: "Request Fulfilled!",
            description: `You've sent ${request.amount} kWh to ${request.name}. Thank you for sharing!`,
        });
    }

  return (
    <Card className="md:col-span-2 lg:col-span-3 xl:col-span-2">
      <CardHeader>
        <CardTitle>Active Energy Requests</CardTitle>
        <CardDescription>Help your neighbors by fulfilling their energy needs.</CardDescription>
      </CardHeader>
      <CardContent>
        <ul className="space-y-4">
          {requests.map((request) => (
            <li key={request.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
              <div className="flex items-center gap-3">
                <Avatar>
                    <AvatarImage src={`https://avatar.vercel.sh/${request.email}.png`} />
                    <AvatarFallback>{request.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-semibold">{request.name} <span className="text-muted-foreground font-normal">requests</span> {request.amount} kWh</p>
                  <p className="text-xs text-muted-foreground">{request.reason}</p>
                </div>
              </div>
              <Button size="sm" variant="outline" onClick={() => handleFulfill(request)}>
                <HelpingHand className="mr-2 h-4 w-4"/> Fulfill
              </Button>
            </li>
          ))}
           {requests.length === 0 && (
            <div className="text-center py-8 text-muted-foreground">
              <p>No active requests right now.</p>
              <p>Your community is balanced!</p>
            </div>
          )}
        </ul>
      </CardContent>
    </Card>
  );
}
