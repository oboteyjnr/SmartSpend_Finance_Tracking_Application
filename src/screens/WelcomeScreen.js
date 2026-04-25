import React from 'react';
import { ImageBackground, StyleSheet, View } from 'react-native';
import { Button, Text } from 'react-native-paper';

export default function WelcomeScreen({ navigation }) {
  return (
    <ImageBackground
      source={{ uri: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1200&q=80' }}
      style={styles.background}
    >
      <View style={styles.overlay}>
        <Text variant="displaySmall" style={styles.title}>SmartSpend</Text>
        <Text variant="bodyLarge" style={styles.subtitle}>
          Track daily expenses, monitor spending habits, and stay financially aware in real time.
        </Text>
        <Button mode="contained" onPress={() => navigation.replace('Main')} contentStyle={styles.buttonContent}>
          Enter Dashboard
        </Button>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  overlay: {
    flex: 1,
    padding: 24,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(15, 23, 42, 0.58)',
    gap: 14,
  },
  title: {
    color: '#f8fafc',
    fontWeight: '800',
  },
  subtitle: {
    color: '#dbeafe',
    marginBottom: 8,
  },
  buttonContent: {
    paddingVertical: 8,
  },
});
