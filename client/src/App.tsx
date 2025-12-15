import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import CustomSoftware from "@/pages/services/custom-software";
import CloudMigration from "@/pages/services/cloud-migration";
import QualityAssurance from "@/pages/services/quality-assurance";
import About from "@/pages/about";
import Portfolio from "@/pages/portfolio";
import Contact from "@/pages/contact";
import Careers from "@/pages/careers";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/services/custom-software" component={CustomSoftware} />
      <Route path="/services/cloud-migration" component={CloudMigration} />
      <Route path="/services/quality-assurance" component={QualityAssurance} />
      <Route path="/about" component={About} />
      <Route path="/portfolio" component={Portfolio} />
      <Route path="/careers" component={Careers} />
      <Route path="/contact" component={Contact} />
      <Route component={NotFound} />
    </Switch>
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
