import React, { PropsWithChildren } from 'react';
import { ActivityIndicator, Pressable, SafeAreaView, StyleProp, StyleSheet, Text, TextStyle, View, ViewStyle } from 'react-native';
import { colors, shadow } from '../constants/theme';

export function Screen({ children, style }: PropsWithChildren<{ style?: StyleProp<ViewStyle> }>) {
  return <SafeAreaView style={[styles.screen, style]}>{children}</SafeAreaView>;
}

export function SectionTitle({ title, action }: { title: string; action?: string }) {
  return (
    <View style={styles.sectionTitle}>
      <Text style={styles.sectionHeading}>{title}</Text>
      {action ? <Text style={styles.sectionAction}>{action}</Text> : null}
    </View>
  );
}

export function Pill({ label, tone = 'neutral' }: { label: string; tone?: 'neutral' | 'green' | 'amber' }) {
  return (
    <View style={[styles.pill, tone === 'green' && styles.pillGreen, tone === 'amber' && styles.pillAmber]}>
      <Text style={[styles.pillText, tone === 'green' && styles.pillTextGreen, tone === 'amber' && styles.pillTextAmber]}>{label}</Text>
    </View>
  );
}

export function Button({ label, onPress, variant = 'primary', disabled, style }: { label: string; onPress?: () => void; variant?: 'primary' | 'secondary' | 'ghost'; disabled?: boolean; style?: StyleProp<ViewStyle> }) {
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [styles.button, variant === 'secondary' && styles.buttonSecondary, variant === 'ghost' && styles.buttonGhost, disabled && styles.buttonDisabled, pressed && styles.pressed, style]}
    >
      <Text style={[styles.buttonText, variant !== 'primary' && styles.buttonTextSecondary]}>{label}</Text>
    </Pressable>
  );
}

export function Card({ children, style }: PropsWithChildren<{ style?: StyleProp<ViewStyle> }>) {
  return <View style={[styles.card, style]}>{children}</View>;
}

export function LoadingScreen() {
  return <View style={styles.loading}><ActivityIndicator color={colors.green} size="large" /></View>;
}

export function Label({ children, style }: PropsWithChildren<{ style?: StyleProp<TextStyle> }>) {
  return <Text style={[styles.label, style]}>{children}</Text>;
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.cream },
  sectionTitle: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 },
  sectionHeading: { color: colors.ink, fontSize: 20, fontWeight: '800', letterSpacing: -0.4 },
  sectionAction: { color: colors.green, fontSize: 13, fontWeight: '700' },
  pill: { backgroundColor: '#EFF2F0', borderRadius: 99, paddingHorizontal: 10, paddingVertical: 6, alignSelf: 'flex-start' },
  pillGreen: { backgroundColor: colors.mint },
  pillAmber: { backgroundColor: colors.amberLight },
  pillText: { color: colors.muted, fontSize: 11, fontWeight: '700' },
  pillTextGreen: { color: colors.greenDark },
  pillTextAmber: { color: '#8B5B12' },
  button: { minHeight: 50, paddingHorizontal: 20, borderRadius: 16, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.green },
  buttonSecondary: { backgroundColor: colors.mint, borderWidth: 1, borderColor: '#CBE5D8' },
  buttonGhost: { backgroundColor: 'transparent', borderWidth: 1, borderColor: colors.line },
  buttonDisabled: { opacity: 0.45 },
  buttonText: { color: colors.paper, fontSize: 15, fontWeight: '800' },
  buttonTextSecondary: { color: colors.greenDark },
  pressed: { opacity: 0.75, transform: [{ scale: 0.99 }] },
  card: { backgroundColor: colors.paper, borderRadius: 22, borderWidth: 1, borderColor: colors.line, padding: 16, ...shadow },
  label: { color: colors.muted, fontSize: 12, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 0.7 },
  loading: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.cream },
});
