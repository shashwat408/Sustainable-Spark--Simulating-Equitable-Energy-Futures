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
import { Textarea } from "@/components/ui/textarea";
import { useState, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";

type RequestEnergyDialogProps = {
  deficit: number;
  isOpen: boolean;
  onClose: () => void;
  onAddRequest: (amount: number, reason: string) => void;
};

export function RequestEnergyDialog({ deficit, isOpen, onClose, onAddRequest }: RequestEnergyDialogProps) {
  const [amount, setAmount] = useState('0.0');
  const [reason, setReason] = useState("");
  const { toast } = useToast();

  useEffect(() => {
    if (isOpen) {
      setAmount(Math.abs(deficit).toFixed(1));
      setReason("");
    }
  }, [isOpen, deficit]);

  const handleRequest = () => {
    const numericAmount = parseFloat(amount);
    if (numericAmount > 0) {
      onAddRequest(numericAmount, reason);
      toast({
        title: "Energy Request Posted!",
        description: `Your request for ${amount} kWh is now visible to your neighbors.`,
      });
      onClose();
    } else {
      toast({
        variant: "destructive",
        title: "Invalid Amount",
        description: `Please enter an amount greater than zero.`,
      });
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Request Energy</DialogTitle>
          <DialogDescription>
            You have an energy deficit of {deficit.toFixed(1)} kWh. Create a request for your neighbors to see.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="amount" className="text-right">
              Amount (kWh)
            </Label>
            <Input
              id="amount"
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="col-span-3"
              min="0.1"
              step="0.1"
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="reason" className="text-right">
              Reason
            </Label>
            <Textarea
              id="reason"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className="col-span-3"
              placeholder="e.g. Charging EV, evening peak"
            />
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleRequest}>Post Request</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
