import React from "react";
import { Toaster } from "./Layout/toaster";
import { Toaster as Sonner } from "./Layout/sonner";
import { TooltipProvider } from "./Layout/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Router from "./routes/routes";

const queryClient = new QueryClient();

const App: React.FC = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <Router/>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
