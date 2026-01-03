import React, { createContext, useContext, useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from './AuthContext';
import { startOfWeek, endOfWeek, startOfDay, endOfDay, subDays } from 'date-fns';

const StudyContext = createContext({});

export const useStudy = () => useContext(StudyContext);

export const StudyProvider = ({ children }) => {
  const { user } = useAuth();
  const [sessions, setSessions] = useState([]);
  const [stats, setStats] = useState({
    totalStudyTime: 0,
    totalSessions: 0,
    avgSessionLength: 0,
    studyStreak: 0,
    thisWeekTime: 0,
    dailyAverage: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      fetchSessions();
    } else {
      setSessions([]);
      setStats({
        totalStudyTime: 0,
        totalSessions: 0,
        avgSessionLength: 0,
        studyStreak: 0,
        thisWeekTime: 0,
        dailyAverage: 0,
      });
      setLoading(false);
    }
  }, [user]);

  const fetchSessions = async () => {
    if (!user) return;

    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('study_sessions')
        .select('*, exams(name, course_name)')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (error) throw error;
      
      setSessions(data || []);
      calculateStats(data || []);
    } catch (error) {
      console.error('Error fetching sessions:', error);
    } finally {
      setLoading(false);
    }
  };

  const calculateStats = (sessionsData) => {
    const now = new Date();
    const weekStart = startOfWeek(now, { weekStartsOn: 1 });
    const weekEnd = endOfWeek(now, { weekStartsOn: 1 });

    // Total study time (in minutes)
    const totalStudyTime = sessionsData.reduce((acc, s) => acc + (s.duration || 0), 0);

    // This week's study time
    const thisWeekSessions = sessionsData.filter(s => {
      const date = new Date(s.created_at);
      return date >= weekStart && date <= weekEnd;
    });
    const thisWeekTime = thisWeekSessions.reduce((acc, s) => acc + (s.duration || 0), 0);

    // Average session length
    const avgSessionLength = sessionsData.length > 0 
      ? Math.round(totalStudyTime / sessionsData.length) 
      : 0;

    // Calculate streak
    const studyStreak = calculateStreak(sessionsData);

    // Daily average (last 7 days)
    const last7Days = sessionsData.filter(s => {
      const date = new Date(s.created_at);
      return date >= subDays(now, 7);
    });
    const dailyAverage = Math.round(
      last7Days.reduce((acc, s) => acc + (s.duration || 0), 0) / 7
    );

    setStats({
      totalStudyTime,
      totalSessions: sessionsData.length,
      avgSessionLength,
      studyStreak,
      thisWeekTime,
      dailyAverage,
    });
  };

  const calculateStreak = (sessionsData) => {
    if (sessionsData.length === 0) return 0;

    const today = startOfDay(new Date());
    let streak = 0;
    let currentDate = today;

    // Get unique study days
    const studyDays = new Set(
      sessionsData.map(s => startOfDay(new Date(s.created_at)).toISOString())
    );

    // Check if studied today or yesterday to start counting
    const todayStr = today.toISOString();
    const yesterdayStr = startOfDay(subDays(today, 1)).toISOString();

    if (!studyDays.has(todayStr) && !studyDays.has(yesterdayStr)) {
      return 0;
    }

    // Count consecutive days
    for (let i = 0; i < 365; i++) {
      const checkDate = startOfDay(subDays(today, i)).toISOString();
      if (studyDays.has(checkDate)) {
        streak++;
      } else if (i > 0) {
        break;
      }
    }

    return streak;
  };

  const logSession = async (sessionData) => {
    if (!user) return { error: { message: 'Not authenticated' } };

    const { data, error } = await supabase
      .from('study_sessions')
      .insert({
        ...sessionData,
        user_id: user.id,
      })
      .select('*, exams(name, course_name)')
      .single();

    if (!error) {
      const newSessions = [data, ...sessions];
      setSessions(newSessions);
      calculateStats(newSessions);
    }

    return { data, error };
  };

  const deleteSession = async (sessionId) => {
    const { error } = await supabase
      .from('study_sessions')
      .delete()
      .eq('id', sessionId);

    if (!error) {
      const newSessions = sessions.filter(s => s.id !== sessionId);
      setSessions(newSessions);
      calculateStats(newSessions);
    }

    return { error };
  };

  const getSessionsByExam = (examId) => {
    return sessions.filter(s => s.exam_id === examId);
  };

  const getLast7DaysSessions = () => {
    const now = new Date();
    const sevenDaysAgo = subDays(now, 7);
    return sessions.filter(s => new Date(s.created_at) >= sevenDaysAgo);
  };

  return (
    <StudyContext.Provider
      value={{
        sessions,
        stats,
        loading,
        fetchSessions,
        logSession,
        deleteSession,
        getSessionsByExam,
        getLast7DaysSessions,
      }}
    >
      {children}
    </StudyContext.Provider>
  );
};
