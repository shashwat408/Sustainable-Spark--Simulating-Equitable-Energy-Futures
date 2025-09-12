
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
import { useState, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import { ArrowRight, IndianRupee } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";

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
  userBalance: number;
  userName: string;
  onShare: (amount: number) => void;
};

const DEFAULT_KWH_TO_RUPEE_RATE = 8; // Assuming 1 kWh = ₹8

export function ShareEnergyDialog({ neighbor, isOpen, onClose, userBalance, userName, onShare }: ShareEnergyDialogProps) {
  const [amount, setAmount] = useState(1);
  const [rate, setRate] = useState(DEFAULT_KWH_TO_RUPEE_RATE);
  const { recordEnergyShare } = useAuth();
  const { toast } = useToast();

  useEffect(() => {
    if (isOpen) {
      setAmount(1);
      setRate(DEFAULT_KWH_TO_RUPEE_RATE);
    }
  }, [isOpen]);

  const amountInRupees = amount * rate;

  const handleShare = () => {
    if (amount <= 0) {
      toast({
        variant: "destructive",
        title: "Invalid Amount",
        description: "Please enter an amount greater than zero to share.",
      });
      return;
    }
    if (amount > userBalance) {
      toast({
        variant: "destructive",
        title: "Insufficient Energy",
        description: `You do not have enough surplus energy to share. You only have ${userBalance.toFixed(1)} kWh available.`,
      });
      return;
    }

    recordEnergyShare(amount, amountInRupees);
    onShare(amount);

    toast({
      title: "Energy Shared!",
      description: `You've successfully sent ${amount} kWh to ${neighbor.name}.`,
    });
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Share Energy with {neighbor.name}</DialogTitle>
          <DialogDescription>
            You have a surplus of {userBalance.toFixed(1)} kWh. You can set your own rate per kWh.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div className="flex items-center justify-center gap-4">
            <div className="text-center">
                <p className="font-bold text-lg">{userName || 'You'}</p>
                <p className="text-sm text-primary">Surplus: {userBalance.toFixed(1)} kWh</p>
            </div>
            <ArrowRight className="h-6 w-6 text-primary"/>
            <div className="text-center">
                <p className="font-bold text-lg">{neighbor.name}</p>
                <p className={`text-sm ${neighbor.status === 'Surplus' ? 'text-primary' : 'text-destructive'}`}>
                  Balance: {neighbor.balance.toFixed(1)} kWh
                </p>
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
              max={userBalance.toFixed(1)}
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
          <Label htmlFor="rate" className="text-right">
              Rate (₹/kWh)
            </Label>
            <Input
              id="rate"
              type="number"
              value={rate}
              onChange={(e) => setRate(Number(e.target.value))}
              className="col-span-3"
              min="1"
              step="0.5"
            />
        </div>
          <div className="text-right col-span-4 pr-1 mt-1">
            <p className="text-sm text-muted-foreground flex items-center justify-end">
                You will earn: <IndianRupee className="h-4 w-4 mx-1"/> {amountInRupees.toFixed(2)}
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
