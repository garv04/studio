'use client';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { Bell, User } from 'lucide-react';
import { usePathname } from 'next/navigation';

const getTitle = (pathname: string) => {
    switch (pathname) {
        case '/':
            return 'Dashboards';
        case '/data':
            return 'Data Simulation';
        case '/transactions':
            return 'Transactions';
        case '/alerts':
            return 'Alerts';
        default:
            return 'Compliance Sentinel';
    }
}

export function Header() {
    const pathname = usePathname();
  return (
    <header className="sticky top-0 z-10 flex h-14 items-center justify-between gap-4 border-b bg-background/80 px-4 backdrop-blur-sm sm:px-6">
      <div className="flex items-center gap-2">
        <SidebarTrigger className="md:hidden" />
        <h1 className="text-xl font-semibold">{getTitle(pathname)}</h1>
      </div>

      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon">
          <Bell className="h-5 w-5" />
          <span className="sr-only">Notifications</span>
        </Button>
        <Button variant="ghost" size="icon">
          <User className="h-5 w-5" />
          <span className="sr-only">User Profile</span>
        </Button>
      </div>
    </header>
  );
}
