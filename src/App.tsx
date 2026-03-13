import { useState, useEffect } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AppLayout } from "@/components/AppLayout";
import Dashboard from "@/pages/Dashboard";
import POS from "@/pages/POS";
import Products from "@/pages/Products";
import Revenue from "@/pages/Revenue";
import SpareParts from "@/pages/SpareParts";
import Repairs from "@/pages/Repairs";
import Flash from "@/pages/Flash";
import Returns from "@/pages/Returns";
import Invoices from "@/pages/Invoices";
import Stock from "@/pages/Stock";
import Settings from "@/pages/Settings";
import NotFound from "@/pages/NotFound";
import FirstLaunchSetup from "@/components/FirstLaunchSetup";
import { isFirstLaunch, markSetupDone, useStore } from "@/lib/store";

const queryClient = new QueryClient();

function AppContent() {
  const [showSetup, setShowSetup] = useState(false);
  const store = useStore();

  useEffect(() => {
    if (isFirstLaunch()) {
      setShowSetup(true);
    }
  }, []);

  const handleSetupComplete = (data?: any) => {
    if (data) {
      store.bulkImport(data);
    }
    markSetupDone();
    setShowSetup(false);
  };

  return (
    <>
      <FirstLaunchSetup open={showSetup} onComplete={handleSetupComplete} />
      <BrowserRouter>
        <Routes>
          <Route element={<AppLayout />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/pos" element={<POS />} />
            <Route path="/products" element={<Products />} />
            <Route path="/revenue" element={<Revenue />} />
            <Route path="/spare-parts" element={<SpareParts />} />
            <Route path="/repairs" element={<Repairs />} />
            <Route path="/flash" element={<Flash />} />
            <Route path="/returns" element={<Returns />} />
            <Route path="/invoices" element={<Invoices />} />
            <Route path="/stock" element={<Stock />} />
            <Route path="/settings" element={<Settings />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <AppContent />
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
