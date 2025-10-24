import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Header } from "@/components/header";
import { AlertTriangle } from "lucide-react";
import Home from "@/pages/home";
import Analyze from "@/pages/analyze";
import History from "@/pages/history";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/analyze" component={Analyze} />
      <Route path="/history" component={History} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        {/* Fixed Warning Banner */}
        <div 
          className="fixed top-0 left-0 right-0 z-50 bg-yellow-500 text-yellow-950 px-4 py-3 shadow-lg"
          data-testid="warning-banner"
        >
          <div className="container mx-auto flex items-center justify-center gap-2 text-sm md:text-base font-semibold">
            <AlertTriangle className="h-5 w-5 flex-shrink-0" />
            <p className="text-center">
              <strong>WARNING:</strong> Do not enter identifiable information. We are testing this app and are not HIPAA compliant. This is for educational and testing purposes only.
            </p>
          </div>
        </div>
        
        {/* Main Content with padding to account for fixed banner */}
        <div className="flex flex-col min-h-screen pt-[60px]">
          <Header />
          <main className="flex-1">
            <Router />
          </main>
        </div>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
