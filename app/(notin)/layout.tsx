import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import "../globals.css";
import { SidebarProvider } from "@/components/ui/sidebar";
import AppSidebar from "@/components/app-sidebar";
import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "@/components/ui/sonner";
// import { supabase } from "@/utils/supabase/client";
import { createSSRClient } from "@/utils/supabase/server";
import { redirect } from "next/navigation";
import { toast } from "sonner";

const dmSans = DM_Sans({
  // variable: "--font-dm-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Notin",
  description: "",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const supabase = createSSRClient();
  const {
    data: { user },
    error,
  } = await (await supabase).auth.getUser();

  // if (error) toast("Auth Error:", { description: `${error}` });

  if (!user) {
    redirect("/login");
  }

  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`antialiased ${dmSans.className}`}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <SidebarProvider defaultOpen={false}>
            <AppSidebar user={user} />
            <main className="w-full py-2 z-50 space-y-4">{children}</main>
            <Toaster />
          </SidebarProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
