import SummaryCards from "@/features/SummaryCards";
import BalanceChart from "@/features/BalanceChart";
import SpendingPieChart from "@/features/SpendingPieChart";
import TransactionTable from "@/features/TransactionTable";
import InsightsPanel from "@/features/InsightsPanel";
import RoleToggle from "@/features/RoleToggle";
import AddTransactionDialog from "@/features/AddTransactionDialog";
import { LayoutDashboard } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-10 border-b border-border bg-card/80 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
          <div className="flex items-center gap-2">
            <LayoutDashboard className="h-5 w-5 text-primary" />
            <h1 className="text-lg font-bold">Finance Dashboard</h1>
          </div>
          <div className="flex items-center gap-3">
            <AddTransactionDialog />
            <RoleToggle />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6">
        <SummaryCards />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <BalanceChart />
          </div>
          <div className="flex flex-col gap-6">
            <SpendingPieChart />
            <InsightsPanel />
          </div>
        </div>

        <TransactionTable />
      </main>
    </div>
  );
};

export default Index;
