import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { ListingCard } from '../../components/ListingCard';
import { MapPreview } from '../../components/MapPreview';
import { Button, Card, Label, Pill, Screen, SectionTitle } from '../../components/ui';
import { colors } from '../../constants/theme';
import { useApp } from '../../context/AppContext';
import { listings } from '../../data/listings';

export default function HomeScreen() {
  const { role } = useApp();
  return role === 'host' ? <HostDashboard /> : <RenterDiscover />;
}

function RenterDiscover() {
  const [selected, setSelected] = useState(listings[0].id);
  const [query, setQuery] = useState('');
  const filtered = useMemo(() => listings.filter((item) => `${item.title} ${item.area}`.toLowerCase().includes(query.toLowerCase())), [query]);
  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.topRow}>
          <View>
            <Text style={styles.eyebrow}>METRO MANILA</Text>
            <Text style={styles.heroTitle}>Find a home you can trust.</Text>
          </View>
          <View style={styles.avatar}><Text style={styles.avatarText}>TC</Text></View>
        </View>
        <View style={styles.searchBox}>
          <Text style={styles.searchIcon}>⌕</Text>
          <TextInput accessibilityLabel="Search neighborhoods" placeholder="Neighborhood, commute, or landmark" placeholderTextColor="#819089" value={query} onChangeText={setQuery} style={styles.searchInput} />
          <Pressable style={styles.filterButton}><Text style={styles.filterGlyph}>☷</Text></Pressable>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
          {['Move in Jan', '≤ ₱30k total', 'Verified', 'Furnished'].map((item, index) => <Pill key={item} label={item} tone={index === 2 ? 'green' : 'neutral'} />)}
        </ScrollView>
        <View style={styles.mapHeader}><Text style={styles.resultCount}>{filtered.length} trusted homes</Text><Text style={styles.mapHint}>Map + list stay in sync</Text></View>
        <MapPreview selected={selected} onSelect={setSelected} />
        <View style={styles.sectionGap}>
          <SectionTitle title="Best matches" action="Sorted by Roomie Score" />
          {filtered.length ? filtered.map((listing) => <ListingCard key={listing.id} listing={listing} />) : <Card><Text style={styles.emptyTitle}>No exact matches yet</Text><Text style={styles.emptyBody}>Try a neighborhood like Makati, BGC, or Quezon City.</Text></Card>}
        </View>
      </ScrollView>
    </Screen>
  );
}

function HostDashboard() {
  const { profiles } = useApp();
  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.topRow}>
          <View><Text style={styles.eyebrow}>HOST WORKSPACE</Text><Text style={styles.heroTitle}>Good morning, Maya.</Text></View>
          <View style={styles.avatar}><Text style={styles.avatarText}>MS</Text></View>
        </View>
        <LinearGradient colors={[colors.greenDark, colors.green]} style={styles.hostHero}>
          <Text style={styles.hostHeroLabel}>THIS WEEK</Text>
          <Text style={styles.hostHeroTitle}>3 viewings need attention</Text>
          <Text style={styles.hostHeroText}>Confirm one request and complete a listing check to keep your response rate strong.</Text>
          <Pressable style={styles.lightButton}><Text style={styles.lightButtonText}>Review schedule  →</Text></Pressable>
        </LinearGradient>
        <View style={styles.statsRow}>
          <Card style={styles.statCard}><Text style={styles.statValue}>2</Text><Text style={styles.statLabel}>Active listings</Text><Text style={styles.statUp}>↑ 14% views</Text></Card>
          <Card style={styles.statCard}><Text style={styles.statValue}>7</Text><Text style={styles.statLabel}>Open inquiries</Text><Text style={styles.statWarm}>2 new today</Text></Card>
        </View>
        <SectionTitle title="Applicant demo store" action={`${profiles.length} of 10 stored demo profiles`} />
        <Card style={styles.storageCard}>
          <View style={styles.storageTop}><View style={styles.storageIcon}><Text style={styles.storageGlyph}>◎</Text></View><View style={{ flex: 1 }}><Text style={styles.storageTitle}>{profiles.length} of 10 stored demo profiles</Text><Text style={styles.storageCopy}>Add fictional applicants for stakeholder demos. Saved only on this device.</Text></View></View>
          <View style={styles.progressTrack}><View style={[styles.progressFill, { width: `${profiles.length * 10}%` }]} /></View>
          <Button label={profiles.length < 10 ? 'Add demo applicant' : 'Storage full'} disabled={profiles.length >= 10} onPress={() => router.push('/profile/new')} />
        </Card>
        <View style={styles.sectionGap}>
          <SectionTitle title="Today’s priorities" />
          {[
            ['Viewing request', 'Ana Reyes · Sunlit 1BR', 'Confirm by 4:00 PM'],
            ['Listing evidence', 'BGC studio photo check', '1 item missing'],
            ['New inquiry', 'Paolo asked about pets', 'Reply suggested'],
          ].map(([type, title, detail]) => <Card key={title} style={styles.taskCard}><View style={styles.taskDot} /><View style={{ flex: 1 }}><Label>{type}</Label><Text style={styles.taskTitle}>{title}</Text><Text style={styles.taskDetail}>{detail}</Text></View><Text style={styles.chevron}>›</Text></Card>)}
        </View>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { padding: 20, paddingBottom: 28 },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginTop: 12, marginBottom: 20 },
  eyebrow: { color: colors.green, fontSize: 11, fontWeight: '900', letterSpacing: 1.3, marginBottom: 6 },
  heroTitle: { color: colors.ink, fontSize: 30, lineHeight: 34, fontWeight: '900', letterSpacing: -1.1, maxWidth: 280 },
  avatar: { width: 44, height: 44, borderRadius: 22, backgroundColor: colors.mint, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: '#CBE4D7' },
  avatarText: { color: colors.greenDark, fontWeight: '900', fontSize: 13 },
  searchBox: { minHeight: 58, borderRadius: 18, backgroundColor: colors.paper, borderWidth: 1, borderColor: colors.line, flexDirection: 'row', alignItems: 'center', paddingLeft: 16 },
  searchIcon: { fontSize: 25, color: colors.green, marginRight: 9, transform: [{ rotate: '-15deg' }] },
  searchInput: { flex: 1, color: colors.ink, fontSize: 14, paddingVertical: 16 },
  filterButton: { width: 46, height: 46, marginRight: 6, borderRadius: 15, backgroundColor: colors.greenDark, alignItems: 'center', justifyContent: 'center' },
  filterGlyph: { color: colors.paper, fontSize: 20 },
  chips: { gap: 8, paddingVertical: 14 },
  mapHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 5, marginBottom: 10 },
  resultCount: { color: colors.ink, fontWeight: '800', fontSize: 15 },
  mapHint: { color: colors.muted, fontSize: 10 },
  sectionGap: { marginTop: 26 },
  emptyTitle: { color: colors.ink, fontWeight: '800', fontSize: 18 },
  emptyBody: { color: colors.muted, marginTop: 5, lineHeight: 20 },
  hostHero: { borderRadius: 26, padding: 22, marginBottom: 14 },
  hostHeroLabel: { color: '#BDE1D1', fontSize: 10, fontWeight: '900', letterSpacing: 1.2 },
  hostHeroTitle: { color: colors.paper, fontSize: 24, lineHeight: 28, fontWeight: '900', marginTop: 7 },
  hostHeroText: { color: '#DCECE5', fontSize: 13, lineHeight: 19, marginTop: 7, maxWidth: 330 },
  lightButton: { marginTop: 17, alignSelf: 'flex-start', backgroundColor: colors.paper, borderRadius: 13, paddingHorizontal: 15, paddingVertical: 11 },
  lightButtonText: { color: colors.greenDark, fontWeight: '800', fontSize: 12 },
  statsRow: { flexDirection: 'row', gap: 12, marginBottom: 26 },
  statCard: { flex: 1, padding: 16 },
  statValue: { color: colors.ink, fontSize: 28, fontWeight: '900' },
  statLabel: { color: colors.muted, fontSize: 11, fontWeight: '700', marginTop: 2 },
  statUp: { color: colors.green, fontSize: 10, fontWeight: '800', marginTop: 10 },
  statWarm: { color: '#A36A16', fontSize: 10, fontWeight: '800', marginTop: 10 },
  storageCard: { marginBottom: 8 },
  storageTop: { flexDirection: 'row', gap: 12, marginBottom: 15 },
  storageIcon: { width: 44, height: 44, borderRadius: 14, backgroundColor: colors.mint, alignItems: 'center', justifyContent: 'center' },
  storageGlyph: { color: colors.green, fontSize: 22, fontWeight: '900' },
  storageTitle: { color: colors.ink, fontSize: 16, fontWeight: '900' },
  storageCopy: { color: colors.muted, fontSize: 12, lineHeight: 17, marginTop: 3 },
  progressTrack: { height: 7, backgroundColor: '#E8EEEA', borderRadius: 4, overflow: 'hidden', marginBottom: 15 },
  progressFill: { height: '100%', backgroundColor: colors.green, borderRadius: 4 },
  taskCard: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 10, padding: 14, shadowOpacity: 0.03 },
  taskDot: { width: 9, height: 9, borderRadius: 5, backgroundColor: colors.amber },
  taskTitle: { color: colors.ink, fontSize: 14, fontWeight: '800', marginTop: 3 },
  taskDetail: { color: colors.muted, fontSize: 11, marginTop: 3 },
  chevron: { color: colors.green, fontSize: 28, fontWeight: '400' },
});
