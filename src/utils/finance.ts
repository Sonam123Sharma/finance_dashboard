import { Transaction, Category } from '@/data/mockData';

export const formatCurrency = (amount: number): string =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);

export const getSpendingByCategory = (transactions: Transaction[]): { category: Category; total: number }[] => {
  const map = new Map<Category, number>();
  transactions
    .filter(t => t.type === 'expense')
    .forEach(t => map.set(t.category, (map.get(t.category) || 0) + t.amount));
  return Array.from(map.entries())
    .map(([category, total]) => ({ category, total }))
    .sort((a, b) => b.total - a.total);
};

export const getHighestSpendingCategory = (transactions: Transaction[]) => {
  const spending = getSpendingByCategory(transactions);
  return spending.length > 0 ? spending[0] : null;
};

export const getBalanceOverTime = (transactions: Transaction[]) => {
  const sorted = [...transactions].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  let running = 0;
  return sorted.map(t => {
    running += t.type === 'income' ? t.amount : -t.amount;
    return { date: t.date, balance: running, description: t.description };
  });
};
