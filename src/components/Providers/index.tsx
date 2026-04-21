"use client";
import { QueryClient, QueryClientProvider } from "react-query";
import { Toaster } from "../ui/toaster";
import { AuthProvider } from "./AuthProvider";
import { AlertDialogProvider } from "@/components/Providers/AlertDialogProvider";

export function Providers({ children }: { children: React.ReactNode }) {
  const queryClient = new QueryClient();

  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <AlertDialogProvider>{children}</AlertDialogProvider>
        <Toaster />
      </AuthProvider>
    </QueryClientProvider>
  );
}
