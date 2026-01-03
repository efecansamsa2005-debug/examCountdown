import React, { createContext, useContext, useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from './AuthContext';

const ExamsContext = createContext({});

export const useExams = () => useContext(ExamsContext);

export const ExamsProvider = ({ children }) => {
  const { user } = useAuth();
  const [exams, setExams] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      fetchExams();
    } else {
      setExams([]);
      setLoading(false);
    }
  }, [user]);

  const fetchExams = async () => {
    if (!user) return;
    
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('exams')
        .select('*')
        .eq('user_id', user.id)
        .order('exam_date', { ascending: true });

      if (error) throw error;
      setExams(data || []);
    } catch (error) {
      console.error('Error fetching exams:', error);
    } finally {
      setLoading(false);
    }
  };

  const addExam = async (examData) => {
    if (!user) return { error: { message: 'Not authenticated' } };

    const { data, error } = await supabase
      .from('exams')
      .insert({
        ...examData,
        user_id: user.id,
      })
      .select()
      .single();

    if (!error) {
      setExams(prev => [...prev, data].sort((a, b) => 
        new Date(a.exam_date) - new Date(b.exam_date)
      ));
    }

    return { data, error };
  };

  const updateExam = async (examId, updates) => {
    const { data, error } = await supabase
      .from('exams')
      .update(updates)
      .eq('id', examId)
      .select()
      .single();

    if (!error) {
      setExams(prev => 
        prev.map(exam => exam.id === examId ? data : exam)
          .sort((a, b) => new Date(a.exam_date) - new Date(b.exam_date))
      );
    }

    return { data, error };
  };

  const deleteExam = async (examId) => {
    const { error } = await supabase
      .from('exams')
      .delete()
      .eq('id', examId);

    if (!error) {
      setExams(prev => prev.filter(exam => exam.id !== examId));
    }

    return { error };
  };

  const getNextExam = () => {
    const now = new Date();
    return exams.find(exam => new Date(exam.exam_date) > now) || null;
  };

  const getUpcomingExams = () => {
    const now = new Date();
    return exams.filter(exam => new Date(exam.exam_date) > now);
  };

  const getPastExams = () => {
    const now = new Date();
    return exams.filter(exam => new Date(exam.exam_date) <= now);
  };

  return (
    <ExamsContext.Provider
      value={{
        exams,
        loading,
        fetchExams,
        addExam,
        updateExam,
        deleteExam,
        getNextExam,
        getUpcomingExams,
        getPastExams,
      }}
    >
      {children}
    </ExamsContext.Provider>
  );
};
