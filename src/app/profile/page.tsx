
'use client';

import { useAuth } from '@/hooks/use-auth';
import { useRouter } from 'next/navigation';
import { useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { EditProfileForm } from '@/components/profile/edit-profile-form';
import { Skeleton } from '@/components/ui/skeleton';
import { Camera } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

function ProfilePageSkeleton() {
    return (
        <div className="container mx-auto p-4 md:p-8 max-w-2xl">
             <Card>
                <CardHeader className="text-center">
                    <Skeleton className="h-24 w-24 rounded-full mx-auto mb-4" />
                    <Skeleton className="h-8 w-48 mx-auto mb-2" />
                    <Skeleton className="h-5 w-56 mx-auto" />
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        <div className="space-y-2">
                            <Skeleton className="h-5 w-24" />
                            <Skeleton className="h-10 w-full" />
                        </div>
                        <Skeleton className="h-10 w-full" />
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}


export default function ProfilePage() {
  const { user, loading, updateProfileImage } = useAuth();
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    }
  }, [user, loading, router]);

  const handleAvatarClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const dataUrl = reader.result as string;
        updateProfileImage(dataUrl);
        toast({
          title: 'Profile Image Updated',
          description: 'Your new profile image has been saved.',
        });
      };
      reader.readAsDataURL(file);
    }
  };

  if (loading || !user) {
    return <ProfilePageSkeleton />;
  }

  return (
    <div className="container mx-auto p-4 md:p-8 max-w-2xl">
      <Card>
        <CardHeader className="items-center text-center">
            <div className="relative group">
              <Avatar className="h-24 w-24 mb-4 text-3xl cursor-pointer" onClick={handleAvatarClick}>
                  <AvatarImage src={user.profileImage || `https://avatar.vercel.sh/${user.email}.png`} alt={user.name} />
                  <AvatarFallback>{user.name.charAt(0).toUpperCase()}</AvatarFallback>
              </Avatar>
              <div 
                className="absolute inset-0 bg-black/50 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                onClick={handleAvatarClick}
              >
                  <Camera className="h-8 w-8 text-white" />
              </div>
            </div>
            <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                className="hidden"
                accept="image/*"
            />
            <CardTitle className="text-3xl">{user.name}</CardTitle>
            <p className="text-muted-foreground">{user.email}</p>
        </CardHeader>
        <CardContent>
            <EditProfileForm />
        </CardContent>
      </Card>
    </div>
  );
}
