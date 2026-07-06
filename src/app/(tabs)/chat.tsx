import React, { useState, useEffect, useRef } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, FlatList, KeyboardAvoidingView, Platform, Alert, ScrollView } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Send, MessageSquare, ShieldCheck, Sparkles } from 'lucide-react-native';
import { COLORS, SPACING, LAYOUT, SHADOWS } from '../../constants/theme';
import { useStore } from '../../context/store';
import { supabase, isSupabaseConfigured } from '../../services/supabase';
import LuxuryButton from '../../components/LuxuryButton';

interface ChatMessage {
  id: string;
  sender: 'client' | 'concierge';
  text: string;
  timestamp: string;
}

export default function ChatScreen() {
  const router = useRouter();
  const { user } = useStore();
  const insets = useSafeAreaInsets();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState('');
  const [loading, setLoading] = useState(false);
  const flatListRef = useRef<FlatList>(null);

  // 1. Load messages / set up subscription
  useEffect(() => {
    if (!user) return;

    if (isSupabaseConfigured && supabase) {
      fetchSupabaseMessages();
      
      // Subscribe to new messages
      const channel = supabase
        .channel(`chat_${user.id}`)
        .on(
          'postgres_changes',
          {
            event: 'INSERT',
            schema: 'public',
            table: 'messages',
            filter: `user_id=eq.${user.id}`,
          },
          (payload) => {
            const newMsg = payload.new;
            const parsedMsg: ChatMessage = {
              id: newMsg.id.toString(),
              sender: newMsg.sender === 'client' ? 'client' : 'concierge',
              text: newMsg.content,
              timestamp: new Date(newMsg.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            };
            setMessages((prev) => [...prev, parsedMsg]);
          }
        )
        .subscribe();

      return () => {
        supabase?.removeChannel(channel);
      };
    } else {
      // Mock mode initialization
      setMessages([
        {
          id: '1',
          sender: 'concierge',
          text: `Welcome, ${user.name}, to the Atelier Sanjh Design Concierge. How may we assist you with your fitting, silhouette selections, or heritage embroidery trials today?`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    }
  }, [user]);

  const fetchSupabaseMessages = async () => {
    if (!supabase || !user) return;
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('messages')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: true });

      if (error) {
        console.error('Fetch messages error:', error.message);
      } else if (data) {
        setMessages(
          data.map((m) => ({
            id: m.id.toString(),
            sender: m.sender === 'client' ? 'client' : 'concierge',
            text: m.content,
            timestamp: new Date(m.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          }))
        );
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSend = async () => {
    if (!inputText.trim() || !user) return;

    const userText = inputText.trim();
    setInputText('');

    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const localId = Date.now().toString();

    // 1. Add locally
    const clientMessage: ChatMessage = {
      id: localId,
      sender: 'client',
      text: userText,
      timestamp,
    };
    setMessages((prev) => [...prev, clientMessage]);

    // 2. Sync to Supabase or handle Mock response
    if (isSupabaseConfigured && supabase) {
      try {
        const { error } = await supabase.from('messages').insert([
          {
            user_id: user.id,
            content: userText,
            sender: 'client',
            created_at: new Date().toISOString(),
          },
        ]);
        if (error) {
          Alert.alert('Message Error', error.message);
        }
      } catch (e) {
        console.error(e);
      }
    } else {
      // Mock Response simulation
      setTimeout(() => {
        const botResponse: ChatMessage = {
          id: (Date.now() + 1).toString(),
          sender: 'concierge',
          text: `Thank you for sharing your thoughts on this design details. Our master draper is reviewing your fits. We will reach out shortly for a live coordination call.`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        };
        setMessages((prev) => [...prev, botResponse]);
      }, 1500);
    }
  };

  const handleQuickAction = (actionId: string) => {
    if (!user) return;
    
    if (actionId === 'whatsapp') {
      const text = `Hello Sanjh Boutique, I need live design help for my fitting coordinates.`;
      const url = `https://wa.me/919214517402?text=${encodeURIComponent(text)}`;
      Alert.alert(
        "WhatsApp Coordinator",
        "Open WhatsApp to chat with the master designer?",
        [
          { text: "Cancel", style: "cancel" },
          { 
            text: "Open WhatsApp", 
            onPress: () => {
              import('react-native').then(({ Linking }) => {
                Linking.openURL(url);
              });
            }
          }
        ]
      );
      return;
    }

    let userText = "";
    let botReply = "";

    if (actionId === 'measure') {
      userText = "I need help taking my bespoke measurements.";
      botReply = `To take accurate coordinates for Atelier garments:\n\n1. Chest/Bust: Wrap tape flat around the fullest part.\n2. Waist: Measure around the natural waistline (above navel).\n3. Hips: Stand heels together, measure widest hip level.\n4. Height: Stand straight against wall, measure floor to top of head.\n\nYou can input these in the Client Profile (Measurement Vault) to lock them to your couture inquiries.`;
    } else if (actionId === 'recommend') {
      userText = "Recommend styling for bridal and reception outfits.";
      botReply = `Our seasonal styling favorites are:\n\n• For Bridal: The Noor Jahan Red Lehenga (heavy raw silk, hand-sewn gold zari and pearls).\n• For Reception: The Twilight Reception Gown (liquid gold asymmetrical draped satin).\n• For Sangeet: The Shakuntala Ivory Lehenga.\n\nLet me know which silhouette captures your eye!`;
    } else if (actionId === 'status') {
      userText = "Inquire about fitting status.";
      botReply = `Your custom fitting status is currently: [Under Designer Review]. Our master draper is coordinating fabric yardage and embroidery layouts. We will send an SMS update once ready.`;
    }

    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const localId = Date.now().toString();
    const clientMessage: ChatMessage = {
      id: localId,
      sender: 'client',
      text: userText,
      timestamp,
    };
    
    setMessages((prev) => [...prev, clientMessage]);

    setTimeout(() => {
      const botMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'concierge',
        text: botReply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, botMessage]);
    }, 1000);
  };

  const renderMessage = ({ item }: { item: ChatMessage }) => {
    const isClient = item.sender === 'client';
    return (
      <View style={[styles.messageRow, isClient ? styles.messageRowClient : styles.messageRowConcierge]}>
        {!isClient && (
          <View style={styles.conciergeAvatar}>
            <Sparkles size={11} color={COLORS.gold} />
          </View>
        )}
        <View style={[
          styles.messageBubble,
          isClient ? styles.bubbleClient : styles.bubbleConcierge
        ]}>
          <Text style={[styles.messageText, isClient ? styles.textClient : styles.textConcierge]}>
            {item.text}
          </Text>
          <Text style={styles.messageTime}>{item.timestamp}</Text>
        </View>
      </View>
    );
  };

  if (!user) {
    return (
      <View style={[styles.safeArea, { paddingTop: Math.max(insets.top, 12) }]}>
        <View style={styles.unauthContainer}>
          <View style={[styles.iconContainer, SHADOWS.goldSoft]}>
            <MessageSquare size={32} color={COLORS.gold} />
          </View>
          <Text style={styles.unauthTitle}>DESIGN CONCIERGE</Text>
          <Text style={styles.unauthDesc}>
            Access a direct secure line with our master drapers, posturing consultants, and artisan coordinators. Secure your private fittings and customization preferences.
          </Text>
          <LuxuryButton
            title="Sign In to Access"
            variant="solid"
            onPress={() => router.push('/(auth)/login')}
            style={styles.signInBtn}
          />
        </View>
      </View>
    );
  }

  return (
    <View style={styles.safeArea}>
      {/* Concierge Header */}
      <View style={[styles.header, { paddingTop: Math.max(insets.top, 12) }]}>
        <View>
          <Text style={styles.headerTitle}>DESIGN CONCIERGE</Text>
          <View style={styles.statusRow}>
            <View style={styles.statusIndicator} />
            <Text style={styles.statusText}>Atelier Stylist Online</Text>
          </View>
        </View>
        <ShieldCheck size={18} color={COLORS.gold} />
      </View>

      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <FlatList
          ref={flatListRef}
          data={messages}
          keyExtractor={(item) => item.id}
          renderItem={renderMessage}
          contentContainerStyle={styles.chatList}
          onContentSizeChange={() => flatListRef.current?.scrollToEnd({ animated: true })}
          onLayout={() => flatListRef.current?.scrollToEnd({ animated: true })}
          showsVerticalScrollIndicator={false}
        />

        {/* Quick Help Actions Scroll */}
        <View style={styles.quickActionsContainer}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.quickActionsScroll}>
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => handleQuickAction('measure')}
              style={styles.quickActionPill}
            >
              <Text style={styles.quickActionText}>MEASUREMENT HELP 📏</Text>
            </TouchableOpacity>
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => handleQuickAction('recommend')}
              style={styles.quickActionPill}
            >
              <Text style={styles.quickActionText}>STYLING RECOMMENDATIONS 👗</Text>
            </TouchableOpacity>
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => handleQuickAction('status')}
              style={styles.quickActionPill}
            >
              <Text style={styles.quickActionText}>FITTING STATUS 📦</Text>
            </TouchableOpacity>
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => handleQuickAction('whatsapp')}
              style={styles.quickActionPill}
            >
              <Text style={styles.quickActionText}>WHATSAPP ASSISTANT 💬</Text>
            </TouchableOpacity>
          </ScrollView>
        </View>

        <View style={styles.inputContainer}>
          <View style={styles.inputWrapper}>
            <TextInput
              value={inputText}
              onChangeText={setInputText}
              placeholder="Speak with the Atelier coordinator..."
              placeholderTextColor={COLORS.mutedBrown}
              multiline
              style={styles.textInput}
            />
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={handleSend}
              disabled={!inputText.trim()}
              style={[
                styles.sendButton,
                !inputText.trim() && styles.sendButtonDisabled
              ]}
            >
              <Send size={15} color={inputText.trim() ? COLORS.white : COLORS.mutedBrown} />
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.ivory,
  },
  unauthContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: SPACING.xxl,
  },
  iconContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: COLORS.champagne,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.md,
    borderWidth: 0.5,
    borderColor: COLORS.border,
  },
  unauthTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.nearBlack,
    letterSpacing: 3,
    marginBottom: SPACING.sm,
  },
  unauthDesc: {
    fontSize: 11.5,
    color: COLORS.mutedBrown,
    textAlign: 'center',
    lineHeight: 18,
    marginBottom: SPACING.xl,
    fontWeight: '300',
  },
  signInBtn: {
    width: '100%',
  },
  header: {
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.lg,
    backgroundColor: COLORS.ivory,
    borderBottomWidth: 0.5,
    borderBottomColor: COLORS.border,
  },
  headerTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.nearBlack,
    letterSpacing: 2.5,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
  },
  statusIndicator: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.success,
    marginRight: 6,
  },
  statusText: {
    fontSize: 9,
    color: COLORS.mutedBrown,
    letterSpacing: 0.5,
    fontWeight: '500',
  },
  keyboardView: {
    flex: 1,
  },
  chatList: {
    padding: SPACING.lg,
  },
  messageRow: {
    flexDirection: 'row',
    marginBottom: SPACING.md,
    maxWidth: '85%',
  },
  messageRowClient: {
    alignSelf: 'flex-end',
    justifyContent: 'flex-end',
  },
  messageRowConcierge: {
    alignSelf: 'flex-start',
    justifyContent: 'flex-start',
  },
  conciergeAvatar: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: COLORS.nearBlack,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.sm,
    alignSelf: 'flex-end',
    borderWidth: 0.5,
    borderColor: COLORS.gold,
  },
  messageBubble: {
    borderRadius: LAYOUT.borderRadius.md,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    position: 'relative',
  },
  bubbleClient: {
    backgroundColor: COLORS.nearBlack,
    borderTopRightRadius: 2,
    borderWidth: 0.5,
    borderColor: COLORS.nearBlack,
  },
  bubbleConcierge: {
    backgroundColor: COLORS.white,
    borderTopLeftRadius: 2,
    borderWidth: 0.5,
    borderColor: 'rgba(197, 160, 89, 0.2)',
  },
  messageText: {
    fontSize: 12.5,
    lineHeight: 18,
  },
  textClient: {
    color: COLORS.ivory,
  },
  textConcierge: {
    color: COLORS.nearBlack,
  },
  messageTime: {
    fontSize: 8.5,
    color: COLORS.mutedBrown,
    alignSelf: 'flex-end',
    marginTop: 4,
    opacity: 0.7,
  },
  inputContainer: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.sm,
    paddingBottom: Platform.OS === 'ios' ? SPACING.xl : SPACING.lg,
    backgroundColor: COLORS.ivory,
    borderTopWidth: 0.5,
    borderTopColor: COLORS.border,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: LAYOUT.borderRadius.sm,
    borderWidth: 0.5,
    borderColor: COLORS.border,
    paddingLeft: SPACING.md,
    paddingRight: SPACING.xs,
    paddingVertical: SPACING.xs,
  },
  textInput: {
    flex: 1,
    fontSize: 13,
    color: COLORS.nearBlack,
    maxHeight: 80,
    paddingTop: 6,
    paddingBottom: 6,
  },
  sendButton: {
    width: 32,
    height: 32,
    borderRadius: LAYOUT.borderRadius.sm - 2,
    backgroundColor: COLORS.nearBlack,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendButtonDisabled: {
    backgroundColor: COLORS.champagne,
  },
  quickActionsContainer: {
    backgroundColor: COLORS.ivory,
    paddingVertical: SPACING.xs,
    borderTopWidth: 0.5,
    borderTopColor: COLORS.border,
  },
  quickActionsScroll: {
    paddingHorizontal: SPACING.lg,
    gap: SPACING.xs,
    paddingVertical: 2,
  },
  quickActionPill: {
    paddingHorizontal: SPACING.md,
    paddingVertical: 6,
    borderRadius: LAYOUT.borderRadius.sm,
    backgroundColor: COLORS.champagne,
    borderWidth: 0.5,
    borderColor: 'rgba(197, 160, 89, 0.15)',
  },
  quickActionText: {
    fontSize: 8.5,
    fontWeight: '600',
    color: COLORS.mutedBrown,
    letterSpacing: 1,
  },
});
