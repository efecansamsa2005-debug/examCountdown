import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
  KeyboardAvoidingView,
  Platform,
  Keyboard,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../src/contexts/AuthContext';
import { useExams } from '../../src/contexts/ExamsContext';
import { useStudy } from '../../src/contexts/StudyContext';
import { useTheme } from '../../src/contexts/ThemeContext';
import { CountdownCard } from '../../src/components/CountdownCard';
import { StatsRow } from '../../src/components/StatsCard';
import { ExamCard } from '../../src/components/ExamCard';
import { MotivationCard } from '../../src/components/MotivationCard';
import { StudyCompanion } from '../../src/components/StudyCompanion';
import { AddExamModal } from '../../src/components/AddExamModal';
import { LogSessionModal } from '../../src/components/LogSessionModal';
import { Spacing, FontSizes, BorderRadius } from '../../src/constants/theme';

export default function HomeScreen() {
  const { profile } = useAuth();
  const { getNextExam, getUpcomingExams, fetchExams } = useExams();
  const { stats, fetchSessions } = useStudy();
  const { colors } = useTheme();
  
  const [showAddExam, setShowAddExam] = useState(false);
  const [showLogSession, setShowLogSession] = useState(false);
  const [editExam, setEditExam] = useState(null);
  const [refreshing, setRefreshing] = useState(false);

  const nextExam = getNextExam();
  const upcomingExams = getUpcomingExams();

  const onRefresh = async () => {
    setRefreshing(true);
    await Promise.all([fetchExams(), fetchSessions()]);
    setRefreshing(false);
  };

  const handleEditExam = (exam) => {
    setEditExam(exam);
    setShowAddExam(true);
  };

  const handleCloseAddExam = () => {
    setShowAddExam(false);
    setEditExam(null);
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
      <KeyboardAvoidingView 
        style={styles.keyboardView} 
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
          keyboardShouldPersistTaps="handled"
          onScrollBeginDrag={() => Keyboard.dismiss()}
        >
          <View style={styles.header}>
            <Text style={[styles.title, { color: colors.text }]}>Exam Countdown</Text>
            <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
              Welcome back{profile?.name ? `, ${profile.name}` : ''}
            </Text>
            <View style={styles.headerButtons}>
              <TouchableOpacity
                style={[styles.headerButton, { backgroundColor: colors.surface, borderColor: colors.border }]}
                onPress={() => setShowLogSession(true)}
              >
                <Ionicons name="time-outline" size={18} color={colors.text} />
                <Text style={[styles.headerButtonText, { color: colors.text }]}>Log Session</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.headerButton, { backgroundColor: colors.primary, borderColor: colors.primary }]}
                onPress={() => setShowAddExam(true)}
              >
                <Ionicons name="add" size={18} color="#fff" />
                <Text style={[styles.headerButtonText, { color: '#fff' }]}>Add Exam</Text>
              </TouchableOpacity>
            </View>
          </View>

          <StatsRow stats={stats} examCount={upcomingExams.length} />
          <CountdownCard exam={nextExam} />
          <MotivationCard />

          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Ionicons name="book-outline" size={20} color={colors.text} />
              <Text style={[styles.sectionTitle, { color: colors.text }]}>Upcoming Exams</Text>
            </View>
            
            {upcomingExams.length === 0 ? (
              <View style={[styles.emptyState, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                <Text style={[styles.emptyText, { color: colors.text }]}>No upcoming exams</Text>
                <Text style={[styles.emptySubtext, { color: colors.textSecondary }]}>
                  Tap "Add Exam" to add your first exam
                </Text>
              </View>
            ) : (
              upcomingExams.map(exam => (
                <ExamCard key={exam.id} exam={exam} onEdit={handleEditExam} />
              ))
            )}
          </View>

          <View style={styles.section}>
            <StudyCompanion />
          </View>

          <View style={styles.bottomPadding} />
        </ScrollView>
      </KeyboardAvoidingView>

      <AddExamModal visible={showAddExam} onClose={handleCloseAddExam} editExam={editExam} />
      <LogSessionModal visible={showLogSession} onClose={() => setShowLogSession(false)} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  keyboardView: { flex: 1 },
  scrollView: { flex: 1 },
  scrollContent: { paddingBottom: 48 },
  header: { paddingHorizontal: 16, paddingTop: 16, paddingBottom: 8 },
  title: { fontSize: 32, fontWeight: 'bold' },
  subtitle: { fontSize: 14, marginTop: 2, marginBottom: 12 },
  headerButtons: { flexDirection: 'row', gap: 8 },
  headerButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1,
  },
  headerButtonText: { fontSize: 14, fontWeight: '500' },
  section: { marginTop: 24 },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 16,
    marginBottom: 8,
  },
  sectionTitle: { fontSize: 18, fontWeight: '600' },
  emptyState: {
    borderRadius: 12,
    padding: 24,
    marginHorizontal: 16,
    alignItems: 'center',
    borderWidth: 1,
  },
  emptyText: { fontSize: 16, fontWeight: '500' },
  emptySubtext: { fontSize: 14, marginTop: 4 },
  bottomPadding: { height: 48 },
});