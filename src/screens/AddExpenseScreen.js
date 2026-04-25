import React, { useMemo, useState } from 'react';
import { KeyboardAvoidingView, Platform, StyleSheet, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { Button, Menu, Text, TextInput } from 'react-native-paper';
import { addExpense } from '../store/slices/expensesSlice';

export default function AddExpenseScreen() {
  const dispatch = useDispatch();
  const categories = useSelector((state) => state.categories.items);
  const baseCurrency = useSelector((state) => state.settings.baseCurrency);

  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState(categories[0] || 'Food');
  const [menuVisible, setMenuVisible] = useState(false);
  const [message, setMessage] = useState('');

  const isValid = useMemo(() => title.trim() && Number(amount) > 0, [title, amount]);

  const submitExpense = () => {
    if (!isValid) {
      setMessage('Please provide a valid title and amount.');
      return;
    }

    dispatch(
      addExpense({
        title: title.trim(),
        amount: Number(amount),
        category,
        currency: baseCurrency,
        date: new Date().toISOString(),
      })
    );

    setTitle('');
    setAmount('');
    setCategory(categories[0] || 'Food');
    setMessage('Expense saved successfully.');
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <Text variant="headlineSmall" style={styles.title}>Add Expense</Text>

      <TextInput
        mode="outlined"
        label="Expense Title"
        value={title}
        onChangeText={setTitle}
        style={styles.input}
      />

      <TextInput
        mode="outlined"
        label={`Amount (${baseCurrency})`}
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
            onPress={() => {
              setCategory(item);
              setMenuVisible(false);
            }}
            title={item}
          />
        ))}
      </Menu>

      <View style={styles.submitWrap}>
        <Button mode="contained" onPress={submitExpense}>
          Save Expense
        </Button>
      </View>

      {!!message && <Text style={styles.message}>{message}</Text>}
    </KeyboardAvoidingView>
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
    marginBottom: 6,
  },
  input: {
    backgroundColor: 'transparent',
  },
  submitWrap: {
    marginTop: 10,
  },
  message: {
    marginTop: 12,
    opacity: 0.8,
  },
});
