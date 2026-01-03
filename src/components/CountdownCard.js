import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../contexts/ThemeContext';
import { useCountdown } from '../hooks/useCountdown';
import { Spacing, FontSizes, BorderRadius } from '../constants/theme';

const formatTimeUnit = (value) => value.toString().padStart(2, '0');

export const CountdownCard = ({ exam }) => {
  const { colors } = useTheme();
  const countdown = useCountdown(exam?.exam_date);

  if (!exam) {
    return (
      <View style={[styles.container, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <View style={styles.emptyContainer}>
          <Ionicons name="calendar-outline" size={48} color={colors.border} />
          <Text style={[styles.emptyTitle, { color: colors.text }]}>No upcoming exams</Text>
          <Text style={[styles.emptySubtitle, { color: colors.textSecondary }]}>Add your first exam to start the countdown!</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.gradientStart }]}>
      <Text style={styles.nextUpLabel}>NEXT UP</Text>
      <Text style={styles.examName}>{exam.name}</Text>
      <Text style={styles.courseName}>{exam.course_name}</Text>

      <View style={styles.countdownContainer}>
        <View style={styles.timeBlock}>
          <View style={styles.timeValueContainer}>
            <Text style={styles.timeValue}>{formatTimeUnit(countdown.days)}</Text>
          </View>
          <Text style={styles.timeLabel}>DAYS</Text>
        </View>
        <View style={styles.timeBlock}>
          <View style={styles.timeValueContainer}>
            <Text style={styles.timeValue}>{formatTimeUnit(countdown.hours)}</Text>
          </View>
          <Text style={styles.timeLabel}>HOURS</Text>
        </View>
        <View style={styles.timeBlock}>
          <View style={styles.timeValueContainer}>
            <Text style={styles.timeValue}>{formatTimeUnit(countdown.minutes)}</Text>
          </View>
          <Text style={styles.timeLabel}>MINS</Text>
        </View>
        <View style={styles.timeBlock}>
          <View style={styles.timeValueContainer}>
            <Text style={styles.timeValue}>{formatTimeUnit(countdown.seconds)}</Text>
          </View>
          <Text style={styles.timeLabel}>SECS</Text>
        </View>
      </View>

      <View style={styles.dateRow}>
        <Ionicons name="calendar" size={16} color="rgba(255,255,255,0.7)" />
        <Text style={styles.dateText}>
          {new Date(exam.exam_date).toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: 'numeric',
            minute: '2-digit',
          })}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
  },
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: 24,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginTop: 12,
  },
  emptySubtitle: {
    fontSize: 14,
    marginTop: 4,
  },
  nextUpLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: 'rgba(255,255,255,0.6)',
    letterSpacing: 1,
  },
  examName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginTop: 4,
  },
  courseName: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.7)',
    marginBottom: 20,
  },
  countdownContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  timeBlock: {
    alignItems: 'center',
    flex: 1,
  },
  timeValueContainer: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    minWidth: 50,
  },
  timeValue: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
  },
  timeLabel: {
    fontSize: 10,
    color: 'rgba(255,255,255,0.6)',
    marginTop: 4,
    letterSpacing: 1,
  },
  dateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  dateText: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.7)',
  },
});