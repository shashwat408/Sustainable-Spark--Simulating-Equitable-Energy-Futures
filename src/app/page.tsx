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

const cardAnimation = 'animate-in fade-in zoom-in-95 duration-500';

export default function DashboardPage() {
  const { user } = useAuth();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
    return null; // or a loading skeleton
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
          <Button asChild size="lg" variant="outline">
            <Link href="/login">Sign In</Link>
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
          <UserStatsCard />
        </div>
        <div className={`${cardAnimation} lg:col-span-2`} style={{ animationDelay: '200ms' }}>
          <CommunityStatusCard />
        </div>
        <div className={`${cardAnimation} md:col-span-2 lg:col-span-3 xl:col-span-2`} style={{ animationDelay: '300ms' }}>
          <NeighborListCard />
        </div>
        <div className={`${cardAnimation} md:col-span-2 lg:col-span-3 xl:col-span-2`} style={{ animationDelay: '400ms' }}>
          <EnergyRequestsCard />
        </div>
      </div>
    </div>
  );
}
