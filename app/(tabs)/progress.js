import React from 'react';
import {
  View,
  Text,
  ScrollView,
  RefreshControl,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { format, subDays, startOfDay } from 'date-fns';
import { useStudy } from '../../src/contexts/StudyContext';
import { useExams } from '../../src/contexts/ExamsContext';
import { useTheme } from '../../src/contexts/ThemeContext';

const { width } = Dimensions.get('window');

const StatBox = ({ icon, value, label, color, isDark }) => (
  <View style={{
    flex: 1,
    minWidth: (width - 32 - 8) / 2 - 8,
    backgroundColor: isDark ? '#171717' : '#ffffff',
    borderRadius: 8,
    padding: 16,
    borderWidth: 1,
    borderColor: isDark ? '#262626' : '#e5e7eb',
  }}>
    <View style={{
      width: 36,
      height: 36,
      borderRadius: 4,
      backgroundColor: `${color}15`,
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: 8,
    }}>
      <Ionicons name={icon} size={20} color={color} />
    </View>
    <Text style={{ fontSize: 24, fontWeight: 'bold', color: isDark ? '#ffffff' : '#1a1a2e' }}>{value}</Text>
    <Text style={{ fontSize: 12, color: isDark ? '#a1a1aa' : '#6c757d', marginTop: 2 }}>{label}</Text>
  </View>
);

const BarChart = ({ data, isDark }) => {
  const maxValue = Math.max(...data.map(d => d.value), 1);
  
  return (
    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', height: 150, paddingTop: 16 }}>
      {data.map((item, index) => (
        <View key={index} style={{ flex: 1, alignItems: 'center' }}>
          <View style={{ flex: 1, width: '60%', justifyContent: 'flex-end' }}>
            <View
              style={{
                width: '100%',
                borderRadius: 4,
                minHeight: 4,
                height: `${(item.value / maxValue) * 100}%`,
                backgroundColor: item.value > 0 ? (isDark ? '#6366f1' : '#1a1a2e') : (isDark ? '#262626' : '#e5e7eb'),
              }}
            />
          </View>
          <Text style={{ fontSize: 12, color: isDark ? '#a1a1aa' : '#6c757d', marginTop: 4 }}>{item.label}</Text>
        </View>
      ))}
    </View>
  );
};

const SessionItem = ({ session, isDark }) => (
  <View style={{
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: isDark ? '#262626' : '#e5e7eb',
  }}>
    <View style={{
      width: 32,
      height: 32,
      borderRadius: 4,
      backgroundColor: isDark ? '#0a0a0a' : '#f8f9fa',
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: 8,
    }}>
      <Ionicons name="time-outline" size={16} color={isDark ? '#a1a1aa' : '#6c757d'} />
    </View>
    <View style={{ flex: 1 }}>
      <Text style={{ fontSize: 14, fontWeight: '500', color: isDark ? '#ffffff' : '#1a1a2e' }}>
        {session.exams?.name || 'Study Session'}
      </Text>
      <Text style={{ fontSize: 12, color: isDark ? '#a1a1aa' : '#6c757d' }}>
        {format(new Date(session.created_at), 'MMM d, h:mm a')}
      </Text>
    </View>
    <Text style={{ fontSize: 14, fontWeight: '600', color: isDark ? '#ffffff' : '#1a1a2e' }}>{session.duration} min</Text>
  </View>
);

export default function ProgressScreen() {
  const { sessions, stats, loading, fetchSessions, getSessionsByExam, getLast7DaysSessions } = useStudy();
  const { exams, getUpcomingExams } = useExams();
  const { isDark } = useTheme();
  const [refreshing, setRefreshing] = React.useState(false);

  const upcomingExams = getUpcomingExams();

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchSessions();
    setRefreshing(false);
  };

  // Prepare last 7 days chart data
  const getLast7DaysData = () => {
    const data = [];
    const today = startOfDay(new Date());
    
    for (let i = 6; i >= 0; i--) {
      const date = subDays(today, i);
      const dayStr = format(date, 'EEE');
      const dayStart = startOfDay(date);
      const dayEnd = new Date(dayStart);
      dayEnd.setHours(23, 59, 59, 999);
      
      const dayMinutes = sessions
        .filter(s => {
          const sessionDate = new Date(s.created_at);
          return sessionDate >= dayStart && sessionDate <= dayEnd;
        })
        .reduce((acc, s) => acc + (s.duration || 0), 0);
      
      data.push({ label: dayStr, value: dayMinutes });
    }
    
    return data;
  };

  // Prepare study by exam data
  const getStudyByExamData = () => {
    return upcomingExams.map(exam => {
      const examSessions = getSessionsByExam(exam.id);
      const totalMinutes = examSessions.reduce((acc, s) => acc + (s.duration || 0), 0);
      return {
        name: exam.name,
        course: exam.course_name,
        minutes: totalMinutes,
      };
    });
  };

  const chartData = getLast7DaysData();
  const examStudyData = getStudyByExamData();
  const recentSessions = sessions.slice(0, 10);

  const formatHours = (minutes) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    if (hours === 0) return `${mins}m`;
    if (mins === 0) return `${hours}h`;
    return `${hours}h ${mins}m`;
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: isDark ? '#0a0a0a' : '#f8f9fa' }} edges={['top']}>
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingBottom: 48 }}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {/* Header */}
        <View style={{ paddingHorizontal: 16, paddingTop: 16, paddingBottom: 8 }}>
          <Text style={{ fontSize: 32, fontWeight: 'bold', color: isDark ? '#ffffff' : '#1a1a2e' }}>Progress</Text>
          <Text style={{ fontSize: 14, color: isDark ? '#a1a1aa' : '#6c757d', marginTop: 2 }}>Track your study journey</Text>
        </View>

        {/* Stats Grid */}
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: 16, gap: 8, marginTop: 16 }}>
          <StatBox icon="time-outline" value={formatHours(stats.totalStudyTime)} label="Total Study" color="#3b82f6" isDark={isDark} />
          <StatBox icon="checkmark-circle" value={stats.totalSessions} label="Sessions" color="#10b981" isDark={isDark} />
          <StatBox icon="trending-up" value={`${stats.avgSessionLength}m`} label="Avg Length" color="#f59e0b" isDark={isDark} />
          <StatBox icon="book-outline" value={upcomingExams.length} label="Exams" color="#8b5cf6" isDark={isDark} />
        </View>

        {/* Last 7 Days Chart */}
        <View style={{ marginTop: 24 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 16, marginBottom: 8 }}>
            <Ionicons name="calendar-outline" size={18} color={isDark ? '#ffffff' : '#1a1a2e'} />
            <Text style={{ fontSize: 18, fontWeight: '600', color: isDark ? '#ffffff' : '#1a1a2e' }}>Last 7 Days</Text>
          </View>
          <View style={{
            backgroundColor: isDark ? '#171717' : '#ffffff',
            borderRadius: 8,
            marginHorizontal: 16,
            padding: 16,
            borderWidth: 1,
            borderColor: isDark ? '#262626' : '#e5e7eb',
          }}>
            {chartData.every(d => d.value === 0) ? (
              <View style={{ alignItems: 'center', justifyContent: 'center', paddingVertical: 32, gap: 8 }}>
                <Ionicons name="time-outline" size={32} color={isDark ? '#262626' : '#e5e7eb'} />
                <Text style={{ fontSize: 14, color: isDark ? '#a1a1aa' : '#6c757d' }}>No study sessions this week</Text>
              </View>
            ) : (
              <BarChart data={chartData} isDark={isDark} />
            )}
          </View>
        </View>

        {/* Study by Exam */}
        <View style={{ marginTop: 24 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 16, marginBottom: 8 }}>
            <Ionicons name="book-outline" size={18} color={isDark ? '#ffffff' : '#1a1a2e'} />
            <Text style={{ fontSize: 18, fontWeight: '600', color: isDark ? '#ffffff' : '#1a1a2e' }}>Study by Exam</Text>
          </View>
          <View style={{
            backgroundColor: isDark ? '#171717' : '#ffffff',
            borderRadius: 8,
            marginHorizontal: 16,
            padding: 16,
            borderWidth: 1,
            borderColor: isDark ? '#262626' : '#e5e7eb',
          }}>
            {examStudyData.length === 0 ? (
              <View style={{ alignItems: 'center', justifyContent: 'center', paddingVertical: 32, gap: 8 }}>
                <Text style={{ fontSize: 14, color: isDark ? '#a1a1aa' : '#6c757d' }}>No study data yet</Text>
              </View>
            ) : (
              examStudyData.map((exam, index) => (
                <View key={index} style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  paddingVertical: 8,
                  borderBottomWidth: index < examStudyData.length - 1 ? 1 : 0,
                  borderBottomColor: isDark ? '#262626' : '#e5e7eb',
                }}>
                  <View style={{ flex: 1 }}>
                    <Text style={{ fontSize: 16, fontWeight: '500', color: isDark ? '#ffffff' : '#1a1a2e' }}>{exam.name}</Text>
                    <Text style={{ fontSize: 12, color: isDark ? '#a1a1aa' : '#6c757d' }}>{exam.course}</Text>
                  </View>
                  <Text style={{ fontSize: 16, fontWeight: '600', color: isDark ? '#6366f1' : '#1a1a2e' }}>{formatHours(exam.minutes)}</Text>
                </View>
              ))
            )}
          </View>
        </View>

        {/* Recent Sessions */}
        <View style={{ marginTop: 24 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 16, marginBottom: 8 }}>
            <Ionicons name="time-outline" size={18} color={isDark ? '#ffffff' : '#1a1a2e'} />
            <Text style={{ fontSize: 18, fontWeight: '600', color: isDark ? '#ffffff' : '#1a1a2e' }}>Recent Sessions</Text>
          </View>
          <View style={{
            backgroundColor: isDark ? '#171717' : '#ffffff',
            borderRadius: 8,
            marginHorizontal: 16,
            padding: 16,
            borderWidth: 1,
            borderColor: isDark ? '#262626' : '#e5e7eb',
          }}>
            {recentSessions.length === 0 ? (
              <View style={{ alignItems: 'center', justifyContent: 'center', paddingVertical: 32, gap: 8 }}>
                <Ionicons name="time-outline" size={32} color={isDark ? '#262626' : '#e5e7eb'} />
                <Text style={{ fontSize: 14, color: isDark ? '#a1a1aa' : '#6c757d' }}>No sessions logged yet</Text>
              </View>
            ) : (
              recentSessions.map(session => (
                <SessionItem key={session.id} session={session} isDark={isDark} />
              ))
            )}
          </View>
        </View>

        <View style={{ height: 48 }} />
      </ScrollView>
    </SafeAreaView>
  );
}