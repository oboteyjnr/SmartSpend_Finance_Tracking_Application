import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import EditExpenseScreen from '../screens/EditExpenseScreen';
import ExpensesScreen from '../screens/ExpensesScreen';

const Stack = createNativeStackNavigator();

export default function ExpensesStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="All Expenses" component={ExpensesScreen} options={{ headerTitleAlign: 'center' }} />
      <Stack.Screen name="Edit Expense" component={EditExpenseScreen} options={{ headerTitleAlign: 'center' }} />
    </Stack.Navigator>
  );
}
