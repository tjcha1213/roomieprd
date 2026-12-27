import React from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { ListingCard } from '../../components/ListingCard';
import { Button, Card, Label, Pill, Screen, SectionTitle } from '../../components/ui';
import { colors } from '../../constants/theme';
import { useApp } from '../../context/AppContext';
import { formatPeso, listings } from '../../data/listings';

export default function SavedScreen() {
  const { role, savedIds } = useApp();
  if (role === 'host') return <HostListings />;
  const saved = listings.filter((listing) => savedIds.includes(listing.id));
  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.content}>
        <Label>SHORTLIST</Label><Text style={styles.title}>Saved homes</Text><Text style={styles.subtitle}>Compare the whole cost, not just the headline rent.</Text>
        <View style={styles.summary}><Text style={styles.summaryText}>{saved.length} saved</Text><Text style={styles.summaryText}>Updated today</Text></View>
        {saved.length ? saved.map((listing) => <ListingCard key={listing.id} listing={listing} />) : <Card style={styles.empty}><Text style={styles.emptyIcon}>♡</Text><Text style={styles.emptyTitle}>Your shortlist is empty</Text><Text style={styles.emptyCopy}>Save trusted homes from Discover to compare them here.</Text></Card>}
      </ScrollView>
    </Screen>
  );
}

function HostListings() {
  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.headerRow}><View><Label>HOST INVENTORY</Label><Text style={styles.title}>Your listings</Text></View><Pressable style={styles.addButton}><Text style={styles.addText}>＋</Text></Pressable></View>
        <Card style={styles.qualityCard}><Text style={styles.qualityTitle}>Listing quality is your trust signal.</Text><Text style={styles.qualityCopy}>Complete costs and fresh evidence can improve visibility without making guarantees.</Text></Card>
        <SectionTitle title="Active" action="2 properties" />
        {listings.slice(0, 2).map((listing, index) => (
          <Card key={listing.id} style={styles.hostListing}>
            <Image source={listing.image} style={styles.thumb} />
            <View style={styles.listingBody}>
              <View style={styles.rowBetween}><Pill label={index ? 'Needs evidence' : 'Live'} tone={index ? 'amber' : 'green'} /><Text style={styles.more}>•••</Text></View>
              <Text style={styles.listingTitle}>{listing.title}</Text><Text style={styles.listingMeta}>{formatPeso(listing.monthlyTotal)} total monthly</Text>
              <View style={styles.completenessRow}><Text style={styles.completenessLabel}>Completeness</Text><Text style={styles.completenessValue}>{index ? 82 : 96}%</Text></View>
              <View style={styles.track}><View style={[styles.fill, { width: index ? '82%' : '96%' }]} /></View>
            </View>
          </Card>
        ))}
        <Button label="Create another listing" variant="secondary" />
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { padding: 20, paddingTop: 28, paddingBottom: 36 },
  title: { color: colors.ink, fontSize: 30, fontWeight: '900', letterSpacing: -1, marginTop: 5 },
  subtitle: { color: colors.muted, lineHeight: 20, marginTop: 6, marginBottom: 16 },
  summary: { flexDirection: 'row', justifyContent: 'space-between', borderTopWidth: 1, borderBottomWidth: 1, borderColor: colors.line, paddingVertical: 12, marginBottom: 18 },
  summaryText: { color: colors.muted, fontSize: 11, fontWeight: '800' },
  empty: { alignItems: 'center', paddingVertical: 36 }, emptyIcon: { fontSize: 42, color: colors.green }, emptyTitle: { fontSize: 18, fontWeight: '900', color: colors.ink, marginTop: 8 }, emptyCopy: { color: colors.muted, textAlign: 'center', lineHeight: 19, marginTop: 5 },
  headerRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18 },
  addButton: { width: 46, height: 46, borderRadius: 16, backgroundColor: colors.green, alignItems: 'center', justifyContent: 'center' }, addText: { color: colors.paper, fontSize: 27, fontWeight: '500', marginTop: -3 },
  qualityCard: { backgroundColor: colors.mintLight, marginBottom: 24, shadowOpacity: 0 }, qualityTitle: { color: colors.greenDark, fontSize: 16, fontWeight: '900' }, qualityCopy: { color: colors.muted, fontSize: 12, lineHeight: 18, marginTop: 5 },
  hostListing: { flexDirection: 'row', padding: 10, gap: 12, marginBottom: 12 }, thumb: { width: 108, height: 135, borderRadius: 16 }, listingBody: { flex: 1, paddingVertical: 3 }, rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }, more: { color: colors.muted, letterSpacing: 2 }, listingTitle: { color: colors.ink, fontWeight: '900', fontSize: 15, marginTop: 10 }, listingMeta: { color: colors.muted, fontSize: 11, marginTop: 4 }, completenessRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 14 }, completenessLabel: { color: colors.muted, fontSize: 10 }, completenessValue: { color: colors.green, fontSize: 10, fontWeight: '900' }, track: { height: 5, backgroundColor: '#E7EDE9', borderRadius: 4, marginTop: 5, overflow: 'hidden' }, fill: { height: '100%', backgroundColor: colors.green },
});
