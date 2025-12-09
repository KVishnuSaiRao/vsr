"use client";

import SignInPage from "../components/SignIn/SignIn";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      gcTime: 1000 * 60 * 60, // 1 hour
    },
  },
});

export default function Home() {
  return (
    <QueryClientProvider client={queryClient}>
      <SignInPage />
    </QueryClientProvider>
  );
}
