import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Card, Text } from 'react-native-paper';

export default function SummaryCard({ label, value, hint }) {
  return (
    <Card style={styles.card} mode="elevated">
      <Card.Content>
        <Text variant="titleMedium">{label}</Text>
        <Text variant="headlineSmall" style={styles.value}>{value}</Text>
        {!!hint && (
          <View style={styles.hintWrap}>
            <Text variant="bodySmall" style={styles.hint}>{hint}</Text>
          </View>
        )}
      </Card.Content>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    borderRadius: 16,
    minWidth: 150,
  },
  value: {
    marginTop: 8,
    fontWeight: '700',
  },
  hintWrap: {
    marginTop: 10,
  },
  hint: {
    opacity: 0.75,
  },
});
