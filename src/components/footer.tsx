
'use client';

import { useAuth } from '@/hooks/use-auth';
import { IndianRupee, Zap, Info } from 'lucide-react';
import { Button } from './ui/button';
import { useState } from 'react';
import { AboutDialog } from './about-dialog';
import { Tooltip, TooltipContent, TooltipTrigger } from './ui/tooltip';

export function Footer() {
  const { user } = useAuth();
  const [isAboutDialogOpen, setIsAboutDialogOpen] = useState(false);

  if (!user) {
    return null;
  }

  return (
    <>
      <footer className="w-full border-t bg-background">
        <div className="container py-4 flex items-center justify-between">
          <p className="text-sm text-muted-foreground hidden sm:block">
            &copy; {new Date().getFullYear()} Sustainable Spark. All rights reserved.
          </p>
          <div className="flex items-center space-x-6">
            <div className="flex items-center">
              <Zap className="h-5 w-5 mr-2 text-primary" />
              <div>
                <p className="text-xs text-muted-foreground">Total Energy Shared</p>
                <p className="font-bold">
                  {(user.totalEnergyShared || 0).toFixed(2)} kWh
                </p>
              </div>
            </div>
            <div className="flex items-center">
              <IndianRupee className="h-5 w-5 mr-2 text-green-500" />
              <div>
                <p className="text-xs text-muted-foreground">Total Earnings</p>
                <p className="font-bold">
                  ₹{(user.totalEarnings || 0).toFixed(2)}
                </p>
              </div>
            </div>
          </div>
           <Tooltip>
            <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" onClick={() => setIsAboutDialogOpen(true)}>
                    <Info className="h-5 w-5" />
                    <span className="sr-only">About</span>
                </Button>
            </TooltipTrigger>
            <TooltipContent>
                <p>About</p>
            </TooltipContent>
           </Tooltip>
        </div>
      </footer>
      <AboutDialog isOpen={isAboutDialogOpen} onClose={() => setIsAboutDialogOpen(false)} />
    </>
  );
}
