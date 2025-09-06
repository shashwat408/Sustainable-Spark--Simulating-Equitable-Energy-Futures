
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
import { Logo } from "./icons";

type AboutDialogProps = {
  isOpen: boolean;
  onClose: () => void;
};

export function AboutDialog({ isOpen, onClose }: AboutDialogProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader className="items-center text-center">
          <Logo className="h-12 w-12 text-primary mb-2" />
          <DialogTitle className="text-2xl">About Sustainable Spark</DialogTitle>
          <DialogDescription className="text-base text-muted-foreground pt-4">
            Sustainable Spark is a platform for simulating equitable energy futures. 
            It allows users in a community to share surplus energy with neighbors in need,
            promoting a balanced and sustainable energy grid for everyone.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className="mt-4">
          <Button onClick={onClose} className="w-full">Close</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
