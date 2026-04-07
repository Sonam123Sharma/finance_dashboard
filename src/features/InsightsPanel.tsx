import { useTransactions } from "@/context/TransactionContext";
import { getHighestSpendingCategory } from "@/utils/finance";
import { formatCurrency } from "@/utils/finance";
import { PREVIOUS_MONTH_TOTALS } from "@/data/mockData";
import { Lightbulb, TrendingDown, TrendingUp } from "lucide-react";
import { useMemo } from "react";

const InsightsPanel = () => {
  const { transactions, totalIncome, totalExpenses } = useTransactions();

  const highest = useMemo(
    () => getHighestSpendingCategory(transactions),
    [transactions],
  );
  const savingsRate =
    totalIncome > 0
      ? (((totalIncome - totalExpenses) / totalIncome) * 100).toFixed(1)
      : "0";
  const expenseChange = (
    ((totalExpenses - PREVIOUS_MONTH_TOTALS.expenses) /
      PREVIOUS_MONTH_TOTALS.expenses) *
    100
  ).toFixed(1);

  const insights = [
    {
      icon: TrendingDown,
      title: "Top Spending Category",
      description: highest
        ? `${highest.category} at ${formatCurrency(highest.total)}`
        : "No expenses yet",
      color: "text-expense",
    },
    {
      icon: Lightbulb,
      title: "Savings Rate",
      description: `You're saving ${savingsRate}% of your income this month`,
      color: "text-primary",
    },
    {
      icon: Number(expenseChange) > 0 ? TrendingUp : TrendingDown,
      title: "Monthly Comparison",
      description: `Spending is ${Number(expenseChange) > 0 ? "up" : "down"} ${Math.abs(Number(expenseChange))}% vs last month`,
      color: Number(expenseChange) > 0 ? "text-expense" : "text-income",
    },
  ];

  return (
    <div className="glass-card rounded-xl p-5">
      <h3 className="mb-4 text-base font-semibold">Insights</h3>
      <div className="space-y-4">
        {insights.map((insight) => (
          <div key={insight.title} className="flex items-start gap-3">
            <div className={`mt-0.5 ${insight.color}`}>
              <insight.icon className="h-4 w-4" />
            </div>
            <div>
              <p className="text-sm font-medium">{insight.title}</p>
              <p className="text-xs text-muted-foreground">
                {insight.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default InsightsPanel;
