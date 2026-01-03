import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '../contexts/ThemeContext';

const quotes = [
  { text: "Focus on progress", subtext: "Even 20 minutes of studying matters" },
  { text: "Stay consistent", subtext: "Small daily efforts lead to big results" },
  { text: "You've got this!", subtext: "Believe in your preparation" },
  { text: "One step at a time", subtext: "Break it down, build it up" },
  { text: "Keep pushing", subtext: "Every study session counts" },
];

export const MotivationCard = () => {
  const { colors } = useTheme();
  const today = new Date().getDay();
  const quote = quotes[today % quotes.length];

  return (
    <View style={[styles.container, { backgroundColor: colors.surface, borderColor: colors.border }]}>
      <Text style={[styles.text, { color: colors.text }]}>{quote.text}</Text>
      <Text style={[styles.subtext, { color: colors.textSecondary }]}>{quote.subtext}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
  },
  text: {
    fontSize: 16,
    fontWeight: '600',
  },
  subtext: {
    fontSize: 14,
    marginTop: 4,
  },
});