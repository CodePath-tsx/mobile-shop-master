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

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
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
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
