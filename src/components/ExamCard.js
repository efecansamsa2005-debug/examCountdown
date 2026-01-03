import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../contexts/ThemeContext';
import { useExams } from '../contexts/ExamsContext';

export const ExamCard = ({ exam, onEdit }) => {
  const { colors } = useTheme();
  const { deleteExam } = useExams();

  const daysUntil = Math.ceil((new Date(exam.exam_date) - new Date()) / (1000 * 60 * 60 * 24));

  const handleDelete = () => {
    Alert.alert('Delete Exam', `Are you sure you want to delete "${exam.name}"?`, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => deleteExam(exam.id) },
    ]);
  };

  const typeColors = {
    final: '#ef4444',
    midterm: '#f97316',
    quiz: '#3b82f6',
  };

  const difficultyDots = {
    easy: 1,
    medium: 2,
    hard: 3,
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.surface, borderColor: colors.border }]}>
      <View style={styles.header}>
        <View style={[styles.typeBadge, { backgroundColor: typeColors[exam.exam_type] + '20' }]}>
          <Text style={[styles.typeText, { color: typeColors[exam.exam_type] }]}>{exam.exam_type}</Text>
        </View>
        <Text style={[styles.daysText, { color: daysUntil <= 3 ? colors.error : colors.success }]}>
          {daysUntil} days
        </Text>
      </View>

      <Text style={[styles.examName, { color: colors.text }]}>{exam.name}</Text>
      <Text style={[styles.courseName, { color: colors.textSecondary }]}>{exam.course_name}</Text>

      <View style={styles.details}>
        <View style={styles.dateContainer}>
          <Ionicons name="calendar-outline" size={14} color={colors.textSecondary} />
          <Text style={[styles.dateText, { color: colors.textSecondary }]}>
            {new Date(exam.exam_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
          </Text>
        </View>
        <View style={styles.dateContainer}>
          <Ionicons name="time-outline" size={14} color={colors.textSecondary} />
          <Text style={[styles.dateText, { color: colors.textSecondary }]}>
            {new Date(exam.exam_date).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}
          </Text>
        </View>
      </View>

      <View style={styles.footer}>
        <View style={styles.difficulty}>
          <Text style={[styles.difficultyLabel, { color: colors.textSecondary }]}>Difficulty:</Text>
          {[1, 2, 3].map(i => (
            <View
              key={i}
              style={[
                styles.dot,
                { backgroundColor: i <= difficultyDots[exam.difficulty] ? colors.primary : colors.border },
              ]}
            />
          ))}
        </View>
        <View style={styles.actions}>
          <TouchableOpacity onPress={() => onEdit(exam)}>
            <Ionicons name="pencil-outline" size={20} color={colors.textSecondary} />
          </TouchableOpacity>
          <TouchableOpacity onPress={handleDelete}>
            <Ionicons name="trash-outline" size={20} color={colors.error} />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 16,
    marginBottom: 12,
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  typeBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  typeText: {
    fontSize: 12,
    fontWeight: '600',
  },
  daysText: {
    fontSize: 14,
    fontWeight: '600',
  },
  examName: {
    fontSize: 18,
    fontWeight: '600',
  },
  courseName: {
    fontSize: 14,
    marginTop: 2,
  },
  details: {
    flexDirection: 'row',
    gap: 16,
    marginTop: 12,
  },
  dateContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  dateText: {
    fontSize: 13,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
  },
  difficulty: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  difficultyLabel: {
    fontSize: 12,
    marginRight: 4,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  actions: {
    flexDirection: 'row',
    gap: 16,
  },
});