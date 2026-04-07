import { useTransactions } from "@/context/TransactionContext";
import { formatCurrency } from "@/utils/finance";
import { PREVIOUS_MONTH_TOTALS } from "@/data/mockData";
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";

const SummaryCards = () => {
  const { totalIncome, totalExpenses, balance } = useTransactions();

  const balanceChange = balance - PREVIOUS_MONTH_TOTALS.balance;
  const balancePercent = (
    (balanceChange / PREVIOUS_MONTH_TOTALS.balance) *
    100
  ).toFixed(1);
  const incomeChange = (
    ((totalIncome - PREVIOUS_MONTH_TOTALS.income) /
      PREVIOUS_MONTH_TOTALS.income) *
    100
  ).toFixed(1);
  const expenseChange = (
    ((totalExpenses - PREVIOUS_MONTH_TOTALS.expenses) /
      PREVIOUS_MONTH_TOTALS.expenses) *
    100
  ).toFixed(1);

  const cards = [
    {
      label: "Total Balance",
      value: formatCurrency(balance),
      change: `${Number(balancePercent) >= 0 ? "+" : ""}${balancePercent}%`,
      positive: Number(balancePercent) >= 0,
      icon: DollarSign,
      accent: "bg-primary/10 text-primary",
    },
    {
      label: "Total Income",
      value: formatCurrency(totalIncome),
      change: `${Number(incomeChange) >= 0 ? "+" : ""}${incomeChange}%`,
      positive: Number(incomeChange) >= 0,
      icon: TrendingUp,
      accent: "bg-income/10 text-income",
    },
    {
      label: "Total Expenses",
      value: formatCurrency(totalExpenses),
      change: `${Number(expenseChange) >= 0 ? "+" : ""}${expenseChange}%`,
      positive: Number(expenseChange) <= 0,
      icon: TrendingDown,
      accent: "bg-expense/10 text-expense",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      {cards.map((card) => (
        <div
          key={card.label}
          className="glass-card rounded-xl p-5 transition-all hover:shadow-md"
        >
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-muted-foreground">
              {card.label}
            </span>
            <div className={`rounded-lg p-2 ${card.accent}`}>
              <card.icon className="h-4 w-4" />
            </div>
          </div>
          <p className="mt-2 text-2xl font-bold tracking-tight">{card.value}</p>
          <div className="mt-1 flex items-center gap-1 text-sm">
            {card.positive ? (
              <ArrowUpRight className="h-3.5 w-3.5 text-income" />
            ) : (
              <ArrowDownRight className="h-3.5 w-3.5 text-expense" />
            )}
            <span className={card.positive ? "text-income" : "text-expense"}>
              {card.change}
            </span>
            <span className="text-muted-foreground">vs last month</span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default SummaryCards;
