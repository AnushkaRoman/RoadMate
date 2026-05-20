import { Loader2 } from 'lucide-react';
import { Icons } from '@/components/icons';

export default function Loading() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background">
      <div className="relative">
        <Icons.logo className="w-16 h-16 text-primary mb-4 animate-pulse" />
        <Loader2 className="absolute top-0 left-0 w-16 h-16 text-primary/30 animate-spin" />
      </div>
      <p className="mt-6 text-muted-foreground animate-pulse">Loading RoadMate...</p>
    </div>
  );
}
