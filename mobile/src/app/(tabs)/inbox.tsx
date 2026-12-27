import { router } from 'expo-router';
import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Card, Label, Pill, Screen } from '../../components/ui';
import { colors } from '../../constants/theme';
import { useApp } from '../../context/AppContext';

const conversations = [
  { id: 'makati-loft', avatar: 'MS', name: 'Maya Santos', listing: 'Sunlit 1BR near Ayala', message: 'Yes, Saturday at 10:30 AM works.', time: '9:42 AM', unread: true, status: 'Viewing proposed' },
  { id: 'bgc-studio', avatar: 'JL', name: 'Jose Lim', listing: 'Calm furnished studio', message: 'The building allows one small pet.', time: 'Yesterday', unread: true, status: 'Host replied' },
  { id: 'quezon-share', avatar: 'NR', name: 'Nina Ramos', listing: 'Friendly townhouse share', message: 'Utilities average around ₱800.', time: 'Tue', unread: false, status: 'Open' },
];

export default function InboxScreen() {
  const { role } = useApp();
  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.content}>
        <Label>{role === 'host' ? 'INQUIRY PIPELINE' : 'LISTING-LINKED MESSAGES'}</Label>
        <Text style={styles.title}>{role === 'host' ? 'Inquiries' : 'Inbox'}</Text>
        <Text style={styles.subtitle}>{role === 'host' ? 'Keep every applicant tied to the right home and next step.' : 'Every conversation keeps the listing and viewing status in context.'}</Text>
        <View style={styles.filters}>{['All 7', 'Unread 2', 'Viewings 3'].map((item, index) => <Pill key={item} label={item} tone={index === 0 ? 'green' : 'neutral'} />)}</View>
        {conversations.map((item, index) => (
          <Pressable key={item.id} onPress={() => router.push(`/chat/${item.id}`)}>
            <Card style={styles.thread}>
              <View style={styles.avatar}><Text style={styles.avatarText}>{role === 'host' ? ['AR', 'PD', 'CS'][index] : item.avatar}</Text>{item.unread ? <View style={styles.unreadDot} /> : null}</View>
              <View style={styles.threadBody}>
                <View style={styles.threadTop}><Text style={styles.name}>{role === 'host' ? ['Ana Reyes', 'Paolo Dela Cruz', 'Camille Sy'][index] : item.name}</Text><Text style={styles.time}>{item.time}</Text></View>
                <Text style={styles.listing} numberOfLines={1}>{item.listing}</Text><Text style={[styles.message, item.unread && styles.messageUnread]} numberOfLines={1}>{role === 'host' && index === 0 ? 'Can I view the unit this Saturday?' : item.message}</Text>
                <View style={styles.statusRow}><Pill label={item.status} tone={index === 0 ? 'amber' : 'neutral'} /><Text style={styles.chevron}>›</Text></View>
              </View>
            </Card>
          </Pressable>
        ))}
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { padding: 20, paddingTop: 28, paddingBottom: 36 }, title: { color: colors.ink, fontSize: 30, fontWeight: '900', letterSpacing: -1, marginTop: 5 }, subtitle: { color: colors.muted, lineHeight: 20, marginTop: 6 }, filters: { flexDirection: 'row', gap: 8, marginVertical: 18 },
  thread: { flexDirection: 'row', gap: 12, marginBottom: 11, padding: 14, shadowOpacity: 0.04 }, avatar: { width: 47, height: 47, borderRadius: 17, backgroundColor: colors.mint, alignItems: 'center', justifyContent: 'center' }, avatarText: { color: colors.greenDark, fontWeight: '900' }, unreadDot: { position: 'absolute', right: -1, top: -1, width: 10, height: 10, borderRadius: 5, backgroundColor: colors.coral, borderWidth: 2, borderColor: colors.paper }, threadBody: { flex: 1 }, threadTop: { flexDirection: 'row', justifyContent: 'space-between', gap: 8 }, name: { color: colors.ink, fontWeight: '900', fontSize: 14 }, time: { color: colors.muted, fontSize: 9 }, listing: { color: colors.green, fontSize: 10, fontWeight: '800', marginTop: 3 }, message: { color: colors.muted, fontSize: 12, marginTop: 7 }, messageUnread: { color: colors.ink, fontWeight: '700' }, statusRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 10 }, chevron: { color: colors.green, fontSize: 23 },
});
