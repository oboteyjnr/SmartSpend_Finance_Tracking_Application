import React, { useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { Button, Menu, Text, TextInput } from 'react-native-paper';
import { editExpense } from '../store/slices/expensesSlice';

export default function EditExpenseScreen({ route, navigation }) {
  const dispatch = useDispatch();
  const categories = useSelector((state) => state.categories.items);
  const expense = useSelector((state) =>
    state.expenses.items.find((item) => item.id === route.params?.expenseId)
  );

  const [title, setTitle] = useState(expense?.title || '');
  const [amount, setAmount] = useState(String(expense?.amount || ''));
  const [category, setCategory] = useState(expense?.category || categories[0] || 'Food');
  const [menuVisible, setMenuVisible] = useState(false);
  const [message, setMessage] = useState('');

  const isValid = useMemo(() => title.trim() && Number(amount) > 0, [title, amount]);

  if (!expense) {
    return (
      <View style={styles.container}>
        <Text variant="titleMedium">Expense not found.</Text>
      </View>
    );
  }

  const saveChanges = () => {
    if (!isValid) {
      setMessage('Please provide valid values.');
      return;
    }

    dispatch(
      editExpense({
        id: expense.id,
        updates: {
          title: title.trim(),
          amount: Number(amount),
          category,
        },
      })
    );

    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <Text variant="headlineSmall" style={styles.title}>Edit Expense</Text>

      <TextInput
        mode="outlined"
        label="Expense Title"
        value={title}
        onChangeText={setTitle}
        style={styles.input}
      />

      <TextInput
        mode="outlined"
        label="Amount"
        keyboardType="decimal-pad"
        value={amount}
        onChangeText={setAmount}
        style={styles.input}
      />

      <Menu
        visible={menuVisible}
        onDismiss={() => setMenuVisible(false)}
        anchor={
          <Button mode="outlined" onPress={() => setMenuVisible(true)}>
            Category: {category}
          </Button>
        }
      >
        {categories.map((item) => (
          <Menu.Item
            key={item}
            title={item}
            onPress={() => {
              setCategory(item);
              setMenuVisible(false);
            }}
          />
        ))}
      </Menu>

      <Button mode="contained" onPress={saveChanges} style={styles.saveButton}>
        Update Expense
      </Button>

      {!!message && <Text style={styles.message}>{message}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    gap: 12,
  },
  title: {
    fontWeight: '700',
  },
  input: {
    backgroundColor: 'transparent',
  },
  saveButton: {
    marginTop: 8,
  },
  message: {
    opacity: 0.8,
  },
});
