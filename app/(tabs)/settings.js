import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Switch,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../src/contexts/AuthContext';
import { useTheme } from '../../src/contexts/ThemeContext';

export default function SettingsScreen() {
  const router = useRouter();
  const { profile, updateProfile, signOut } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  
  const [name, setName] = useState(profile?.name || '');
  const [defaultSession, setDefaultSession] = useState(profile?.default_study_session || 45);
  const [studyReminders, setStudyReminders] = useState(true);
  const [breakReminders, setBreakReminders] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (profile) {
      setName(profile.name || '');
      setDefaultSession(profile.default_study_session || 45);
    }
  }, [profile]);

  const handleSave = async () => {
    if (!name.trim()) {
      Alert.alert('Error', 'Name cannot be empty');
      return;
    }

    setSaving(true);
    try {
      const { error } = await updateProfile({
        name: name.trim(),
        default_study_session: defaultSession,
      });
      
      if (error) throw error;
      Alert.alert('Success', 'Settings saved successfully');
    } catch (error) {
      Alert.alert('Error', error.message);
    } finally {
      setSaving(false);
    }
  };

  const handleSignOut = () => {
    Alert.alert(
      'Sign Out',
      'Are you sure you want to sign out?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Sign Out',
          style: 'destructive',
          onPress: async () => {
            await signOut();
            router.replace('/(auth)/login');
          },
        },
      ]
    );
  };

  const sessionOptions = [15, 30, 45, 60, 90, 120];

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: isDark ? '#0a0a0a' : '#f8f9fa',
    },
    scrollView: {
      flex: 1,
    },
    scrollContent: {
      paddingBottom: 48,
    },
    header: {
      paddingHorizontal: 16,
      paddingTop: 16,
      paddingBottom: 8,
    },
    title: {
      fontSize: 32,
      fontWeight: 'bold',
      color: isDark ? '#ffffff' : '#1a1a2e',
    },
    subtitle: {
      fontSize: 14,
      color: isDark ? '#a1a1aa' : '#6c757d',
      marginTop: 2,
    },
    section: {
      backgroundColor: isDark ? '#171717' : '#ffffff',
      borderRadius: 8,
      marginHorizontal: 16,
      marginTop: 16,
      padding: 16,
      borderWidth: 1,
      borderColor: isDark ? '#262626' : '#e5e7eb',
    },
    sectionHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
      marginBottom: 16,
    },
    sectionIconContainer: {
      width: 36,
      height: 36,
      borderRadius: 4,
      backgroundColor: isDark ? '#6366f115' : '#1a1a2e15',
      alignItems: 'center',
      justifyContent: 'center',
    },
    sectionTitle: {
      fontSize: 16,
      fontWeight: '600',
      color: isDark ? '#ffffff' : '#1a1a2e',
    },
    sectionContent: {
      gap: 16,
    },
    inputGroup: {
      gap: 4,
    },
    inputLabel: {
      fontSize: 14,
      fontWeight: '500',
      color: isDark ? '#ffffff' : '#1a1a2e',
    },
    input: {
      backgroundColor: isDark ? '#0a0a0a' : '#f8f9fa',
      borderWidth: 1,
      borderColor: isDark ? '#262626' : '#e5e7eb',
      borderRadius: 8,
      padding: 16,
      fontSize: 16,
      color: isDark ? '#ffffff' : '#1a1a2e',
    },
    inputDisabled: {
      backgroundColor: isDark ? '#0a0a0a' : '#f8f9fa',
    },
    inputDisabledText: {
      fontSize: 16,
      color: isDark ? '#a1a1aa' : '#6c757d',
    },
    optionsGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 8,
    },
    optionButton: {
      paddingVertical: 8,
      paddingHorizontal: 16,
      borderRadius: 8,
      borderWidth: 1,
      borderColor: isDark ? '#262626' : '#e5e7eb',
      backgroundColor: isDark ? '#0a0a0a' : '#f8f9fa',
    },
    optionButtonActive: {
      backgroundColor: isDark ? '#6366f1' : '#1a1a2e',
      borderColor: isDark ? '#6366f1' : '#1a1a2e',
    },
    optionText: {
      fontSize: 14,
      color: isDark ? '#ffffff' : '#1a1a2e',
    },
    optionTextActive: {
      color: '#ffffff',
      fontWeight: '600',
    },
    settingRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingVertical: 8,
    },
    settingLabel: {
      fontSize: 16,
      color: isDark ? '#ffffff' : '#1a1a2e',
    },
    settingDescription: {
      fontSize: 12,
      color: isDark ? '#a1a1aa' : '#6c757d',
      marginTop: -8,
      marginBottom: 8,
    },
    saveButton: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
      backgroundColor: isDark ? '#6366f1' : '#1a1a2e',
      borderRadius: 8,
      marginHorizontal: 16,
      marginTop: 24,
      paddingVertical: 16,
    },
    saveButtonDisabled: {
      opacity: 0.7,
    },
    saveButtonText: {
      fontSize: 16,
      fontWeight: '600',
      color: '#ffffff',
    },
    signOutButton: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
      backgroundColor: isDark ? '#171717' : '#ffffff',
      borderWidth: 1,
      borderColor: isDark ? '#f87171' : '#ef4444',
      borderRadius: 8,
      marginHorizontal: 16,
      marginTop: 16,
      paddingVertical: 16,
    },
    signOutText: {
      fontSize: 16,
      fontWeight: '600',
      color: isDark ? '#f87171' : '#ef4444',
    },
    bottomPadding: {
      height: 48,
    },
  });

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Settings</Text>
          <Text style={styles.subtitle}>Customize your experience</Text>
        </View>

        {/* Profile Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionIconContainer}>
              <Ionicons name="person-outline" size={20} color={isDark ? '#6366f1' : '#1a1a2e'} />
            </View>
            <Text style={styles.sectionTitle}>Profile</Text>
          </View>
          <View style={styles.sectionContent}>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Name</Text>
              <TextInput
                style={styles.input}
                value={name}
                onChangeText={setName}
                placeholder="Your name"
                placeholderTextColor={isDark ? '#a1a1aa' : '#6c757d'}
              />
            </View>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Email</Text>
              <View style={[styles.input, styles.inputDisabled]}>
                <Text style={styles.inputDisabledText}>{profile?.email || '-'}</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Appearance Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionIconContainer}>
              <Ionicons name="moon-outline" size={20} color={isDark ? '#6366f1' : '#1a1a2e'} />
            </View>
            <Text style={styles.sectionTitle}>Appearance</Text>
          </View>
          <View style={styles.sectionContent}>
            <View style={styles.settingRow}>
              <Text style={styles.settingLabel}>Dark Mode</Text>
              <Switch
                value={isDark}
                onValueChange={toggleTheme}
                trackColor={{ false: isDark ? '#262626' : '#e5e7eb', true: isDark ? '#6366f1' : '#1a1a2e' }}
                thumbColor="#ffffff"
              />
            </View>
          </View>
        </View>

        {/* Study Preferences */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionIconContainer}>
              <Ionicons name="time-outline" size={20} color={isDark ? '#6366f1' : '#1a1a2e'} />
            </View>
            <Text style={styles.sectionTitle}>Study Preferences</Text>
          </View>
          <View style={styles.sectionContent}>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Default Study Session</Text>
              <View style={styles.optionsGrid}>
                {sessionOptions.map(mins => (
                  <TouchableOpacity
                    key={mins}
                    style={[
                      styles.optionButton,
                      defaultSession === mins && styles.optionButtonActive,
                    ]}
                    onPress={() => setDefaultSession(mins)}
                  >
                    <Text style={[
                      styles.optionText,
                      defaultSession === mins && styles.optionTextActive,
                    ]}>
                      {mins} min
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
            
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Timezone</Text>
              <View style={[styles.input, styles.inputDisabled]}>
                <Text style={styles.inputDisabledText}>
                  {profile?.timezone || 'Europe/Istanbul'}
                </Text>
              </View>
            </View>
          </View>
        </View>

        {/* Notifications */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionIconContainer}>
              <Ionicons name="notifications-outline" size={20} color={isDark ? '#6366f1' : '#1a1a2e'} />
            </View>
            <Text style={styles.sectionTitle}>Notifications</Text>
          </View>
          <View style={styles.sectionContent}>
            <View style={styles.settingRow}>
              <Text style={styles.settingLabel}>Study Reminders</Text>
              <Switch
                value={studyReminders}
                onValueChange={setStudyReminders}
                trackColor={{ false: isDark ? '#262626' : '#e5e7eb', true: isDark ? '#6366f1' : '#1a1a2e' }}
                thumbColor="#ffffff"
              />
            </View>
            <Text style={styles.settingDescription}>
              Get notified for study sessions
            </Text>
            
            <View style={styles.settingRow}>
              <Text style={styles.settingLabel}>Break Reminders</Text>
              <Switch
                value={breakReminders}
                onValueChange={setBreakReminders}
                trackColor={{ false: isDark ? '#262626' : '#e5e7eb', true: isDark ? '#6366f1' : '#1a1a2e' }}
                thumbColor="#ffffff"
              />
            </View>
            <Text style={styles.settingDescription}>
              Remind me to take breaks
            </Text>
          </View>
        </View>

        {/* Save Button */}
        <TouchableOpacity
          style={[styles.saveButton, saving && styles.saveButtonDisabled]}
          onPress={handleSave}
          disabled={saving}
        >
          <Ionicons name="save-outline" size={20} color="#ffffff" />
          <Text style={styles.saveButtonText}>
            {saving ? 'Saving...' : 'Save Changes'}
          </Text>
        </TouchableOpacity>

        {/* Sign Out */}
        <TouchableOpacity style={styles.signOutButton} onPress={handleSignOut}>
          <Ionicons name="log-out-outline" size={20} color={isDark ? '#f87171' : '#ef4444'} />
          <Text style={styles.signOutText}>Sign Out</Text>
        </TouchableOpacity>

        <View style={styles.bottomPadding} />
      </ScrollView>
    </SafeAreaView>
  );
}