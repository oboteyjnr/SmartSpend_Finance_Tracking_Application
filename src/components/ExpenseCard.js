import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Card, Chip, Text } from 'react-native-paper';
import { formatMoney } from '../utils/expenseUtils';

export default function ExpenseCard({ expense }) {
  return (
    <Card style={styles.card} mode="contained">
      <Card.Content style={styles.content}>
        <View>
          <Text variant="titleMedium">{expense.title}</Text>
          <Text variant="bodySmall" style={styles.date}>
            {new Date(expense.date).toLocaleDateString()}
          </Text>
        </View>
        <View style={styles.right}>
          <Text variant="titleMedium" style={styles.amount}>
            {formatMoney(expense.amount, expense.currency || 'USD')}
          </Text>
          <Chip compact>{expense.category}</Chip>
        </View>
      </Card.Content>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: 10,
    borderRadius: 14,
  },
  content: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 10,
  },
  right: {
    alignItems: 'flex-end',
    gap: 6,
  },
  amount: {
    fontWeight: '700',
  },
  date: {
    marginTop: 4,
    opacity: 0.75,
  },
});
