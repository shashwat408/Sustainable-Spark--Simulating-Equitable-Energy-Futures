
'use client';

import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { LogIn, UserPlus } from 'lucide-react';
import { Logo } from '@/components/icons';
import { useAuth } from '@/hooks/use-auth';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function AuthPage() {
  const { user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (user) {
      router.push('/');
    }
  }, [user, router]);

  return (
    <div className="flex flex-col min-h-[calc(100vh-148px)] bg-background text-foreground">
      <div className="flex-grow flex flex-col items-center justify-center p-4">
        <div className="w-full max-w-4xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="bg-card/80 backdrop-blur-sm border-primary/20">
              <CardHeader className="items-center text-center">
                <CardTitle className="text-2xl text-primary-foreground">Login</CardTitle>
                <CardDescription className="text-muted-foreground min-h-[60px] flex items-center">
                  New user? Log in here to access your personalized dashboard and start sharing energy.
                </CardDescription>
              </CardHeader>
              <CardContent className="flex justify-center">
                <div className="hover-animated-border rounded-md">
                  <Button asChild className="w-full max-w-xs bg-accent hover:bg-accent/90 text-accent-foreground">
                    <Link href="/login">
                      <LogIn className="mr-2" /> Login
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card/80 backdrop-blur-sm border-primary/20">
              <CardHeader className="items-center text-center">
                <CardTitle className="text-2xl text-primary-foreground">Sign Up</CardTitle>
                <CardDescription className="text-muted-foreground min-h-[60px] flex items-center">
                  Join our community by signing up to monitor and manage your solar energy sharing easily.
                </CardDescription>
              </CardHeader>
              <CardContent className="flex justify-center">
                <div className="hover-animated-border rounded-md">
                  <Button asChild className="w-full max-w-xs bg-accent hover:bg-accent/90 text-accent-foreground">
                    <Link href="/signup">
                      <UserPlus className="mr-2" /> Sign Up
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

    </div>
  );
}
