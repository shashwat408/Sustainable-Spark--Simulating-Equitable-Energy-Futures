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

const cardAnimation = 'animate-in fade-in zoom-in-95 duration-500';

const initialRequests = [
  { id: 'req1', name: 'Maria Garcia', email: 'maria@example.com', amount: 1.0, reason: "Evening peak usage" },
  { id: 'req2', name: 'Fatima Al-Fassi', email: 'fatima@example.com', amount: 0.8, reason: "Charging EV" },
];

export type EnergyRequest = {
  id: string;
  name: string;
  email: string;
  amount: number;
  reason: string;
};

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
  const { user, loading } = useAuth();
  const [isClient, setIsClient] = useState(false);
  const [requests, setRequests] = useState<EnergyRequest[]>(initialRequests);

  useEffect(() => {
    setIsClient(true);
  }, []);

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
  };

  if (!isClient || loading) {
    return <DashboardSkeleton />;
  }

  if (!user) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[calc(100vh-80px)] text-center p-4">
        <h1 className="text-4xl md:text-6xl font-bold text-primary mb-4">
          Welcome to Sustainable Spark
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl">
          Simulating equitable energy futures by sharing energy in your community. Join us to make a difference.
        </p>
        <div className="flex gap-4">
          <Button asChild size="lg">
            <Link href="/signup">Get Started <ArrowRight className="ml-2 h-5 w-5" /></Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-4 md:p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">
          Welcome back, {user.name}!
        </h1>
        <p className="text-muted-foreground">Here's what's happening in your energy grid today.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        <div className={cardAnimation} style={{ animationDelay: '100ms' }}>
          <UserStatsCard onAddRequest={addRequest} />
        </div>
        <div className={`${cardAnimation} lg:col-span-2`} style={{ animationDelay: '200ms' }}>
          <CommunityStatusCard />
        </div>
        <div className={`${cardAnimation} md:col-span-2 lg:col-span-3 xl:col-span-2`} style={{ animationDelay: '300ms' }}>
          <NeighborListCard />
        </div>
        <div className={`${cardAnimation} md:col-span-2 lg:col-span-3 xl:col-span-2`} style={{ animationDelay: '400ms' }}>
          <EnergyRequestsCard requests={requests} />
        </div>
      </div>
    </div>
  );
}
