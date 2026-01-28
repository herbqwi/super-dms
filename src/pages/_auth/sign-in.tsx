import { SignInForm } from '@/components/pages/_auth/sign-in';

export function SignInPage() {
  return (
    <div className="w-full max-w-md mx-auto p-6">
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-2 text-center">
          <h1 className="text-2xl font-bold tracking-tight">Super Admin Panel</h1>
          <p className="text-muted-foreground">
            Sign in to manage the dental management system
          </p>
        </div>
        <SignInForm />
      </div>
    </div>
  );
}
