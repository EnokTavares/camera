import React from 'react';
import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AppProvider, useAppContext } from "@/contexts/AppContext";
import { AppShell } from "@/components/layout/AppShell";
import NotFound from "@/pages/not-found";

// Pages
import Login from "@/pages/Login";
import Dashboard from "@/pages/Dashboard";
import Cameras from "@/pages/Cameras";
import Playback from "@/pages/Playback";
import Events from "@/pages/Events";
import Alarms from "@/pages/Alarms";
import Devices from "@/pages/Devices";
import Investigation from "@/pages/Investigation";
import Export from "@/pages/Export";
import MapPage from "@/pages/Map";
import Reports from "@/pages/Reports";
import Users from "@/pages/Users";
import Servers from "@/pages/Servers";
import Storage from "@/pages/Storage";
import Settings from "@/pages/Settings";

const queryClient = new QueryClient();

function Router() {
  const { isAuthenticated } = useAppContext();

  return (
    <Switch>
      <Route path="/login" component={Login} />
      
      {/* Protected Routes */}
      <Route path="*">
        {!isAuthenticated ? (
          <Login /> 
        ) : (
          <AppShell>
            <Switch>
              <Route path="/" component={Dashboard} />
              <Route path="/dashboard" component={Dashboard} />
              <Route path="/cameras" component={Cameras} />
              <Route path="/playback" component={Playback} />
              <Route path="/events" component={Events} />
              <Route path="/alarms" component={Alarms} />
              <Route path="/devices" component={Devices} />
              
              <Route path="/investigation" component={Investigation} />
              <Route path="/export" component={Export} />
              <Route path="/map" component={MapPage} />
              <Route path="/reports" component={Reports} />
              
              <Route path="/servers" component={Servers} />
              <Route path="/storage" component={Storage} />
              <Route path="/users" component={Users} />
              <Route path="/settings" component={Settings} />
              
              <Route component={NotFound} />
            </Switch>
          </AppShell>
        )}
      </Route>
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <AppProvider>
          <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
            <Router />
          </WouterRouter>
        </AppProvider>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;