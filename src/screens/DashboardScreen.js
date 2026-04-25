import React, { useEffect, useMemo, useState } from 'react';
import { FlatList, RefreshControl, ScrollView, StyleSheet, View } from 'react-native';
import { useSelector } from 'react-redux';
import { Text } from 'react-native-paper';
import AnimatedChart from '../components/AnimatedChart';
import ExpenseCard from '../components/ExpenseCard';
import SummaryCard from '../components/SummaryCard';
import { fetchExchangeRate } from '../services/currencyService';
import { calculateTotal, categoryTotals, formatMoney, getOverspentCategories } from '../utils/expenseUtils';

export default function DashboardScreen() {
  const expenses = useSelector((state) => state.expenses.items);
  const settings = useSelector((state) => state.settings);
  const [rateInfo, setRateInfo] = useState({ rate: 1, date: null, loading: false, error: '' });

  const totalSpending = useMemo(() => calculateTotal(expenses), [expenses]);
  const categories = useMemo(() => categoryTotals(expenses), [expenses]);
  const overspent = useMemo(
    () => getOverspentCategories(categories, settings.categoryBudgets),
    [categories, settings.categoryBudgets]
  );
  const recentTransactions = useMemo(() => expenses.slice(0, 5), [expenses]);
  const converted = totalSpending * (rateInfo.rate || 1);

  const loadRates = async () => {
    try {
      setRateInfo((prev) => ({ ...prev, loading: true, error: '' }));
      const response = await fetchExchangeRate(settings.baseCurrency, settings.preferredCurrency);
      setRateInfo({ ...response, loading: false, error: '' });
    } catch (error) {
      setRateInfo((prev) => ({ ...prev, loading: false, error: error.message }));
    }
  };

  useEffect(() => {
    loadRates();
  }, [settings.baseCurrency, settings.preferredCurrency]);

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      refreshControl={<RefreshControl refreshing={rateInfo.loading} onRefresh={loadRates} />}
    >
      <Text variant="headlineMedium" style={styles.heading}>Spending Dashboard</Text>
      <View style={styles.summaryRow}>
        <SummaryCard
          label="Total Spending"
          value={formatMoney(totalSpending, settings.baseCurrency)}
          hint="Current period"
        />
        <SummaryCard
          label="Converted"
          value={formatMoney(converted, settings.preferredCurrency)}
          hint={rateInfo.date ? `Rate date: ${rateInfo.date}` : 'Awaiting rate data'}
        />
      </View>

      {!!rateInfo.error && (
        <Text variant="bodySmall" style={styles.errorText}>{rateInfo.error}</Text>
      )}

      {overspent.length > 0 && (
        <View style={styles.alertBox}>
          <Text variant="titleMedium" style={styles.alertTitle}>Budget Alerts</Text>
          {overspent.map((item) => (
            <Text key={item.category} variant="bodyMedium" style={styles.alertLine}>
              {item.category}: {formatMoney(item.total, settings.baseCurrency)} spent vs {formatMoney(item.budget, settings.baseCurrency)} budget
            </Text>
          ))}
        </View>
      )}

      <AnimatedChart data={categories} currency={settings.baseCurrency} />

      <View style={styles.recentHeader}>
        <Text variant="titleLarge">Recent Transactions</Text>
      </View>

      <FlatList
        data={recentTransactions}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <ExpenseCard expense={item} />}
        scrollEnabled={false}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  content: {
    padding: 14,
    paddingBottom: 24,
  },
  heading: {
    fontWeight: '800',
    marginBottom: 12,
  },
  summaryRow: {
    flexDirection: 'row',
    gap: 10,
    flexWrap: 'wrap',
  },
  errorText: {
    marginTop: 8,
    color: '#dc2626',
  },
  alertBox: {
    marginTop: 10,
    borderRadius: 14,
    padding: 12,
    backgroundColor: '#fee2e2',
    borderWidth: 1,
    borderColor: '#fecaca',
  },
  alertTitle: {
    fontWeight: '700',
    color: '#991b1b',
    marginBottom: 4,
  },
  alertLine: {
    color: '#7f1d1d',
    marginTop: 2,
  },
  recentHeader: {
    marginTop: 14,
    marginBottom: 8,
  },
});
