
'use client';

import { useAuth } from '@/hooks/use-auth';
import { IndianRupee, Zap, Info, Handshake, ShieldQuestion } from 'lucide-react';
import { Button } from './ui/button';
import { useState } from 'react';
import { AboutDialog } from './about-dialog';
import { Tooltip, TooltipContent, TooltipTrigger, TooltipProvider } from './ui/tooltip';

export function Footer() {
  const { user } = useAuth();
  const [isAboutDialogOpen, setIsAboutDialogOpen] = useState(false);

  return (
    <>
      <footer className="w-full border-t bg-background">
        <TooltipProvider>
          <div className="container mx-auto px-4 py-4 flex items-center justify-between gap-4">
            <div className="flex-grow">
              {!user && (
                <p className="text-sm text-muted-foreground max-w-lg whitespace-nowrap">
                  It's a simulator that models solar energy sharing among neighborhood homes, with interactive controls, visual dashboards, and real-time energy flow tracking.
                </p>
              )}
              {user && (
                <div className="flex flex-nowrap items-center gap-x-6 gap-y-2">
                  <div className="flex items-center">
                    <Zap className="h-5 w-5 mr-2 text-primary" />
                    <div>
                      <p className="text-xs text-muted-foreground">Energy Shared</p>
                      <p className="font-bold">
                        {(user.totalEnergyShared || 0).toFixed(2)} kWh
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <IndianRupee className="h-5 w-5 mr-2 text-green-500" />
                    <div>
                      <p className="text-xs text-muted-foreground">Earnings</p>
                      <p className="font-bold">
                        ₹{(user.totalEarnings || 0).toFixed(2)}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <ShieldQuestion className="h-5 w-5 mr-2 text-yellow-500" />
                    <div>
                      <p className="text-xs text-muted-foreground">Requests Made</p>
                      <p className="font-bold">
                        {user.requestsMade || 0}
                      </p>
                    </div>
                  </div>
                   <div className="flex items-center">
                    <Handshake className="h-5 w-5 mr-2 text-teal-500" />
                    <div>
                      <p className="text-xs text-muted-foreground">Requests Fulfilled</p>
                      <p className="font-bold">
                        {user.requestsFulfilled || 0}
                      </p>
                    </div>
                  </div>
                </div>
              )}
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
        </TooltipProvider>
      </footer>
      <AboutDialog isOpen={isAboutDialogOpen} onClose={() => setIsAboutDialogOpen(false)} />
    </>
  );
}
