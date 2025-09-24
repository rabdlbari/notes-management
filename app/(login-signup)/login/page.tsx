import { LoginForm } from "@/components/login-form";
import ThemeChanger from "@/components/theme-changer";

export default async function LoginPage() {
  return (
    <main className="bg-background flex min-h-screen flex-col items-center justify-center w-full relative">
      <ThemeChanger classname={"absolute top-2 right-4"} />
      <div className="w-full max-w-sm">
        <LoginForm />
      </div>
    </main>
  );
}
