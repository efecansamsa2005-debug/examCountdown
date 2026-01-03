import React, { useState } from 'react';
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
import { useStudy } from '../contexts/StudyContext';
import { useExams } from '../contexts/ExamsContext';
import { useTheme } from '../contexts/ThemeContext';

const presetDurations = [15, 30, 45, 60, 90, 120];

export const LogSessionModal = ({ visible, onClose }) => {
  const { logSession } = useStudy();
  const { getUpcomingExams } = useExams();
  const { isDark } = useTheme();
  const upcomingExams = getUpcomingExams();
  
  const [selectedExam, setSelectedExam] = useState(null);
  const [duration, setDuration] = useState(30);
  const [customDuration, setCustomDuration] = useState('');
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);

  const bg = isDark ? '#0a0a0a' : '#f8f9fa';
  const surface = isDark ? '#171717' : '#ffffff';
  const text = isDark ? '#ffffff' : '#1a1a2e';
  const textSecondary = isDark ? '#a1a1aa' : '#6c757d';
  const border = isDark ? '#262626' : '#e5e7eb';
  const primary = isDark ? '#6366f1' : '#1a1a2e';

  const resetForm = () => {
    setSelectedExam(null);
    setDuration(30);
    setCustomDuration('');
    setNotes('');
  };

  const handleSubmit = async () => {
    if (!selectedExam) {
      Alert.alert('Error', 'Please select an exam');
      return;
    }

    const finalDuration = customDuration ? parseInt(customDuration) : duration;
    if (!finalDuration || finalDuration <= 0) {
      Alert.alert('Error', 'Please enter a valid duration');
      return;
    }

    setLoading(true);

    try {
      const { error } = await logSession({
        exam_id: selectedExam.id,
        duration: finalDuration,
        notes: notes.trim() || null,
      });

      if (error) throw error;

      onClose();
      resetForm();
      Alert.alert('Success', `Logged ${finalDuration} minutes of studying!`);
    } catch (error) {
      Alert.alert('Error', error.message);
    } finally {
      setLoading(false);
    }
  };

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
          <Text style={{ fontSize: 18, fontWeight: '600', color: text }}>Log Study Session</Text>
          <TouchableOpacity onPress={handleSubmit} disabled={loading}>
            <Text style={{ fontSize: 16, fontWeight: '600', color: loading ? textSecondary : primary }}>
              {loading ? 'Saving...' : 'Save'}
            </Text>
          </TouchableOpacity>
        </View>

        <ScrollView style={{ padding: 16 }}>
          <View style={{ marginBottom: 24 }}>
            <Text style={{ fontSize: 14, fontWeight: '500', color: text, marginBottom: 8 }}>
              Which exam did you study for?
            </Text>
            {upcomingExams.length === 0 ? (
              <View style={{
                backgroundColor: surface,
                borderRadius: 8,
                padding: 24,
                alignItems: 'center',
                borderWidth: 1,
                borderColor: border,
              }}>
                <Text style={{ fontSize: 16, fontWeight: '500', color: text }}>No upcoming exams</Text>
                <Text style={{ fontSize: 14, color: textSecondary, marginTop: 4 }}>
                  Add an exam first to log study sessions
                </Text>
              </View>
            ) : (
              <View style={{ gap: 8 }}>
                {upcomingExams.map(exam => (
                  <TouchableOpacity
                    key={exam.id}
                    style={{
                      backgroundColor: selectedExam?.id === exam.id ? primary : surface,
                      borderWidth: 1,
                      borderColor: selectedExam?.id === exam.id ? primary : border,
                      borderRadius: 8,
                      padding: 16,
                    }}
                    onPress={() => setSelectedExam(exam)}
                  >
                    <Text style={{
                      fontSize: 16,
                      fontWeight: '500',
                      color: selectedExam?.id === exam.id ? '#ffffff' : text,
                    }}>
                      {exam.name}
                    </Text>
                    <Text style={{
                      fontSize: 14,
                      color: selectedExam?.id === exam.id ? 'rgba(255,255,255,0.7)' : textSecondary,
                      marginTop: 2,
                    }}>
                      {exam.course_name}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>

          <View style={{ marginBottom: 24 }}>
            <Text style={{ fontSize: 14, fontWeight: '500', color: text, marginBottom: 8 }}>
              How long did you study?
            </Text>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
              {presetDurations.map(mins => (
                <TouchableOpacity
                  key={mins}
                  style={{
                    paddingVertical: 8,
                    paddingHorizontal: 16,
                    borderRadius: 8,
                    borderWidth: 1,
                    borderColor: duration === mins && !customDuration ? primary : border,
                    backgroundColor: duration === mins && !customDuration ? primary : surface,
                  }}
                  onPress={() => {
                    setDuration(mins);
                    setCustomDuration('');
                  }}
                >
                  <Text style={{
                    fontSize: 14,
                    color: duration === mins && !customDuration ? '#ffffff' : text,
                    fontWeight: duration === mins && !customDuration ? '600' : '400',
                  }}>
                    {mins} min
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 16 }}>
              <Text style={{ fontSize: 14, color: textSecondary }}>Or enter custom:</Text>
              <TextInput
                style={{
                  flex: 1,
                  backgroundColor: surface,
                  borderWidth: 1,
                  borderColor: border,
                  borderRadius: 8,
                  padding: 8,
                  fontSize: 16,
                  color: text,
                }}
                value={customDuration}
                onChangeText={setCustomDuration}
                keyboardType="number-pad"
                placeholder="Minutes"
                placeholderTextColor={textSecondary}
              />
            </View>
          </View>

          <View style={{ marginBottom: 24 }}>
            <Text style={{ fontSize: 14, fontWeight: '500', color: text, marginBottom: 8 }}>
              Notes (optional)
            </Text>
            <TextInput
              style={{
                backgroundColor: surface,
                borderWidth: 1,
                borderColor: border,
                borderRadius: 8,
                padding: 16,
                fontSize: 16,
                color: text,
                minHeight: 80,
                textAlignVertical: 'top',
              }}
              value={notes}
              onChangeText={setNotes}
              placeholder="What did you cover?"
              placeholderTextColor={textSecondary}
              multiline
              numberOfLines={3}
            />
          </View>
        </ScrollView>
      </View>
    </Modal>
  );
};