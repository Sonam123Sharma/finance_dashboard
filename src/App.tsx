import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { RoleProvider } from "@/context/RoleContext";
import { TransactionProvider } from "@/context/TransactionContext";
import Index from "./pages/Index.tsx";

const App = () => (
  <TooltipProvider>
    <RoleProvider>
      <TransactionProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="*" element={<Index />} />
          </Routes>
        </BrowserRouter>
      </TransactionProvider>
    </RoleProvider>
  </TooltipProvider>
);

export default App;
