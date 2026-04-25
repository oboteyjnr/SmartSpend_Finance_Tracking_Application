import React, { useMemo } from 'react';
import { SectionList, StyleSheet, View } from 'react-native';
import { useSelector } from 'react-redux';
import { Text } from 'react-native-paper';
import CategoryHeader from '../components/CategoryHeader';
import ExpenseCard from '../components/ExpenseCard';
import { calculateTotal, formatMoney, groupByCategory } from '../utils/expenseUtils';

export default function CategoriesScreen() {
  const expenses = useSelector((state) => state.expenses.items);
  const baseCurrency = useSelector((state) => state.settings.baseCurrency);

  const sections = useMemo(() => {
    const grouped = groupByCategory(expenses);

    return Object.keys(grouped).map((category) => ({
      title: category,
      data: grouped[category],
      total: calculateTotal(grouped[category]),
    }));
  }, [expenses]);

  return (
    <View style={styles.container}>
      <Text variant="headlineSmall" style={styles.title}>Categories</Text>

      <SectionList
        sections={sections}
        keyExtractor={(item) => item.id}
        renderSectionHeader={({ section }) => (
          <CategoryHeader
            title={section.title}
            total={formatMoney(section.total, baseCurrency)}
          />
        )}
        renderItem={({ item }) => <ExpenseCard expense={item} />}
        ListEmptyComponent={<Text variant="bodyMedium">No categorized expenses available.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 14,
  },
  title: {
    marginBottom: 8,
    fontWeight: '700',
  },
});
