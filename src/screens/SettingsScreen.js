import React, { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { Button, Divider, Switch, Text, TextInput } from 'react-native-paper';
import {
  setBaseCurrency,
  setCategoryBudget,
  setPreferredCurrency,
  setReminderEnabled,
  setReminderId,
  setReminderTime,
  toggleTheme,
} from '../store/slices/settingsSlice';
import {
  cancelDailyReminder,
  requestNotificationPermission,
  scheduleDailyReminder,
} from '../services/notificationService';

const CURRENCIES = ['USD', 'EUR', 'GBP', 'NGN', 'JPY'];
const REMINDER_SLOTS = [
  { label: '7:30 PM', hour: 19, minute: 30 },
  { label: '8:00 PM', hour: 20, minute: 0 },
  { label: '9:00 PM', hour: 21, minute: 0 },
];

export default function SettingsScreen() {
  const dispatch = useDispatch();
  const settings = useSelector((state) => state.settings);
  const categories = useSelector((state) => state.categories.items);
  const [selectedCategory, setSelectedCategory] = useState(categories[0] || 'Food');
  const [budgetValue, setBudgetValue] = useState('');
  const [statusMessage, setStatusMessage] = useState('');

  const selectedBudget = useMemo(
    () => String(settings.categoryBudgets[selectedCategory] ?? ''),
    [settings.categoryBudgets, selectedCategory]
  );

  const upsertBudget = () => {
    if (!selectedCategory || Number(budgetValue) < 0) {
      setStatusMessage('Enter a valid budget amount.');
      return;
    }

    dispatch(setCategoryBudget({ category: selectedCategory, amount: Number(budgetValue) }));
    setStatusMessage(`Budget updated for ${selectedCategory}.`);
    setBudgetValue('');
  };

  const toggleReminder = async (enabled) => {
    try {
      if (enabled) {
        const granted = await requestNotificationPermission();
        if (!granted) {
          setStatusMessage('Notification permission was not granted.');
          dispatch(setReminderEnabled(false));
          return;
        }

        const id = await scheduleDailyReminder(settings.reminderHour, settings.reminderMinute);
        dispatch(setReminderEnabled(true));
        dispatch(setReminderId(id));
        setStatusMessage('Daily reminder scheduled successfully.');
        return;
      }

      await cancelDailyReminder();
      dispatch(setReminderEnabled(false));
      dispatch(setReminderId(null));
      setStatusMessage('Daily reminder has been disabled.');
    } catch (error) {
      dispatch(setReminderEnabled(false));
      dispatch(setReminderId(null));
      setStatusMessage(`Reminder setup failed: ${error.message}`);
    }
  };

  const applyReminderSlot = async (slot) => {
    try {
      dispatch(setReminderTime({ hour: slot.hour, minute: slot.minute }));

      if (settings.reminderEnabled) {
        const id = await scheduleDailyReminder(slot.hour, slot.minute);
        dispatch(setReminderId(id));
      }

      setStatusMessage(`Reminder time set to ${slot.label}.`);
    } catch (error) {
      setStatusMessage(`Could not set reminder time: ${error.message}`);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text variant="headlineSmall" style={styles.heading}>Settings</Text>

      <View style={styles.row}>
        <Text variant="titleMedium">Dark Mode</Text>
        <Switch value={settings.theme === 'dark'} onValueChange={() => dispatch(toggleTheme())} />
      </View>

      <View style={styles.row}>
        <Text variant="titleMedium">Daily Expense Reminder</Text>
        <Switch value={settings.reminderEnabled} onValueChange={toggleReminder} />
      </View>

      <View style={styles.optionsRow}>
        {REMINDER_SLOTS.map((slot) => {
          const active = settings.reminderHour === slot.hour && settings.reminderMinute === slot.minute;

          return (
            <Button
              key={slot.label}
              mode={active ? 'contained' : 'outlined'}
              onPress={() => applyReminderSlot(slot)}
              style={styles.optionButton}
            >
              {slot.label}
            </Button>
          );
        })}
      </View>

      <Divider style={styles.divider} />

      <Text variant="titleMedium" style={styles.sectionLabel}>Base Currency</Text>
      <View style={styles.optionsRow}>
        {CURRENCIES.map((currency) => (
          <Button
            key={`base-${currency}`}
            mode={settings.baseCurrency === currency ? 'contained' : 'outlined'}
            onPress={() => dispatch(setBaseCurrency(currency))}
            style={styles.optionButton}
          >
            {currency}
          </Button>
        ))}
      </View>

      <Text variant="titleMedium" style={styles.sectionLabel}>Preferred Currency</Text>
      <View style={styles.optionsRow}>
        {CURRENCIES.map((currency) => (
          <Button
            key={`preferred-${currency}`}
            mode={settings.preferredCurrency === currency ? 'contained' : 'outlined'}
            onPress={() => dispatch(setPreferredCurrency(currency))}
            style={styles.optionButton}
          >
            {currency}
          </Button>
        ))}
      </View>

      <Divider style={styles.divider} />

      <Text variant="titleMedium" style={styles.sectionLabel}>Category Budgets</Text>
      <View style={styles.optionsRow}>
        {categories.map((category) => (
          <Button
            key={`category-${category}`}
            mode={selectedCategory === category ? 'contained' : 'outlined'}
            onPress={() => {
              setSelectedCategory(category);
              setBudgetValue('');
            }}
            style={styles.optionButton}
          >
            {category}
          </Button>
        ))}
      </View>

      <Text variant="bodyMedium" style={styles.budgetHint}>
        Current {selectedCategory} budget: {selectedBudget || '0'} {settings.baseCurrency}
      </Text>

      <TextInput
        mode="outlined"
        label={`Set ${selectedCategory} Budget (${settings.baseCurrency})`}
        keyboardType="decimal-pad"
        value={budgetValue}
        onChangeText={setBudgetValue}
      />

      <Button mode="contained" onPress={upsertBudget}>
        Save Category Budget
      </Button>

      {!!statusMessage && <Text style={styles.statusMessage}>{statusMessage}</Text>}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    gap: 10,
  },
  heading: {
    fontWeight: '700',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  divider: {
    marginVertical: 8,
  },
  sectionLabel: {
    marginTop: 8,
  },
  optionsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  optionButton: {
    marginBottom: 8,
  },
  budgetHint: {
    opacity: 0.8,
    marginBottom: 2,
  },
  statusMessage: {
    opacity: 0.85,
    marginTop: 4,
  },
});
