import { router } from 'expo-router';
import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { Button, Label, Screen } from '../../components/ui';
import { colors } from '../../constants/theme';
import { useApp } from '../../context/AppContext';

export default function NewDemoProfileScreen() {
  const { profiles, addProfile } = useApp();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [budget, setBudget] = useState('');
  const [moveIn, setMoveIn] = useState('');
  const canSave = name.trim().length > 1 && email.includes('@') && budget.trim() && moveIn.trim() && profiles.length < 10;
  const save = () => {
    if (!canSave) return;
    if (addProfile({ name: name.trim(), email: email.trim(), budget: budget.trim(), moveIn: moveIn.trim() })) router.back();
  };
  return (
    <Screen>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <Text style={styles.close} onPress={() => router.back()}>×</Text>
          <Label>FICTIONAL DATA ONLY</Label><Text style={styles.title}>Add demo applicant</Text><Text style={styles.subtitle}>Create a simple profile for walkthroughs. Nothing is submitted or shared.</Text>
          <View style={styles.counter}><Text style={styles.counterValue}>{profiles.length}</Text><Text style={styles.counterText}> of 10 stored demo profiles</Text></View>
          <Field label="Full name" placeholder="e.g. Ana Reyes" value={name} onChangeText={setName} />
          <Field label="Email" placeholder="ana@example.test" value={email} onChangeText={setEmail} keyboardType="email-address" />
          <Field label="Monthly total budget" placeholder="e.g. ₱25,000" value={budget} onChangeText={setBudget} />
          <Field label="Target move-in" placeholder="e.g. January 2027" value={moveIn} onChangeText={setMoveIn} />
          <Button label="Store demo profile" disabled={!canSave} onPress={save} style={{ marginTop: 8 }} />
          <Text style={styles.note}>Demo profiles remain on this device and can be removed from Host → Profile.</Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </Screen>
  );
}

function Field(props: React.ComponentProps<typeof TextInput> & { label: string }) {
  const { label, ...inputProps } = props;
  return <View style={styles.field}><Text style={styles.fieldLabel}>{label}</Text><TextInput {...inputProps} placeholderTextColor="#91A098" style={styles.input} autoCapitalize={label === 'Email' ? 'none' : 'sentences'} /></View>;
}

const styles = StyleSheet.create({
  content: { padding: 22, paddingTop: 30, paddingBottom: 40 }, close: { alignSelf: 'flex-end', color: colors.muted, fontSize: 33, lineHeight: 33, marginBottom: 15 }, title: { color: colors.ink, fontSize: 30, fontWeight: '900', letterSpacing: -1, marginTop: 5 }, subtitle: { color: colors.muted, lineHeight: 20, marginTop: 6, marginBottom: 18 }, counter: { flexDirection: 'row', alignItems: 'baseline', backgroundColor: colors.mint, borderRadius: 17, padding: 15, marginBottom: 20 }, counterValue: { color: colors.greenDark, fontSize: 26, fontWeight: '900' }, counterText: { color: colors.greenDark, fontSize: 13, fontWeight: '700' }, field: { marginBottom: 15 }, fieldLabel: { color: colors.ink, fontSize: 12, fontWeight: '800', marginBottom: 7 }, input: { minHeight: 54, backgroundColor: colors.paper, borderRadius: 16, borderWidth: 1, borderColor: colors.line, paddingHorizontal: 15, color: colors.ink, fontSize: 14 }, note: { color: colors.muted, fontSize: 10, lineHeight: 15, textAlign: 'center', marginTop: 14 },
});
