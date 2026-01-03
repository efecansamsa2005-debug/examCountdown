import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  Keyboard,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../contexts/ThemeContext';
import { useAuth } from '../contexts/AuthContext';
import { useExams } from '../contexts/ExamsContext';

const GROQ_API_KEY = process.env.EXPO_PUBLIC_GROQ_API_KEY;

export const StudyCompanion = () => {
  const { isDark } = useTheme();
  const { profile } = useAuth();
  const { getUpcomingExams } = useExams();
  const scrollRef = useRef();
  
  const upcomingExams = getUpcomingExams();
  const examList = upcomingExams.map(e => `${e.name} (${e.course_name}) - ${new Date(e.exam_date).toLocaleDateString()}`).join(', ');
  
  const systemPrompt = `Sen bir ders çalışma asistanısın. Öğrencilere ders çalışma konusunda yardımcı oluyorsun. 
Kullanıcının yaklaşan sınavları: ${examList || 'Henüz sınav eklenmemiş'}
Kısa ve öz cevaplar ver. Türkçe konuş. Motivasyon ver, çalışma teknikleri öner, soruları cevapla.`;

  const [messages, setMessages] = useState([
    { id: '1', role: 'assistant', content: `Merhaba${profile?.name ? ` ${profile.name}` : ''}! Ben senin ders çalışma asistanınım. Sana nasıl yardımcı olabilirim?` },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [expanded, setExpanded] = useState(false);

  const sendMessage = async () => {
    if (!input.trim() || loading) return;
    Keyboard.dismiss();

    const userMsg = { id: Date.now().toString(), role: 'user', content: input.trim() };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInput('');
    setLoading(true);
    setExpanded(true);

    setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 100);

    try {
      // API mesajlarını hazırla (ilk mesaj hariç)
      const apiMessages = newMessages.slice(1).map(m => ({
        role: m.role,
        content: m.content
      }));

      const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${GROQ_API_KEY}`,
        },
        body: JSON.stringify({
          model: 'llama-3.3-70b-versatile',
          max_tokens: 500,
          messages: [
            { role: 'system', content: systemPrompt },
            ...apiMessages,
          ],
        }),
      });

      const data = await response.json();
      
      if (data.choices && data.choices[0]) {
        const assistantMsg = {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: data.choices[0].message.content,
        };
        setMessages(prev => [...prev, assistantMsg]);
      } else {
        throw new Error('API yanıt vermedi');
      }
    } catch (error) {
      console.log('API Error:', error);
      // Fallback - basit cevaplar
      const fallbackResponses = [
        "Şu an bağlantı kuramıyorum ama sana yardımcı olmak istiyorum. Hangi konuda çalışıyorsun?",
        "Teknik bir sorun var gibi görünüyor. Ama merak etme, çalışmaya devam et! 💪",
        "Bağlantı sorunu yaşıyorum. Ders çalışırken pomodoro tekniğini dene - 25 dakika çalış, 5 dakika mola ver.",
      ];
      const randomResponse = fallbackResponses[Math.floor(Math.random() * fallbackResponses.length)];
      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: randomResponse,
      }]);
    } finally {
      setLoading(false);
      setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 100);
    }
  };

  return (
    <View style={{
      marginHorizontal: 16,
      borderRadius: 12,
      borderWidth: 1,
      backgroundColor: isDark ? '#171717' : '#ffffff',
      borderColor: isDark ? '#262626' : '#e5e7eb',
      overflow: 'hidden',
    }}>
      <TouchableOpacity 
        style={{ flexDirection: 'row', alignItems: 'center', padding: 16 }}
        onPress={() => setExpanded(!expanded)}
      >
        <View style={{
          width: 32,
          height: 32,
          borderRadius: 8,
          backgroundColor: isDark ? '#6366f115' : '#1a1a2e15',
          alignItems: 'center',
          justifyContent: 'center',
          marginRight: 12,
        }}>
          <Ionicons name="sparkles" size={16} color={isDark ? '#6366f1' : '#1a1a2e'} />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={{ fontSize: 16, fontWeight: '600', color: isDark ? '#ffffff' : '#1a1a2e' }}>
            Study Companion
          </Text>
          <Text style={{ fontSize: 12, color: isDark ? '#a1a1aa' : '#6c757d' }}>
            AI destekli ders asistanın
          </Text>
        </View>
        <Ionicons 
          name={expanded ? 'chevron-up' : 'chevron-down'} 
          size={20} 
          color={isDark ? '#a1a1aa' : '#6c757d'} 
        />
      </TouchableOpacity>

      {expanded && (
        <ScrollView 
          ref={scrollRef} 
          style={{ maxHeight: 250, paddingHorizontal: 16 }}
          keyboardShouldPersistTaps="handled"
        >
          {messages.map(msg => (
            <View
              key={msg.id}
              style={{
                maxWidth: '85%',
                padding: 12,
                borderRadius: 12,
                marginBottom: 8,
                alignSelf: msg.role === 'user' ? 'flex-end' : 'flex-start',
                backgroundColor: msg.role === 'user' 
                  ? (isDark ? '#6366f1' : '#1a1a2e')
                  : (isDark ? '#0a0a0a' : '#f8f9fa'),
              }}
            >
              <Text style={{ 
                fontSize: 14, 
                color: msg.role === 'user' ? '#ffffff' : (isDark ? '#ffffff' : '#1a1a2e'),
                lineHeight: 20,
              }}>
                {msg.content}
              </Text>
            </View>
          ))}
          {loading && (
            <View style={{
              padding: 12,
              borderRadius: 12,
              marginBottom: 8,
              alignSelf: 'flex-start',
              backgroundColor: isDark ? '#0a0a0a' : '#f8f9fa',
            }}>
              <ActivityIndicator size="small" color={isDark ? '#a1a1aa' : '#6c757d'} />
            </View>
          )}
        </ScrollView>
      )}

      <View style={{
        flexDirection: 'row',
        padding: 12,
        borderTopWidth: 1,
        borderTopColor: isDark ? '#262626' : '#e5e7eb',
        gap: 8,
      }}>
        <TextInput
          style={{
            flex: 1,
            borderRadius: 20,
            paddingHorizontal: 16,
            paddingVertical: 10,
            fontSize: 14,
            borderWidth: 1,
            backgroundColor: isDark ? '#0a0a0a' : '#f8f9fa',
            borderColor: isDark ? '#262626' : '#e5e7eb',
            color: isDark ? '#ffffff' : '#1a1a2e',
          }}
          value={input}
          onChangeText={setInput}
          placeholder="Bir şey sor..."
          placeholderTextColor={isDark ? '#a1a1aa' : '#6c757d'}
          onFocus={() => setExpanded(true)}
          onSubmitEditing={sendMessage}
        />
        <TouchableOpacity
          style={{
            width: 40,
            height: 40,
            borderRadius: 20,
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: input.trim() ? (isDark ? '#6366f1' : '#1a1a2e') : (isDark ? '#262626' : '#e5e7eb'),
          }}
          onPress={sendMessage}
          disabled={!input.trim() || loading}
        >
          <Ionicons name="send" size={18} color="#fff" />
        </TouchableOpacity>
      </View>
    </View>
  );
};