import React, { useMemo, useRef } from 'react';
import { Animated, PanResponder, Pressable, StyleSheet, View } from 'react-native';
import { Button } from 'react-native-paper';
import ExpenseCard from './ExpenseCard';

const SWIPE_LIMIT = -120;

export default function SwipeableExpenseItem({ expense, onDelete, onPress }) {
  const translateX = useRef(new Animated.Value(0)).current;

  const resetPosition = () => {
    Animated.spring(translateX, {
      toValue: 0,
      useNativeDriver: true,
    }).start();
  };

  const triggerDelete = () => {
    Animated.timing(translateX, {
      toValue: -340,
      duration: 170,
      useNativeDriver: true,
    }).start(() => onDelete(expense.id));
  };

  const panResponder = useMemo(
    () =>
      PanResponder.create({
        onMoveShouldSetPanResponder: (_, gestureState) => Math.abs(gestureState.dx) > 8,
        onPanResponderMove: (_, gestureState) => {
          if (gestureState.dx < 0) {
            translateX.setValue(Math.max(gestureState.dx, -160));
          }
        },
        onPanResponderRelease: (_, gestureState) => {
          if (gestureState.dx < SWIPE_LIMIT) {
            triggerDelete();
          } else {
            resetPosition();
          }
        },
      }),
    [expense.id, onDelete, translateX]
  );

  return (
    <View style={styles.container}>
      <View style={styles.deleteBackdrop}>
        <Button mode="contained-tonal" icon="delete" onPress={() => onDelete(expense.id)}>
          Delete
        </Button>
      </View>
      <Animated.View
        style={[styles.swipeSurface, { transform: [{ translateX }] }]}
        {...panResponder.panHandlers}
      >
        <Pressable onPress={onPress}>
          <ExpenseCard expense={expense} />
        </Pressable>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 2,
  },
  deleteBackdrop: {
    position: 'absolute',
    right: 0,
    top: 6,
    bottom: 6,
    justifyContent: 'center',
    alignItems: 'flex-end',
    width: 100,
  },
  swipeSurface: {
    zIndex: 1,
  },
});
