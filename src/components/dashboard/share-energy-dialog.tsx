"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { ArrowRight } from "lucide-react";

type Neighbor = {
  id: string;
  name: string;
  email: string;
  balance: number;
  status: string;
};

type ShareEnergyDialogProps = {
  neighbor: Neighbor;
  isOpen: boolean;
  onClose: () => void;
};

const KWH_TO_RUPEE_RATE = 8; // Assuming 1 kWh = ₹8

export function ShareEnergyDialog({ neighbor, isOpen, onClose }: ShareEnergyDialogProps) {
  const [amount, setAmount] = useState(1);
  const { toast } = useToast();

  const handleShare = () => {
    toast({
      title: "Energy Shared!",
      description: `You've successfully sent ${amount} kWh to ${neighbor.name}.`,
    });
    onClose();
  };

  const amountInRupees = (amount * KWH_TO_RUPEE_RATE).toFixed(2);

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Share Energy with {neighbor.name}</DialogTitle>
          <DialogDescription>
            You have a surplus of energy. Enter the amount you'd like to share.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="flex items-center justify-center gap-4">
            <div className="text-center">
                <p className="font-bold text-lg">You</p>
                <p className="text-sm text-muted-foreground">Surplus: 2.1 kWh</p>
            </div>
            <ArrowRight className="h-6 w-6 text-primary"/>
            <div className="text-center">
                <p className="font-bold text-lg">{neighbor.name}</p>
                <p className="text-sm text-muted-foreground">Balance: {neighbor.balance.toFixed(1)} kWh</p>
            </div>
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="amount" className="text-right">
              Amount (kWh)
            </Label>
            <Input
              id="amount"
              type="number"
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
              className="col-span-3"
              min="0.1"
              step="0.1"
            />
          </div>
          <div className="text-right col-span-4 pr-[calc(25%-0.5rem)] -mt-2">
            <p className="text-sm text-muted-foreground">
                Equivalent to ₹{amountInRupees}
            </p>
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleShare}>Share Now</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
