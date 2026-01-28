import { useRouter } from '@tanstack/react-router';

import { Button } from '@/components/ui/button';

export function RouteErrorFallback() {
  const router = useRouter();

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4">
      <h1 className="text-2xl font-bold">Something went wrong</h1>
      <p className="text-muted-foreground">An error occurred while loading this page.</p>
      <Button onClick={() => router.invalidate()}>Try again</Button>
    </div>
  );
}
