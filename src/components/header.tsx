
'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from './ui/button';
import { ThemeToggle } from './theme-toggle';
import { Logo } from './icons';
import { useAuth } from '@/hooks/use-auth';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { LifeBuoy, LogOut, User as UserIcon, Home } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Tooltip, TooltipContent, TooltipTrigger, TooltipProvider } from './ui/tooltip';
import { Skeleton } from './ui/skeleton';

export function Header() {
  const { user, loading, logout } = useAuth();
  const router = useRouter();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);


  const handleProfileClick = () => {
    router.push('/profile');
  };

  const HeaderSkeleton = () => (
    <div className="container flex h-16 items-center">
      <Link href="/" className="mr-auto flex items-center space-x-2">
        <Logo className="h-8 w-8 text-primary" />
        <span className="font-bold hidden sm:inline-block text-lg">
          Sustainable Spark
        </span>
      </Link>
      <div className="flex-1" />
      <nav className="flex items-center space-x-2">
        <Skeleton className="h-8 w-8 rounded-full" />
        <ThemeToggle />
      </nav>
    </div>
  );

  if (!isClient || loading) {
    return (
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <HeaderSkeleton />
      </header>
    );
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <TooltipProvider>
        <div className="container flex h-16 items-center">
          <Link href="/" className="mr-auto flex items-center space-x-2">
            <Logo className="h-8 w-8 text-primary" />
            <span className="font-bold hidden sm:inline-block text-lg">
              Sustainable Spark
            </span>
          </Link>

          {!user && (
            <p className='text-sm font-bold tracking-widest text-primary-foreground hidden md:block'>
              It’s going to share energy digitalized
            </p>
          )}

          <div className="flex-1" />
          <nav className="flex items-center space-x-2">
            {user ? (
              <>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="ghost" size="icon" onClick={() => router.push('/')}>
                      <Home className="h-5 w-5" />
                      <span className="sr-only">Home</span>
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Home</p>
                  </TooltipContent>
                </Tooltip>
                <DropdownMenu>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                          <Avatar className="h-8 w-8">
                            <AvatarImage src={`https://avatar.vercel.sh/${user.email}.png`} alt={user.name} />
                            <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                          </Avatar>
                        </Button>
                      </DropdownMenuTrigger>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>Profile</p>
                    </TooltipContent>
                  </Tooltip>
                  <DropdownMenuContent className="w-56" align="end" forceMount>
                    <DropdownMenuLabel className="font-normal">
                      <div className="flex flex-col space-y-1">
                        <p className="text-sm font-medium leading-none">{user.name}</p>
                        <p className="text-xs leading-none text-muted-foreground">
                          {user.email}
                        </p>
                      </div>
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={handleProfileClick}>
                      <UserIcon className="mr-2 h-4 w-4" />
                      <span>Profile</span>
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <LifeBuoy className="mr-2 h-4 w-4" />
                      <span>Support</span>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={logout}>
                      <LogOut className="mr-2 h-4 w-4" />
                      <span>Log out</span>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </>
            ) : (
              <div className='hidden md:flex items-center space-x-2'>
                <Button variant="ghost" asChild>
                  <Link href="/login">Login</Link>
                </Button>
                <Button asChild className="bg-accent hover:bg-accent/90 text-accent-foreground">
                  <Link href="/signup">Sign Up</Link>
                </Button>
              </div>
            )}
            <ThemeToggle />
          </nav>
        </div>
      </TooltipProvider>
    </header>
  );
}
