import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Create from "./pages/Create";
import Dashboard from "./pages/Dashboard";
import Editor from "./pages/Editor";
import Landing from "./pages/Landing";
import Present from "./pages/Present";
import { DeckProvider } from "./store/decks";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Landing} />
      <Route path="/app" component={Dashboard} />
      <Route path="/create" component={Create} />
      <Route path="/editor/:id" component={Editor} />
      <Route path="/present/:id" component={Present} />
      <Route path="/404" component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <DeckProvider>
          <TooltipProvider>
            <Toaster theme="dark" position="bottom-right" richColors={false} />
            <Router />
          </TooltipProvider>
        </DeckProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
