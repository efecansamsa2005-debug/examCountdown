import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  Modal,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import DateTimePicker from '@react-native-community/datetimepicker';
import { useExams } from '../contexts/ExamsContext';
import { useTheme } from '../contexts/ThemeContext';

const examTypes = ['final', 'midterm', 'quiz'];
const difficulties = ['easy', 'medium', 'hard'];

export const AddExamModal = ({ visible, onClose, editExam = null }) => {
  const { addExam, updateExam } = useExams();
  const { isDark } = useTheme();
  const [loading, setLoading] = useState(false);
  
  const [name, setName] = useState('');
  const [courseName, setCourseName] = useState('');
  const [examType, setExamType] = useState('final');
  const [difficulty, setDifficulty] = useState('medium');
  const [examDate, setExamDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);

  useEffect(() => {
    if (editExam) {
      setName(editExam.name);
      setCourseName(editExam.course_name);
      setExamType(editExam.exam_type);
      setDifficulty(editExam.difficulty);
      setExamDate(new Date(editExam.exam_date));
    } else {
      resetForm();
    }
  }, [editExam, visible]);

  const resetForm = () => {
    setName('');
    setCourseName('');
    setExamType('final');
    setDifficulty('medium');
    setExamDate(new Date());
  };

  const handleSubmit = async () => {
    if (!name.trim()) {
      Alert.alert('Error', 'Please enter an exam name');
      return;
    }
    if (!courseName.trim()) {
      Alert.alert('Error', 'Please enter a course name');
      return;
    }

    setLoading(true);
    
    const examData = {
      name: name.trim(),
      course_name: courseName.trim(),
      exam_type: examType,
      difficulty,
      exam_date: examDate.toISOString(),
    };

    try {
      if (editExam) {
        const { error } = await updateExam(editExam.id, examData);
        if (error) throw error;
      } else {
        const { error } = await addExam(examData);
        if (error) throw error;
      }
      onClose();
      resetForm();
    } catch (error) {
      Alert.alert('Error', error.message);
    } finally {
      setLoading(false);
    }
  };

  const onDateChange = (event, selectedDate) => {
    setShowDatePicker(false);
    if (selectedDate) {
      const newDate = new Date(examDate);
      newDate.setFullYear(selectedDate.getFullYear());
      newDate.setMonth(selectedDate.getMonth());
      newDate.setDate(selectedDate.getDate());
      setExamDate(newDate);
    }
  };

  const onTimeChange = (event, selectedTime) => {
    setShowTimePicker(false);
    if (selectedTime) {
      const newDate = new Date(examDate);
      newDate.setHours(selectedTime.getHours());
      newDate.setMinutes(selectedTime.getMinutes());
      setExamDate(newDate);
    }
  };

  const bg = isDark ? '#0a0a0a' : '#f8f9fa';
  const surface = isDark ? '#171717' : '#ffffff';
  const text = isDark ? '#ffffff' : '#1a1a2e';
  const textSecondary = isDark ? '#a1a1aa' : '#6c757d';
  const border = isDark ? '#262626' : '#e5e7eb';
  const primary = isDark ? '#6366f1' : '#1a1a2e';

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}
    >
      <View style={{ flex: 1, backgroundColor: bg }}>
        <View style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: 16,
          borderBottomWidth: 1,
          borderBottomColor: border,
          backgroundColor: surface,
        }}>
          <TouchableOpacity onPress={onClose}>
            <Ionicons name="close" size={24} color={text} />
          </TouchableOpacity>
          <Text style={{ fontSize: 18, fontWeight: '600', color: text }}>
            {editExam ? 'Edit Exam' : 'Add Exam'}
          </Text>
          <TouchableOpacity onPress={handleSubmit} disabled={loading}>
            <Text style={{ fontSize: 16, fontWeight: '600', color: loading ? textSecondary : primary }}>
              {loading ? 'Saving...' : 'Save'}
            </Text>
          </TouchableOpacity>
        </View>

        <ScrollView style={{ padding: 16 }}>
          <View style={{ marginBottom: 24 }}>
            <Text style={{ fontSize: 14, fontWeight: '500', color: text, marginBottom: 8 }}>Exam Name</Text>
            <TextInput
              style={{
                backgroundColor: surface,
                borderWidth: 1,
                borderColor: border,
                borderRadius: 8,
                padding: 16,
                fontSize: 16,
                color: text,
              }}
              value={name}
              onChangeText={setName}
              placeholder="e.g., Analysis of Algorithms"
              placeholderTextColor={textSecondary}
            />
          </View>

          <View style={{ marginBottom: 24 }}>
            <Text style={{ fontSize: 14, fontWeight: '500', color: text, marginBottom: 8 }}>Course Name / Code</Text>
            <TextInput
              style={{
                backgroundColor: surface,
                borderWidth: 1,
                borderColor: border,
                borderRadius: 8,
                padding: 16,
                fontSize: 16,
                color: text,
              }}
              value={courseName}
              onChangeText={setCourseName}
              placeholder="e.g., CMP3005"
              placeholderTextColor={textSecondary}
            />
          </View>

          <View style={{ marginBottom: 24 }}>
            <Text style={{ fontSize: 14, fontWeight: '500', color: text, marginBottom: 8 }}>Exam Type</Text>
            <View style={{ flexDirection: 'row', gap: 8 }}>
              {examTypes.map(type => (
                <TouchableOpacity
                  key={type}
                  style={{
                    flex: 1,
                    paddingVertical: 8,
                    paddingHorizontal: 16,
                    borderRadius: 8,
                    borderWidth: 1,
                    borderColor: examType === type ? primary : border,
                    alignItems: 'center',
                    backgroundColor: examType === type ? primary : surface,
                  }}
                  onPress={() => setExamType(type)}
                >
                  <Text style={{
                    fontSize: 14,
                    color: examType === type ? '#ffffff' : textSecondary,
                    textTransform: 'capitalize',
                    fontWeight: examType === type ? '600' : '400',
                  }}>
                    {type}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <View style={{ marginBottom: 24 }}>
            <Text style={{ fontSize: 14, fontWeight: '500', color: text, marginBottom: 8 }}>Difficulty</Text>
            <View style={{ flexDirection: 'row', gap: 8 }}>
              {difficulties.map(diff => (
                <TouchableOpacity
                  key={diff}
                  style={{
                    flex: 1,
                    paddingVertical: 8,
                    paddingHorizontal: 16,
                    borderRadius: 8,
                    borderWidth: 1,
                    borderColor: difficulty === diff ? primary : border,
                    alignItems: 'center',
                    backgroundColor: difficulty === diff ? primary : surface,
                  }}
                  onPress={() => setDifficulty(diff)}
                >
                  <Text style={{
                    fontSize: 14,
                    color: difficulty === diff ? '#ffffff' : textSecondary,
                    textTransform: 'capitalize',
                    fontWeight: difficulty === diff ? '600' : '400',
                  }}>
                    {diff}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <View style={{ marginBottom: 24 }}>
            <Text style={{ fontSize: 14, fontWeight: '500', color: text, marginBottom: 8 }}>Date & Time</Text>
            <View style={{ flexDirection: 'row', gap: 8 }}>
              <TouchableOpacity
                style={{
                  flex: 1,
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 8,
                  backgroundColor: surface,
                  borderWidth: 1,
                  borderColor: border,
                  borderRadius: 8,
                  padding: 16,
                }}
                onPress={() => setShowDatePicker(!showDatePicker)}
              >
                <Ionicons name="calendar-outline" size={20} color={textSecondary} />
                <Text style={{ fontSize: 16, color: text }}>
                  {examDate.toLocaleDateString()}
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={{
                  flex: 1,
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 8,
                  backgroundColor: surface,
                  borderWidth: 1,
                  borderColor: border,
                  borderRadius: 8,
                  padding: 16,
                }}
                onPress={() => setShowTimePicker(!showTimePicker)}
              >
                <Ionicons name="time-outline" size={20} color={textSecondary} />
                <Text style={{ fontSize: 16, color: text }}>
                  {examDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {showDatePicker && (
            <View style={{ backgroundColor: surface, borderRadius: 8, marginBottom: 16, overflow: 'hidden' }}>
              <DateTimePicker
                value={examDate}
                mode="date"
                display="spinner"
                onChange={onDateChange}
                minimumDate={new Date()}
                style={{ height: 150 }}
                textColor={text}
              />
            </View>
          )}

          {showTimePicker && (
            <View style={{ backgroundColor: surface, borderRadius: 8, marginBottom: 16, overflow: 'hidden' }}>
              <DateTimePicker
                value={examDate}
                mode="time"
                display="spinner"
                onChange={onTimeChange}
                style={{ height: 150 }}
                textColor={text}
              />
            </View>
          )}
        </ScrollView>
      </View>
    </Modal>
  );
};