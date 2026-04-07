export type TransactionType = "income" | "expense";
export type Category =
  | "Shopping"
  | "Bills"
  | "Food"
  | "Transport"
  | "Entertainment"
  | "Salary"
  | "Freelance"
  | "Investment";

export interface Transaction {
  id: string;
  description: string;
  amount: number;
  type: TransactionType;
  category: Category;
  date: string;
}

export const CATEGORIES: Category[] = [
  "Shopping",
  "Bills",
  "Food",
  "Transport",
  "Entertainment",
  "Salary",
  "Freelance",
  "Investment",
];

export const CATEGORY_COLORS: Record<Category, string> = {
  Shopping: "#2563eb",
  Bills: "#ef4444",
  Food: "#f59e0b",
  Transport: "#a855f7",
  Entertainment: "#22c55e",
  Salary: "#22c55e",
  Freelance: "#0ea5e9",
  Investment: "#8b5cf6",
};

export const mockTransactions: Transaction[] = [
  {
    id: "1",
    description: "Monthly Salary",
    amount: 5200,
    type: "income",
    category: "Salary",
    date: "2026-03-01",
  },
  {
    id: "2",
    description: "Freelance Project",
    amount: 1500,
    type: "income",
    category: "Freelance",
    date: "2026-03-05",
  },
  {
    id: "3",
    description: "Grocery Store",
    amount: 85.5,
    type: "expense",
    category: "Food",
    date: "2026-03-03",
  },
  {
    id: "4",
    description: "Electric Bill",
    amount: 120,
    type: "expense",
    category: "Bills",
    date: "2026-03-04",
  },
  {
    id: "5",
    description: "Amazon Purchase",
    amount: 250,
    type: "expense",
    category: "Shopping",
    date: "2026-03-06",
  },
  {
    id: "6",
    description: "Uber Rides",
    amount: 45,
    type: "expense",
    category: "Transport",
    date: "2026-03-07",
  },
  {
    id: "7",
    description: "Netflix Subscription",
    amount: 15.99,
    type: "expense",
    category: "Entertainment",
    date: "2026-03-08",
  },
  {
    id: "8",
    description: "Restaurant Dinner",
    amount: 62,
    type: "expense",
    category: "Food",
    date: "2026-03-10",
  },
  {
    id: "9",
    description: "Stock Dividend",
    amount: 340,
    type: "income",
    category: "Investment",
    date: "2026-03-12",
  },
  {
    id: "10",
    description: "Phone Bill",
    amount: 55,
    type: "expense",
    category: "Bills",
    date: "2026-03-14",
  },
  {
    id: "11",
    description: "Gas Station",
    amount: 40,
    type: "expense",
    category: "Transport",
    date: "2026-03-15",
  },
  {
    id: "12",
    description: "Online Course",
    amount: 29.99,
    type: "expense",
    category: "Shopping",
    date: "2026-03-17",
  },
  {
    id: "13",
    description: "Coffee Shops",
    amount: 24.5,
    type: "expense",
    category: "Food",
    date: "2026-03-20",
  },
  {
    id: "14",
    description: "Freelance Bonus",
    amount: 800,
    type: "income",
    category: "Freelance",
    date: "2026-03-22",
  },
  {
    id: "15",
    description: "Movie Tickets",
    amount: 32,
    type: "expense",
    category: "Entertainment",
    date: "2026-03-25",
  },
];

export const PREVIOUS_MONTH_TOTALS = {
  income: 6800,
  expenses: 950,
  balance: 5850,
};
