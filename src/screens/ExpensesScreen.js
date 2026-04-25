import React, { useMemo, useState } from 'react';
import { FlatList, ScrollView, StyleSheet, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { Chip, Text } from 'react-native-paper';
import SwipeableExpenseItem from '../components/SwipeableExpenseItem';
import { deleteExpense } from '../store/slices/expensesSlice';

export default function ExpensesScreen({ navigation }) {
  const dispatch = useDispatch();
  const expenses = useSelector((state) => state.expenses.items);
  const categories = useSelector((state) => state.categories.items);
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredExpenses = useMemo(() => {
    if (selectedCategory === 'All') {
      return expenses;
    }
    return expenses.filter((item) => item.category === selectedCategory);
  }, [expenses, selectedCategory]);

  return (
    <View style={styles.screen}>
      <Text variant="headlineSmall" style={styles.heading}>Expenses</Text>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterRow}>
        {['All', ...categories].map((category) => (
          <Chip
            key={category}
            selected={selectedCategory === category}
            onPress={() => setSelectedCategory(category)}
            style={styles.filterChip}
          >
            {category}
          </Chip>
        ))}
      </ScrollView>

      <FlatList
        data={filteredExpenses}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <SwipeableExpenseItem
            expense={item}
            onDelete={(id) => dispatch(deleteExpense(id))}
            onPress={() => navigation.navigate('Edit Expense', { expenseId: item.id })}
          />
        )}
        contentContainerStyle={styles.listContainer}
        ListEmptyComponent={<Text variant="bodyMedium">No expenses for this filter yet.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    padding: 14,
  },
  heading: {
    marginBottom: 10,
    fontWeight: '700',
  },
  filterRow: {
    gap: 8,
    paddingBottom: 10,
  },
  filterChip: {
    marginRight: 6,
  },
  listContainer: {
    paddingBottom: 16,
  },
});
