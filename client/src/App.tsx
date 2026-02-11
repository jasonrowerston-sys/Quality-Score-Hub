
import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Layout from "@/components/layout";
import Dashboard from "@/pages/dashboard";
import ProxyCheck from "@/pages/proxy-check";
import EmailVerify from "@/pages/email-verify";
import UrlScanner from "@/pages/url-scanner";
import SettingsPage from "@/pages/settings";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Layout>
      <Switch>
        <Route path="/" component={Dashboard} />
        <Route path="/proxy" component={ProxyCheck} />
        <Route path="/email" component={EmailVerify} />
        <Route path="/url" component={UrlScanner} />
        <Route path="/settings" component={SettingsPage} />
        {/* Placeholders for routes not yet implemented fully */}
        <Route path="/device">
          <div className="flex items-center justify-center h-[50vh] text-muted-foreground glass-panel rounded-xl">
            Device Fingerprint Module Coming Soon
          </div>
        </Route>
        <Route path="/malware">
           <div className="flex items-center justify-center h-[50vh] text-muted-foreground glass-panel rounded-xl">
            Malware File Scanner Module Coming Soon
          </div>
        </Route>
        <Route component={NotFound} />
      </Switch>
    </Layout>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
