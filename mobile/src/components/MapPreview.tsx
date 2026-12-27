import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from '../constants/theme';
import { formatPeso, listings } from '../data/listings';

export function MapPreview({ selected, onSelect }: { selected: string; onSelect: (id: string) => void }) {
  return (
    <View style={styles.map}>
      <View style={[styles.road, styles.roadOne]} />
      <View style={[styles.road, styles.roadTwo]} />
      <View style={[styles.road, styles.roadThree]} />
      <View style={styles.water} />
      <Text style={styles.mapLabelOne}>MAKATI</Text>
      <Text style={styles.mapLabelTwo}>BGC</Text>
      <Text style={styles.mapLabelThree}>QUEZON CITY</Text>
      {listings.map((listing) => (
        <Pressable key={listing.id} style={[styles.pin, { left: `${listing.left}%`, top: `${listing.top}%` }, selected === listing.id && styles.pinSelected]} onPress={() => onSelect(listing.id)}>
          <Text style={[styles.pinText, selected === listing.id && styles.pinTextSelected]}>{formatPeso(listing.price / 1000)}k</Text>
        </Pressable>
      ))}
      <View style={styles.location}><View style={styles.locationDot} /></View>
    </View>
  );
}

const styles = StyleSheet.create({
  map: { height: 220, backgroundColor: '#E8EFE8', borderRadius: 24, overflow: 'hidden', borderWidth: 1, borderColor: '#D5E1DA' },
  road: { position: 'absolute', height: 12, width: '130%', backgroundColor: '#FBFCF8', borderWidth: 1, borderColor: '#DCE3DD' },
  roadOne: { top: 60, left: -35, transform: [{ rotate: '12deg' }] },
  roadTwo: { top: 132, left: -45, transform: [{ rotate: '-18deg' }] },
  roadThree: { top: 5, left: 95, width: 13, height: '120%', transform: [{ rotate: '8deg' }] },
  water: { position: 'absolute', right: -18, top: -20, width: 70, height: 290, borderRadius: 35, backgroundColor: '#D5E8ED' },
  mapLabelOne: { position: 'absolute', left: 128, top: 92, color: '#7E9188', fontSize: 10, fontWeight: '800', letterSpacing: 1.2 },
  mapLabelTwo: { position: 'absolute', right: 43, bottom: 28, color: '#7E9188', fontSize: 10, fontWeight: '800', letterSpacing: 1.2 },
  mapLabelThree: { position: 'absolute', left: 22, top: 28, color: '#7E9188', fontSize: 10, fontWeight: '800', letterSpacing: 1.2 },
  pin: { position: 'absolute', backgroundColor: colors.paper, borderRadius: 13, paddingHorizontal: 9, paddingVertical: 7, borderWidth: 1, borderColor: colors.line, transform: [{ translateX: -24 }, { translateY: -14 }] },
  pinSelected: { backgroundColor: colors.greenDark, borderColor: colors.greenDark, transform: [{ translateX: -27 }, { translateY: -16 }, { scale: 1.08 }] },
  pinText: { color: colors.ink, fontWeight: '900', fontSize: 11 },
  pinTextSelected: { color: colors.paper },
  location: { position: 'absolute', left: '49%', top: '48%', width: 26, height: 26, borderRadius: 13, backgroundColor: 'rgba(29,106,85,0.2)', alignItems: 'center', justifyContent: 'center' },
  locationDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: colors.green, borderWidth: 2, borderColor: colors.paper },
});
