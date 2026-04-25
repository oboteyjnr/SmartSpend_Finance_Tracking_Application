import React, { useEffect, useMemo, useRef } from 'react';
import { Animated, StyleSheet, View } from 'react-native';
import { Text } from 'react-native-paper';
import { formatMoney } from '../utils/expenseUtils';

const CHART_HEIGHT = 160;

export default function AnimatedChart({ data, currency }) {
  const maxValue = useMemo(() => Math.max(...data.map((item) => item.total), 1), [data]);
  const bars = useRef(data.map(() => new Animated.Value(0))).current;

  useEffect(() => {
    bars.forEach((bar, index) => {
      Animated.timing(bar, {
        toValue: data[index]?.total || 0,
        duration: 650,
        useNativeDriver: false,
      }).start();
    });
  }, [bars, data]);

  return (
    <View style={styles.wrapper}>
      <Text variant="titleMedium" style={styles.title}>Category Breakdown</Text>
      <View style={styles.chartRow}>
        {data.map((item, index) => {
          const animatedHeight = bars[index].interpolate({
            inputRange: [0, maxValue],
            outputRange: [8, CHART_HEIGHT],
            extrapolate: 'clamp',
          });

          return (
            <View key={item.category} style={styles.column}>
              <Animated.View style={[styles.bar, { height: animatedHeight }]} />
              <Text variant="labelSmall" numberOfLines={1} style={styles.label}>{item.category}</Text>
              <Text variant="labelSmall" style={styles.value}>{formatMoney(item.total, currency)}</Text>
            </View>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginTop: 14,
    borderRadius: 20,
    padding: 14,
    backgroundColor: 'rgba(14, 116, 144, 0.08)',
  },
  title: {
    fontWeight: '700',
    marginBottom: 12,
  },
  chartRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    minHeight: CHART_HEIGHT + 40,
  },
  column: {
    flex: 1,
    alignItems: 'center',
    marginHorizontal: 4,
  },
  bar: {
    width: '75%',
    borderRadius: 10,
    backgroundColor: '#0f766e',
  },
  label: {
    marginTop: 8,
    opacity: 0.8,
  },
  value: {
    marginTop: 2,
    fontSize: 10,
    opacity: 0.75,
  },
});
