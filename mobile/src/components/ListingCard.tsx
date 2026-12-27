import { router } from 'expo-router';
import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, shadow } from '../constants/theme';
import { formatPeso } from '../data/listings';
import { Listing } from '../types';
import { useApp } from '../context/AppContext';
import { Pill } from './ui';

export function ListingCard({ listing, compact = false }: { listing: Listing; compact?: boolean }) {
  const { savedIds, toggleSaved } = useApp();
  const saved = savedIds.includes(listing.id);
  return (
    <Pressable style={({ pressed }) => [styles.card, compact && styles.compactCard, pressed && styles.pressed]} onPress={() => router.push(`/listing/${listing.id}`)}>
      <View>
        <Image source={listing.image} style={[styles.image, compact && styles.compactImage]} resizeMode="cover" />
        <View style={styles.score}><Text style={styles.scoreText}>{listing.score}</Text></View>
        <Pressable hitSlop={12} style={styles.save} onPress={(event) => { event.stopPropagation(); toggleSaved(listing.id); }}>
          <Text style={[styles.saveText, saved && styles.saved]}>{saved ? '♥' : '♡'}</Text>
        </Pressable>
      </View>
      <View style={styles.body}>
        <Text style={styles.area}>{listing.area}</Text>
        <Text style={styles.title} numberOfLines={1}>{listing.title}</Text>
        <Text style={styles.meta}>{listing.type}  ·  {listing.beds}</Text>
        <View style={styles.priceRow}>
          <Text style={styles.price}>{formatPeso(listing.price)}<Text style={styles.month}> /mo</Text></Text>
          <Pill label={`${formatPeso(listing.monthlyTotal)} total`} tone="green" />
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: colors.paper, borderRadius: 24, overflow: 'hidden', borderWidth: 1, borderColor: colors.line, marginBottom: 16, ...shadow },
  compactCard: { width: 286, marginRight: 14 },
  pressed: { opacity: 0.88 },
  image: { width: '100%', height: 190, backgroundColor: colors.mint },
  compactImage: { height: 150 },
  body: { padding: 15 },
  score: { position: 'absolute', left: 12, top: 12, width: 42, height: 42, borderRadius: 14, backgroundColor: colors.greenDark, alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: colors.paper },
  scoreText: { color: colors.paper, fontWeight: '900', fontSize: 15 },
  save: { position: 'absolute', right: 12, top: 12, width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(255,255,255,0.94)', alignItems: 'center', justifyContent: 'center' },
  saveText: { fontSize: 25, color: colors.greenDark, marginTop: -2 },
  saved: { color: colors.coral },
  area: { color: colors.green, fontSize: 11, fontWeight: '800', textTransform: 'uppercase', letterSpacing: 0.7 },
  title: { color: colors.ink, fontSize: 18, fontWeight: '800', marginTop: 4 },
  meta: { color: colors.muted, fontSize: 12, marginTop: 5 },
  priceRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 12, gap: 8 },
  price: { color: colors.ink, fontSize: 17, fontWeight: '900' },
  month: { color: colors.muted, fontSize: 11, fontWeight: '600' },
});
