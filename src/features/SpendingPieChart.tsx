import { useTransactions } from "@/context/TransactionContext";
import { getSpendingByCategory } from "@/utils/finance";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { formatCurrency } from "@/utils/finance";
import { CATEGORY_COLORS, Category } from "@/data/mockData";
import { useMemo } from "react";

const SpendingPieChart = () => {
  const { transactions } = useTransactions();
  const data = useMemo(
    () => getSpendingByCategory(transactions),
    [transactions],
  );

  return (
    <div className="glass-card rounded-xl p-5">
      <h3 className="mb-4 text-base font-semibold">Spending by Category</h3>
      <div className="flex flex-col items-center gap-4 lg:flex-row">
        <div className="h-[220px] w-[220px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={90}
                paddingAngle={3}
                dataKey="total"
                nameKey="category"
                strokeWidth={0}
              >
                {data.map((entry) => (
                  <Cell
                    key={entry.category}
                    fill={CATEGORY_COLORS[entry.category as Category]}
                  />
                ))}
              </Pie>
              <Tooltip
                formatter={(value: number) => formatCurrency(value)}
                contentStyle={{
                  backgroundColor: "hsl(0, 0%, 100%)",
                  border: "1px solid hsl(220, 13%, 91%)",
                  borderRadius: "8px",
                  fontSize: "13px",
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="flex flex-col gap-2">
          {data.map((entry) => (
            <div
              key={entry.category}
              className="flex items-center gap-2 text-sm"
            >
              <div
                className="h-3 w-3 rounded-full"
                style={{
                  backgroundColor: CATEGORY_COLORS[entry.category as Category],
                }}
              />
              <span className="text-muted-foreground">{entry.category}</span>
              <span className="ml-auto font-medium">
                {formatCurrency(entry.total)}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SpendingPieChart;
