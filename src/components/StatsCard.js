import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../contexts/ThemeContext';

const StatCard = ({ icon, value, label, color }) => {
  const { colors } = useTheme();
  
  return (
    <View style={[styles.statCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
      <View style={[styles.iconContainer, { backgroundColor: color + '15' }]}>
        <Ionicons name={icon} size={20} color={color} />
      </View>
      <Text style={[styles.statValue, { color: colors.text }]}>{value}</Text>
      <Text style={[styles.statLabel, { color: colors.textSecondary }]}>{label}</Text>
    </View>
  );
};

export const StatsRow = ({ stats, examCount }) => {
  const formatHours = (minutes) => {
    const hours = Math.floor(minutes / 60);
    return hours;
  };

  return (
    <View style={styles.container}>
      <StatCard icon="flame-outline" value={stats.studyStreak || 0} label="Study Streak" color="#f97316" />
      <StatCard icon="time-outline" value={formatHours(stats.weeklyStudyTime || 0)} label="This Week" color="#3b82f6" />
      <StatCard icon="trending-up-outline" value={stats.avgSessionLength || 0} label="Daily Average" color="#10b981" />
      <StatCard icon="book-outline" value={examCount || 0} label="Upcoming" color="#8b5cf6" />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    paddingHorizontal: 12,
    gap: 8,
    marginTop: 8,
  },
  statCard: {
    flex: 1,
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
  },
  iconContainer: {
    width: 36,
    height: 36,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  statLabel: {
    fontSize: 10,
    marginTop: 2,
  },
});