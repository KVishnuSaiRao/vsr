// "use client";

// import React from "react";
// import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

// // Create a single QueryClient instance
// const queryClient = new QueryClient();

// export default function RootLayoutClient({ children }: { children: React.ReactNode }) {
//   return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;
// }
"use client";

import React, { useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Header from "./header";
import SidePanel from "./sidePannel";
import { usePathname } from "next/navigation";

interface Props {
  children: React.ReactNode;
}

export default function RootLayoutClient({ children }: Props) {
  const pathname = usePathname();
  const [queryClient] = useState(() => new QueryClient());

  // Detect if dashboard layout should be used
  const isDashboardLayout =
    pathname.startsWith("/dashboard") ||
    pathname.startsWith("/analysis") ||
    pathname.startsWith("/profile");

  // Detect which tab is active for SidePanel
  const selectedOption =
    pathname.startsWith("/dashboard")
      ? "overview"
      : pathname.startsWith("/analysis")
      ? "analysis"
      : "";

  return (
    <QueryClientProvider client={queryClient}>
      <div className="min-h-screen w-full">
        {isDashboardLayout ? (
          <div className="flex flex-col h-screen">
            {/* Header */}
            <Header />

            <div className="flex flex-1">
              {/* Sidebar with auto-highlight */}
              <SidePanel selectedOption={selectedOption} />

              {/* Main Content */}
              <div className="flex-1 p-4 overflow-auto">{children}</div>
            </div>
          </div>
        ) : (
          // Login/Signup pages
          <div className="p-0 m-0">{children}</div>
        )}
      </div>
    </QueryClientProvider>
  );
}
