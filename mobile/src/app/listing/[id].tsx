import { router, useLocalSearchParams } from 'expo-router';
import React, { useState } from 'react';
import { Image, Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Button, Card, Label, Pill, SectionTitle } from '../../components/ui';
import { colors, shadow } from '../../constants/theme';
import { useApp } from '../../context/AppContext';
import { formatPeso, listings } from '../../data/listings';

export default function ListingDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const listing = listings.find((item) => item.id === id) ?? listings[0];
  const { savedIds, toggleSaved } = useApp();
  const [scoreOpen, setScoreOpen] = useState(false);
  const [viewingOpen, setViewingOpen] = useState(false);
  const saved = savedIds.includes(listing.id);
  return (
    <View style={styles.screen}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <View>
          <Image source={listing.image} style={{ width: '100%', height: 330, backgroundColor: colors.mint }} resizeMode="cover" />
          <Pressable style={[styles.roundButton, styles.back]} onPress={() => router.back()}><Text style={styles.roundGlyph}>‹</Text></Pressable>
          <Pressable style={[styles.roundButton, styles.favorite]} onPress={() => toggleSaved(listing.id)}><Text style={[styles.heart, saved && styles.heartSaved]}>{saved ? '♥' : '♡'}</Text></Pressable>
          <View style={styles.photoCount}><Text style={styles.photoCountText}>1 / 8 current photos</Text></View>
        </View>
        <View style={styles.body}>
          <View style={styles.areaRow}><Label>{listing.area}</Label><Pill label={listing.available} tone="green" /></View>
          <Text style={styles.title}>{listing.title}</Text><Text style={styles.meta}>{listing.type}  ·  {listing.beds}</Text>
          <Pressable style={styles.scoreCard} onPress={() => setScoreOpen(true)}>
            <View style={styles.scoreCircle}><Text style={styles.scoreValue}>{listing.score}</Text><Text style={styles.scoreOut}>/100</Text></View>
            <View style={{ flex: 1 }}><Text style={styles.scoreTitle}>Strong Roomie Score</Text><Text style={styles.scoreCopy}>Identity, listing, cost, and freshness evidence checked.</Text></View><Text style={styles.chevron}>›</Text>
          </Pressable>
          <SectionTitle title="The real monthly cost" action="Updated 4 days ago" />
          <Card style={styles.costCard}>
            {listing.costs.map((cost) => <View key={cost.label} style={styles.costRow}><Text style={styles.costLabel}>{cost.label}</Text><Text style={styles.costAmount}>{formatPeso(cost.amount)}</Text></View>)}
            <View style={styles.totalRow}><Text style={styles.totalLabel}>Estimated monthly total</Text><Text style={styles.totalAmount}>{formatPeso(listing.monthlyTotal)}</Text></View>
            <View style={styles.moveIn}><Text style={styles.moveInLabel}>Estimated move-in total</Text><Text style={styles.moveInAmount}>{formatPeso(listing.moveIn)}</Text></View>
          </Card>
          <SectionTitle title="Why this listing is trusted" />
          <Card style={styles.evidenceCard}>{listing.evidence.map((item) => <View key={item} style={styles.evidenceRow}><View style={styles.evidenceCheck}><Text style={styles.checkGlyph}>✓</Text></View><Text style={styles.evidenceText}>{item}</Text></View>)}<Text style={styles.evidenceNote}>Bahay shows what was checked and when. Verification reduces uncertainty; it is not a guarantee.</Text></Card>
          <SectionTitle title="Location confidence" />
          <Card style={styles.locationCard}><View style={styles.locationIcon}><Text style={styles.locationGlyph}>⌖</Text></View><View style={{ flex: 1 }}><Text style={styles.locationTitle}>{listing.commute}</Text><Text style={styles.locationCopy}>Near transit and daily essentials · Low reported flood exposure in this area</Text></View></Card>
          <SectionTitle title="Home details" />
          <View style={styles.detailGrid}>{[['Lease', '12 months'], ['Occupancy', listing.id === 'quezon-share' ? '3 housemates' : 'Entire place'], ['Deposit', '2 months'], ['Notice', '30 days']].map(([label, value]) => <View key={label} style={styles.detailCell}><Text style={styles.detailLabel}>{label}</Text><Text style={styles.detailValue}>{value}</Text></View>)}</View>
          <Pressable><Text style={styles.report}>⚑  Report this listing</Text></Pressable>
        </View>
      </ScrollView>
      <View style={styles.footer}><View><Text style={styles.footerPrice}>{formatPeso(listing.monthlyTotal)}</Text><Text style={styles.footerCaption}>estimated total / month</Text></View><Button label="Request viewing" onPress={() => setViewingOpen(true)} style={{ flex: 1 }} /></View>
      <ScoreModal visible={scoreOpen} onClose={() => setScoreOpen(false)} score={listing.score} />
      <ViewingModal visible={viewingOpen} onClose={() => setViewingOpen(false)} listingId={listing.id} />
    </View>
  );
}

function ScoreModal({ visible, onClose, score }: { visible: boolean; onClose: () => void; score: number }) {
  return <Modal transparent animationType="slide" visible={visible} onRequestClose={onClose}><Pressable style={styles.scrim} onPress={onClose}><Pressable style={styles.sheet} onPress={() => undefined}><View style={styles.handle} /><Label>EXPLAINABLE TRUST</Label><Text style={styles.sheetTitle}>How the {score} score is built</Text>{[['Identity & host', 96], ['Listing evidence', 92], ['Cost transparency', 100], ['Freshness', 80]].map(([label, value]) => <View key={String(label)} style={styles.factor}><View style={styles.factorTop}><Text style={styles.factorLabel}>{label}</Text><Text style={styles.factorValue}>{value}</Text></View><View style={styles.factorTrack}><View style={[styles.factorFill, { width: `${value}%` }]} /></View></View>)}<Text style={styles.sheetNote}>Scores surface evidence and missing information. They never promise safety, approval, or a successful rental.</Text><Button label="Got it" onPress={onClose} /></Pressable></Pressable></Modal>;
}

function ViewingModal({ visible, onClose, listingId }: { visible: boolean; onClose: () => void; listingId: string }) {
  const [sent, setSent] = useState(false);
  return <Modal transparent animationType="slide" visible={visible} onRequestClose={onClose}><View style={styles.scrim}><View style={styles.sheet}><View style={styles.handle} />{sent ? <><View style={styles.sentIcon}><Text style={styles.sentGlyph}>✓</Text></View><Text style={styles.sheetTitle}>Viewing request sent</Text><Text style={styles.sheetNote}>The host can confirm or suggest another time. Your request is now saved in the listing conversation.</Text><Button label="Open conversation" onPress={() => { onClose(); router.push(`/chat/${listingId}`); }} /></> : <><Label>SCHEDULE SAFELY</Label><Text style={styles.sheetTitle}>Choose a viewing time</Text><Text style={styles.sheetNote}>Your phone number stays private until you choose to share it.</Text><View style={styles.timeOptions}>{['Sat · 10:30 AM', 'Sat · 2:00 PM', 'Sun · 11:00 AM'].map((item, index) => <Pill key={item} label={item} tone={index === 0 ? 'green' : 'neutral'} />)}</View><Button label="Send request" onPress={() => setSent(true)} /><Button label="Not now" variant="ghost" onPress={onClose} style={{ marginTop: 9 }} /></>}</View></View></Modal>;
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.cream }, scrollContent: { paddingBottom: 118 }, roundButton: { position: 'absolute', top: 52, width: 44, height: 44, borderRadius: 22, backgroundColor: 'rgba(255,255,255,0.94)', alignItems: 'center', justifyContent: 'center' }, back: { left: 18 }, favorite: { right: 18 }, roundGlyph: { color: colors.ink, fontSize: 36, lineHeight: 36, marginTop: -3 }, heart: { color: colors.greenDark, fontSize: 25 }, heartSaved: { color: colors.coral }, photoCount: { position: 'absolute', right: 16, bottom: 14, backgroundColor: 'rgba(23,53,45,0.84)', paddingHorizontal: 11, paddingVertical: 7, borderRadius: 12 }, photoCountText: { color: colors.paper, fontSize: 10, fontWeight: '800' },
  body: { padding: 20 }, areaRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }, title: { color: colors.ink, fontSize: 28, lineHeight: 32, fontWeight: '900', letterSpacing: -0.8, marginTop: 9 }, meta: { color: colors.muted, marginTop: 6, marginBottom: 17 }, scoreCard: { backgroundColor: colors.greenDark, borderRadius: 22, padding: 15, flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 25 }, scoreCircle: { width: 58, height: 58, borderRadius: 20, backgroundColor: colors.mint, alignItems: 'center', justifyContent: 'center', flexDirection: 'row' }, scoreValue: { color: colors.greenDark, fontSize: 21, fontWeight: '900' }, scoreOut: { color: colors.green, fontSize: 8, marginTop: 8 }, scoreTitle: { color: colors.paper, fontWeight: '900', fontSize: 15 }, scoreCopy: { color: '#CDE1D8', fontSize: 10, lineHeight: 15, marginTop: 3 }, chevron: { color: colors.paper, fontSize: 27 },
  costCard: { marginBottom: 25 }, costRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 8 }, costLabel: { color: colors.muted, fontSize: 12 }, costAmount: { color: colors.ink, fontWeight: '800', fontSize: 12 }, totalRow: { flexDirection: 'row', justifyContent: 'space-between', borderTopWidth: 1, borderTopColor: colors.line, marginTop: 4, paddingTop: 13 }, totalLabel: { color: colors.ink, fontWeight: '900', fontSize: 13 }, totalAmount: { color: colors.greenDark, fontWeight: '900', fontSize: 17 }, moveIn: { flexDirection: 'row', justifyContent: 'space-between', backgroundColor: colors.amberLight, borderRadius: 12, padding: 11, marginTop: 12 }, moveInLabel: { color: '#78521B', fontSize: 10, fontWeight: '800' }, moveInAmount: { color: '#78521B', fontSize: 11, fontWeight: '900' },
  evidenceCard: { marginBottom: 25 }, evidenceRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 12 }, evidenceCheck: { width: 26, height: 26, borderRadius: 9, backgroundColor: colors.mint, alignItems: 'center', justifyContent: 'center' }, checkGlyph: { color: colors.greenDark, fontWeight: '900', fontSize: 12 }, evidenceText: { color: colors.ink, fontSize: 12, flex: 1 }, evidenceNote: { color: colors.muted, fontSize: 9, lineHeight: 14, borderTopWidth: 1, borderTopColor: colors.line, paddingTop: 11 },
  locationCard: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 25 }, locationIcon: { width: 44, height: 44, borderRadius: 14, backgroundColor: colors.mint, alignItems: 'center', justifyContent: 'center' }, locationGlyph: { color: colors.greenDark, fontSize: 23 }, locationTitle: { color: colors.ink, fontWeight: '900', fontSize: 13 }, locationCopy: { color: colors.muted, fontSize: 10, lineHeight: 15, marginTop: 3 }, detailGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 }, detailCell: { width: '48%', backgroundColor: colors.paper, borderRadius: 16, borderWidth: 1, borderColor: colors.line, padding: 13 }, detailLabel: { color: colors.muted, fontSize: 9, fontWeight: '800', textTransform: 'uppercase' }, detailValue: { color: colors.ink, fontWeight: '900', fontSize: 13, marginTop: 5 }, report: { color: colors.coral, fontSize: 11, fontWeight: '800', textAlign: 'center', marginTop: 27 },
  footer: { position: 'absolute', left: 0, right: 0, bottom: 0, backgroundColor: '#FFFEFB', borderTopWidth: 1, borderTopColor: colors.line, paddingHorizontal: 20, paddingTop: 13, paddingBottom: 25, flexDirection: 'row', alignItems: 'center', gap: 18, ...shadow }, footerPrice: { color: colors.ink, fontSize: 18, fontWeight: '900' }, footerCaption: { color: colors.muted, fontSize: 8, marginTop: 2 },
  scrim: { flex: 1, backgroundColor: 'rgba(9,27,21,0.45)', justifyContent: 'flex-end' }, sheet: { backgroundColor: colors.cream, borderTopLeftRadius: 28, borderTopRightRadius: 28, padding: 22, paddingBottom: 36 }, handle: { width: 42, height: 5, borderRadius: 3, backgroundColor: '#CAD4CE', alignSelf: 'center', marginBottom: 22 }, sheetTitle: { color: colors.ink, fontSize: 24, fontWeight: '900', letterSpacing: -0.7, marginTop: 6, marginBottom: 17 }, sheetNote: { color: colors.muted, fontSize: 11, lineHeight: 17, marginBottom: 18 }, factor: { marginBottom: 13 }, factorTop: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 5 }, factorLabel: { color: colors.ink, fontSize: 11, fontWeight: '800' }, factorValue: { color: colors.green, fontSize: 11, fontWeight: '900' }, factorTrack: { height: 6, backgroundColor: '#DDE6E1', borderRadius: 3, overflow: 'hidden' }, factorFill: { height: '100%', backgroundColor: colors.green }, timeOptions: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 19 }, sentIcon: { width: 60, height: 60, borderRadius: 20, backgroundColor: colors.mint, alignItems: 'center', justifyContent: 'center', marginBottom: 7 }, sentGlyph: { color: colors.greenDark, fontSize: 28, fontWeight: '900' },
});
