import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

export function LoadingSkeleton() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <Card className="bg-indigo-950/20 border-indigo-500/20 shadow-2xl backdrop-blur-xl">
        <CardHeader className="pb-4">
          <Skeleton className="h-8 w-64 mb-3 bg-indigo-500/10" />
          <Skeleton className="h-5 w-full max-w-[400px] bg-white/5" />
        </CardHeader>
        <CardContent className="space-y-4">
          <Skeleton className="h-4 w-full bg-white/5" />
          <Skeleton className="h-4 w-[95%] bg-white/5" />
          <Skeleton className="h-4 w-[90%] bg-white/5" />
          <Skeleton className="h-4 w-[80%] bg-white/5" />
        </CardContent>
      </Card>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[1, 2, 3].map((i) => (
          <Card key={i} className="bg-white/[0.01] border-white/5 backdrop-blur-sm">
            <CardHeader className="pb-4">
              <Skeleton className="h-6 w-32 bg-white/10" />
            </CardHeader>
            <CardContent className="space-y-3">
              <Skeleton className="h-3 w-full bg-white/5" />
              <Skeleton className="h-3 w-[90%] bg-white/5" />
              <Skeleton className="h-3 w-[70%] bg-white/5" />
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
