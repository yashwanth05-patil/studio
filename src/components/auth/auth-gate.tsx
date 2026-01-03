'use client';

import { useUser } from '@/firebase';
import { useEffect, type ReactNode } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { Skeleton } from '../ui/skeleton';

interface AuthGateProps {
  children: ReactNode;
}

const PUBLIC_ROUTES = ['/login'];

export default function AuthGate({ children }: AuthGateProps) {
  const { user, isUserLoading } = useUser();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (isUserLoading) {
      // Do nothing while loading
      return;
    }
    
    const isPublicRoute = PUBLIC_ROUTES.includes(pathname);

    if (!user && !isPublicRoute) {
      // If user is not logged in and not on a public route, redirect to login
      router.push('/login');
    } else if (user && isPublicRoute) {
      // If user is logged in and on a public route (like login), redirect to home
      router.push('/');
    }
  }, [isUserLoading, user, router, pathname]);

  if (isUserLoading || (!user && !PUBLIC_ROUTES.includes(pathname))) {
    // Show loading skeleton while checking auth or if redirecting
    return (
      <div className="flex h-dvh w-screen items-center justify-center">
        <div className="flex flex-col items-center gap-4">
            <Skeleton className="h-16 w-16 rounded-full" />
            <Skeleton className="h-8 w-48" />
            <Skeleton className="h-4 w-64" />
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
