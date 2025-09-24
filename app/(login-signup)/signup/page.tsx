import { SignupForm } from "@/components/signup-form";
import ThemeChanger from "@/components/theme-changer";
import { Toaster } from "@/components/ui/sonner";
export default async function LoginPage() {
  return (
    <main className="bg-background flex min-h-screen flex-col items-center justify-center w-full relative">
      <ThemeChanger classname={"absolute top-2 right-4"} />
      <div className="w-full max-w-sm">
        <SignupForm />
      </div>
    </main>
  );
}
