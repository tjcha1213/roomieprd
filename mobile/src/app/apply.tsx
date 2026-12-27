import { router } from 'expo-router';
import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { Button, Label, Pill, Screen } from '../components/ui';
import { colors } from '../constants/theme';

export default function ApplyScreen() {
  const [step, setStep] = useState(0);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [budget, setBudget] = useState('');
  const complete = step === 2;
  return (
    <Screen>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <Text style={styles.close} onPress={() => router.back()}>×</Text>
          <View style={styles.stepRow}>{[0, 1, 2].map((item) => <View key={item} style={[styles.step, item <= step && styles.stepActive]} />)}</View>
          {!complete ? (
            <>
              <Label>NEW RENTER · STEP {step + 1} OF 2</Label>
              <Text style={styles.title}>{step === 0 ? 'Let’s create your renter profile.' : 'What kind of home fits?'}</Text>
              <Text style={styles.subtitle}>{step === 0 ? 'This is a brand-new application. Your answers are not mixed with saved demo applicants.' : 'We use these details to explain fit and total cost—not to make approval guarantees.'}</Text>
              {step === 0 ? <><Field label="Legal name" value={name} onChangeText={setName} placeholder="Your full name" /><Field label="Email" value={email} onChangeText={setEmail} placeholder="you@example.com" keyboardType="email-address" /></> : <><Field label="Maximum total monthly cost" value={budget} onChangeText={setBudget} placeholder="₱30,000" /><Text style={styles.fieldLabel}>Preferred areas</Text><View style={styles.options}>{['Makati', 'BGC', 'Quezon City', 'Mandaluyong'].map((item, index) => <Pill key={item} label={item} tone={index < 2 ? 'green' : 'neutral'} />)}</View><Text style={styles.fieldLabel}>Move-in timing</Text><View style={styles.options}>{['Within 30 days', '1–3 months', 'Just browsing'].map((item, index) => <Pill key={item} label={item} tone={index === 1 ? 'green' : 'neutral'} />)}</View></>}
              <Button label={step === 0 ? 'Continue' : 'Create renter profile'} disabled={step === 0 ? !(name.trim() && email.includes('@')) : !budget.trim()} onPress={() => setStep(step + 1)} style={{ marginTop: 24 }} />
              {step === 1 ? <Button label="Back" variant="ghost" onPress={() => setStep(0)} style={{ marginTop: 10 }} /> : null}
            </>
          ) : (
            <View style={styles.success}>
              <View style={styles.successIcon}><Text style={styles.successCheck}>✓</Text></View><Label>PROFILE READY</Label><Text style={styles.title}>Welcome to Bahay, {name.split(' ')[0]}.</Text><Text style={styles.subtitle}>Your new renter application is ready. Identity verification remains a clearly marked demo step.</Text>
              <View style={styles.summary}><Text style={styles.summaryLabel}>Total monthly limit</Text><Text style={styles.summaryValue}>{budget}</Text><Text style={styles.summaryLabel}>Next recommended step</Text><Text style={styles.summaryValue}>Browse verified homes</Text></View>
              <Button label="Explore trusted homes" onPress={() => router.replace('/')} />
            </View>
          )}
        </ScrollView>
      </KeyboardAvoidingView>
    </Screen>
  );
}

function Field(props: React.ComponentProps<typeof TextInput> & { label: string }) { const { label, ...rest } = props; return <View style={styles.field}><Text style={styles.fieldLabel}>{label}</Text><TextInput {...rest} style={styles.input} placeholderTextColor="#91A098" autoCapitalize={label === 'Email' ? 'none' : 'words'} /></View>; }

const styles = StyleSheet.create({
  content: { padding: 22, paddingTop: 28, paddingBottom: 42 }, close: { alignSelf: 'flex-end', color: colors.muted, fontSize: 33, lineHeight: 33 }, stepRow: { flexDirection: 'row', gap: 6, marginVertical: 22 }, step: { flex: 1, height: 5, borderRadius: 3, backgroundColor: '#DEE6E1' }, stepActive: { backgroundColor: colors.green }, title: { color: colors.ink, fontSize: 30, lineHeight: 34, fontWeight: '900', letterSpacing: -1, marginTop: 7 }, subtitle: { color: colors.muted, lineHeight: 20, marginTop: 8, marginBottom: 22 }, field: { marginBottom: 15 }, fieldLabel: { color: colors.ink, fontSize: 12, fontWeight: '800', marginBottom: 8 }, input: { minHeight: 55, backgroundColor: colors.paper, borderWidth: 1, borderColor: colors.line, borderRadius: 16, paddingHorizontal: 15, color: colors.ink }, options: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 22 }, success: { paddingTop: 40 }, successIcon: { width: 72, height: 72, borderRadius: 25, backgroundColor: colors.mint, alignItems: 'center', justifyContent: 'center', marginBottom: 24 }, successCheck: { color: colors.greenDark, fontSize: 34, fontWeight: '900' }, summary: { backgroundColor: colors.paper, borderWidth: 1, borderColor: colors.line, borderRadius: 20, padding: 17, marginBottom: 20 }, summaryLabel: { color: colors.muted, fontSize: 10, fontWeight: '800', textTransform: 'uppercase', letterSpacing: 0.7, marginBottom: 4 }, summaryValue: { color: colors.ink, fontSize: 16, fontWeight: '900', marginBottom: 17 },
});
