
'use client';
import { useAuth } from '@/hooks/use-auth';
import UserStatsCard from '@/components/dashboard/user-stats-card';
import CommunityStatusCard from '@/components/dashboard/community-status-card';
import NeighborListCard from '@/components/dashboard/neighbor-list-card';
import EnergyRequestsCard from '@/components/dashboard/energy-requests-card';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';

const cardAnimation = 'animate-in fade-in zoom-in-95 duration-500';

const initialRequests = [
  { id: 'req1', name: 'Rohan Joshi', email: 'rohan@example.com', amount: 1.0, reason: "Evening peak usage" },
  { id: 'req2', name: 'Ananya Sharma', email: 'ananya@example.com', amount: 0.8, reason: "Charging EV" },
];

const possibleRequests = [
  { name: 'Vikram Singh', email: 'vikram@example.com', amount: 1.2, reason: 'Running AC unit' },
  { name: 'Saanvi Gupta', email: 'saanvi@example.com', amount: 0.5, reason: 'Guest visiting' },
  { name: 'Aarav Patel', email: 'aarav@example.com', amount: 2.0, reason: 'Hosting a party' },
];

export type EnergyRequest = {
  id: string;
  name: string;
  email: string;
  amount: number;
  reason: string;
};

const initialGenerated = 3.1;
const initialConsumed = 5.2;


function DashboardSkeleton() {
  return (
    <div className="container mx-auto p-4 md:p-8">
       <div className="mb-8">
        <Skeleton className="h-9 w-64 mb-2" />
        <Skeleton className="h-5 w-80" />
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        <Skeleton className="h-80" />
        <Skeleton className="h-80 lg:col-span-2" />
        <Skeleton className="h-96 md:col-span-2 lg:col-span-3 xl:col-span-2" />
        <Skeleton className="h-96 md:col-span-2 lg:col-span-3 xl:col-span-2" />
      </div>
    </div>
  )
}

export default function DashboardPage() {
  const { user, loading, recordRequestMade, recordRequestFulfilled } = useAuth();
  const [isClient, setIsClient] = useState(false);
  const [requests, setRequests] = useState<EnergyRequest[]>(initialRequests);
  const [generated, setGenerated] = useState(initialGenerated);
  const [consumed, setConsumed] = useState(initialConsumed);
  const [communityShared, setCommunityShared] = useState(120);
  const { toast } = useToast();

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (!isClient) return;

    // Simulate new requests arriving
    const addRequestInterval = setInterval(() => {
      setRequests(currentRequests => {
        if (currentRequests.length >= 5) return currentRequests; // Don't let the list grow too large
        const randomRequest = possibleRequests[Math.floor(Math.random() * possibleRequests.length)];
        const newRequest: EnergyRequest = {
          ...randomRequest,
          id: `req${Date.now()}`,
          amount: Math.round((Math.random() * 1.5 + 0.5) * 10) / 10, // Random amount between 0.5 and 2.0
        };
        return [newRequest, ...currentRequests];
      });
    }, 12000); // Add a new request every 12 seconds

    // Simulate requests being fulfilled by others
    const fulfillRequestInterval = setInterval(() => {
      setRequests(currentRequests => {
        if (currentRequests.length > 2) {
          // Remove a random request (but not the newest one)
          const indexToRemove = Math.floor(Math.random() * (currentRequests.length - 1)) + 1;
          const fulfilledRequest = currentRequests[indexToRemove];
          setCommunityShared(prev => prev + fulfilledRequest.amount);
          const newRequests = [...currentRequests];
          newRequests.splice(indexToRemove, 1);
          return newRequests;
        }
        return currentRequests;
      });
    }, 18000); // Fulfill a request every 18 seconds
    
    const generationInterval = setInterval(() => {
        setGenerated(prevGenerated => prevGenerated + 0.1);
    }, 3000); // Increase every 3 seconds


    return () => {
      clearInterval(addRequestInterval);
      clearInterval(fulfillRequestInterval);
      clearInterval(generationInterval);
    };
  }, [isClient]);

  const addRequest = (amount: number, reason: string) => {
    if (!user) return;
    const newRequest: EnergyRequest = {
      id: `req${Date.now()}`,
      name: user.name,
      email: user.email,
      amount,
      reason,
    };
    setRequests(prev => [newRequest, ...prev]);
    recordRequestMade();
  };
  
  const balance = Math.round((generated - consumed) * 10) / 10;

  const fulfillRequest = (request: EnergyRequest) => {
    if (balance < request.amount) {
        toast({
            variant: "destructive",
            title: "Insufficient Energy",
            description: `You do not have enough surplus energy to fulfill this request.`,
        });
        return;
    }
    setRequests(prev => prev.filter(req => req.id !== request.id));
    setConsumed(prev => prev + request.amount);
    setCommunityShared(prev => prev + request.amount);
    recordRequestFulfilled();
    toast({
        title: "Request Fulfilled!",
        description: `You've sent ${request.amount} kWh to ${request.name}. Thank you for sharing!`,
    });
  }

  if (!isClient || loading) {
    return <DashboardSkeleton />;
  }

  if (!user) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[calc(100vh-80px)] text-center p-4">
        <h1 className="text-4xl md:text-6xl font-bold mb-4 text-gradient-shimmer">
          Welcome to Sustainable Spark
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl">
          It's a simulator that models solar energy sharing among neighborhood homes, with interactive controls, visual dashboards, and real-time energy flow tracking.
        </p>
        <div className="flex gap-4">
          <div className="animated-border-button rounded-full">
            <Button asChild size="lg" className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
              <Link href="/auth">Get Started <ArrowRight className="ml-2 h-5 w-5" /></Link>
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-4 md:p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">
          Welcome, {user.name}!
        </h1>
        <p className="text-muted-foreground">Here's what's happening in your energy grid today.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        <div className={cardAnimation} style={{ animationDelay: '100ms' }}>
          <UserStatsCard 
            onAddRequest={addRequest} 
            generated={generated}
            consumed={consumed}
            balance={balance}
          />
        </div>
        <div className={`${cardAnimation} lg:col-span-2`} style={{ animationDelay: '200ms' }}>
          <CommunityStatusCard totalShared={communityShared} />
        </div>
        <div className={`${cardAnimation} md:col-span-2 lg:col-span-3 xl:col-span-2`} style={{ animationDelay: '300ms' }}>
          <NeighborListCard />
        </div>
        <div className={`${cardAnimation} md:col-span-2 lg:col-span-3 xl:col-span-2`} style={{ animationDelay: '400ms' }}>
          <EnergyRequestsCard requests={requests} onFulfillRequest={fulfillRequest} />
        </div>
      </div>
    </div>
  );
}
