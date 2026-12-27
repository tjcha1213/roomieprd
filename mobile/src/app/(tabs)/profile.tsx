import { router } from 'expo-router';
import React from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Button, Card, Label, Pill, Screen, SectionTitle } from '../../components/ui';
import { colors } from '../../constants/theme';
import { useApp } from '../../context/AppContext';

export default function ProfileScreen() {
  const { role, setRole, profiles, removeProfile } = useApp();
  const host = role === 'host';
  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.content}>
        <Label>ACCOUNT & TRUST</Label><Text style={styles.title}>Profile</Text>
        <Card style={styles.identityCard}>
          <View style={styles.avatar}><Text style={styles.avatarText}>{host ? 'MS' : 'TC'}</Text><View style={styles.check}><Text style={styles.checkText}>✓</Text></View></View>
          <View style={{ flex: 1 }}><Text style={styles.name}>{host ? 'Maya Santos' : 'Tae Cha'}</Text><Text style={styles.email}>{host ? 'maya@bahay.demo' : 'tae@bahay.demo'}</Text><Pill label="Identity checked" tone="green" /></View>
        </Card>
        <Text style={styles.switchLabel}>YOU’RE USING BAHAY AS</Text>
        <View style={styles.roleSwitch}>
          <Pressable onPress={() => setRole('renter')} style={[styles.roleChoice, !host && styles.roleChoiceActive]}><Text style={[styles.roleText, !host && styles.roleTextActive]}>⌂  Renter</Text></Pressable>
          <Pressable onPress={() => setRole('host')} style={[styles.roleChoice, host && styles.roleChoiceActive]}><Text style={[styles.roleText, host && styles.roleTextActive]}>▦  Host</Text></Pressable>
        </View>
        {!host ? (
          <>
            <Card style={styles.applicationCard}>
              <Text style={styles.applicationKicker}>NEW TO BAHAY?</Text><Text style={styles.applicationTitle}>Open a fresh application</Text><Text style={styles.applicationCopy}>Start from zero, create your renter profile, and keep your application details separate from any demo data.</Text>
              <Button label="Start a new application" onPress={() => router.push('/apply')} />
            </Card>
            <SectionTitle title="Renter readiness" />
            {[
              ['Identity', 'Checked', true], ['Preferred move-in', 'Jan 2027', true], ['Budget', 'Add total monthly limit', false], ['Household', 'Just me', true],
            ].map(([label, value, complete]) => <Card key={String(label)} style={styles.settingRow}><View style={[styles.settingIcon, complete ? styles.iconDone : styles.iconTodo]}><Text style={styles.settingIconText}>{complete ? '✓' : '+'}</Text></View><View style={{ flex: 1 }}><Text style={styles.settingTitle}>{label}</Text><Text style={styles.settingValue}>{value}</Text></View><Text style={styles.chevron}>›</Text></Card>)}
          </>
        ) : (
          <>
            <View style={styles.demoHeader}><View><Text style={styles.demoTitle}>Demo applicants</Text><Text style={styles.demoCount}>{profiles.length} of 10 stored demo profiles</Text></View><Pressable disabled={profiles.length >= 10} onPress={() => router.push('/profile/new')} style={[styles.miniAdd, profiles.length >= 10 && styles.disabled]}><Text style={styles.miniAddText}>＋ Add</Text></Pressable></View>
            <View style={styles.track}><View style={[styles.fill, { width: `${profiles.length * 10}%` }]} /></View>
            {profiles.length === 0 ? <Card style={styles.empty}><Text style={styles.emptyTitle}>No demo profiles stored</Text><Text style={styles.emptyCopy}>Add up to ten fictional applicants to showcase the host review flow.</Text><Button label="Add first demo applicant" variant="secondary" onPress={() => router.push('/profile/new')} /></Card> : profiles.map((profile) => <Card key={profile.id} style={styles.profileRow}><View style={styles.initial}><Text style={styles.initialText}>{profile.name.split(' ').map((part) => part[0]).slice(0, 2).join('').toUpperCase()}</Text></View><View style={{ flex: 1 }}><Text style={styles.profileName}>{profile.name}</Text><Text style={styles.profileMeta}>{profile.budget} · {profile.moveIn}</Text></View><Pressable onPress={() => Alert.alert('Remove demo profile?', 'This only removes fictional data from this device.', [{ text: 'Cancel' }, { text: 'Remove', style: 'destructive', onPress: () => removeProfile(profile.id) }])}><Text style={styles.remove}>×</Text></Pressable></Card>)}
          </>
        )}
        <View style={styles.footerLinks}><Text style={styles.footerLink}>Safety center</Text><Text style={styles.footerLink}>Report an issue</Text><Text style={styles.footerLink}>Privacy</Text></View>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { padding: 20, paddingTop: 28, paddingBottom: 42 }, title: { color: colors.ink, fontSize: 30, fontWeight: '900', letterSpacing: -1, marginTop: 5, marginBottom: 17 },
  identityCard: { flexDirection: 'row', alignItems: 'center', gap: 14 }, avatar: { width: 62, height: 62, borderRadius: 22, backgroundColor: colors.greenDark, alignItems: 'center', justifyContent: 'center' }, avatarText: { color: colors.paper, fontSize: 18, fontWeight: '900' }, check: { position: 'absolute', right: -3, bottom: -3, width: 21, height: 21, borderRadius: 11, backgroundColor: colors.mint, alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: colors.paper }, checkText: { color: colors.greenDark, fontSize: 11, fontWeight: '900' }, name: { color: colors.ink, fontSize: 18, fontWeight: '900' }, email: { color: colors.muted, fontSize: 11, marginTop: 2, marginBottom: 8 },
  switchLabel: { color: colors.muted, fontSize: 10, fontWeight: '900', letterSpacing: 1.1, marginTop: 24, marginBottom: 8 }, roleSwitch: { flexDirection: 'row', backgroundColor: '#E8ECE9', borderRadius: 16, padding: 4, marginBottom: 22 }, roleChoice: { flex: 1, alignItems: 'center', paddingVertical: 12, borderRadius: 13 }, roleChoiceActive: { backgroundColor: colors.paper }, roleText: { color: colors.muted, fontWeight: '800', fontSize: 13 }, roleTextActive: { color: colors.greenDark },
  applicationCard: { backgroundColor: colors.greenDark, borderColor: colors.greenDark, marginBottom: 25 }, applicationKicker: { color: '#B9DDCE', fontSize: 10, fontWeight: '900', letterSpacing: 1.1 }, applicationTitle: { color: colors.paper, fontSize: 21, fontWeight: '900', marginTop: 6 }, applicationCopy: { color: '#D8EAE2', fontSize: 12, lineHeight: 18, marginTop: 6, marginBottom: 15 },
  settingRow: { flexDirection: 'row', alignItems: 'center', padding: 13, marginBottom: 9, gap: 11, shadowOpacity: 0.02 }, settingIcon: { width: 36, height: 36, borderRadius: 12, alignItems: 'center', justifyContent: 'center' }, iconDone: { backgroundColor: colors.mint }, iconTodo: { backgroundColor: colors.amberLight }, settingIconText: { color: colors.greenDark, fontWeight: '900' }, settingTitle: { color: colors.ink, fontWeight: '800', fontSize: 13 }, settingValue: { color: colors.muted, fontSize: 10, marginTop: 3 }, chevron: { color: colors.green, fontSize: 24 },
  demoHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }, demoTitle: { color: colors.ink, fontSize: 20, fontWeight: '900' }, demoCount: { color: colors.muted, fontSize: 11, marginTop: 3 }, miniAdd: { backgroundColor: colors.green, borderRadius: 13, paddingHorizontal: 13, paddingVertical: 10 }, miniAddText: { color: colors.paper, fontWeight: '800', fontSize: 12 }, disabled: { opacity: 0.4 }, track: { height: 7, backgroundColor: '#E3EAE6', borderRadius: 4, overflow: 'hidden', marginTop: 12, marginBottom: 15 }, fill: { height: '100%', backgroundColor: colors.green },
  empty: { alignItems: 'center', paddingVertical: 26 }, emptyTitle: { color: colors.ink, fontWeight: '900', fontSize: 17 }, emptyCopy: { color: colors.muted, fontSize: 12, lineHeight: 18, textAlign: 'center', marginTop: 5, marginBottom: 15 }, profileRow: { flexDirection: 'row', alignItems: 'center', gap: 11, marginBottom: 9, padding: 12 }, initial: { width: 40, height: 40, borderRadius: 14, backgroundColor: colors.mint, alignItems: 'center', justifyContent: 'center' }, initialText: { color: colors.greenDark, fontWeight: '900', fontSize: 12 }, profileName: { color: colors.ink, fontWeight: '900', fontSize: 13 }, profileMeta: { color: colors.muted, fontSize: 10, marginTop: 3 }, remove: { color: colors.muted, fontSize: 25, paddingHorizontal: 8 },
  footerLinks: { flexDirection: 'row', justifyContent: 'space-around', marginTop: 28, borderTopWidth: 1, borderTopColor: colors.line, paddingTop: 18 }, footerLink: { color: colors.muted, fontSize: 10, fontWeight: '700' },
});
