export function calculateTotal(expenses) {
  return expenses.reduce((sum, expense) => sum + Number(expense.amount || 0), 0);
}

export function groupByCategory(expenses) {
  return expenses.reduce((acc, expense) => {
    if (!acc[expense.category]) {
      acc[expense.category] = [];
    }
    acc[expense.category].push(expense);
    return acc;
  }, {});
}

export function categoryTotals(expenses) {
  return Object.entries(groupByCategory(expenses)).map(([category, list]) => ({
    category,
    total: calculateTotal(list),
  }));
}

export function formatMoney(amount, currency = 'USD') {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    maximumFractionDigits: 2,
  }).format(Number(amount || 0));
}

export function getOverspentCategories(categorySummary, categoryBudgets = {}) {
  return categorySummary
    .map((item) => {
      const budget = Number(categoryBudgets[item.category] || 0);
      return {
        ...item,
        budget,
        overspentBy: item.total - budget,
      };
    })
    .filter((item) => item.budget > 0 && item.total > item.budget)
    .sort((a, b) => b.overspentBy - a.overspentBy);
}
