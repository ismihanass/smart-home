
import React, { useMemo, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  useWindowDimensions,
  View,
} from 'react-native';
import { Language } from '../types';

interface LoginProps {
  onLogin: (name: string, email: string) => void;
  isDarkMode: boolean;
  language: Language;
}

const Login: React.FC<LoginProps> = ({ onLogin, isDarkMode, language }) => {
  const { width } = useWindowDimensions();
  const compact = width < 400;

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const copy = useMemo(
    () =>
      language === 'bs'
        ? {
            ecosystem: 'Ekosistem pametne kuce',
            fullName: 'Ime i prezime',
            email: 'Email adresa',
            required: 'Molimo unesite sva polja',
            enter: 'Udji u kontrolni centar',
            secure: 'Siguran pristup sistemu',
          }
        : {
            ecosystem: 'Smart Home Ecosystem',
            fullName: 'Full Name',
            email: 'Email Address',
            required: 'Please fill in all fields',
            enter: 'Enter Control Center',
            secure: 'Secure Terminal Access',
          },
    [language]
  );

  const handleSubmit = () => {
    if (!name || !email) {
      setError(copy.required);
      return;
    }
    setError('');
    onLogin(name, email);
  };

  const palette = isDarkMode
    ? {
        card: '#0f172a',
        border: '#1e293b',
        text: '#f8fafc',
        subText: '#94a3b8',
        fieldBg: '#020617',
        fieldBorder: '#1e293b',
        fieldPlaceholder: '#475569',
      }
    : {
        card: '#ffffff',
        border: '#e2e8f0',
        text: '#0f172a',
        subText: '#64748b',
        fieldBg: '#f8fafc',
        fieldBorder: '#cbd5e1',
        fieldPlaceholder: '#94a3b8',
      };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={styles.screen}
    >
      <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
        <View style={[styles.card, compact ? styles.cardCompact : null, { backgroundColor: palette.card, borderColor: palette.border }]}>
          <View style={styles.titleWrap}>
            <Text style={[styles.brand, compact ? styles.brandCompact : null]}>MSTS Home</Text>
            <Text style={[styles.subtitle, { color: palette.subText }]}>{copy.ecosystem}</Text>
          </View>

          <View style={styles.form}>
            <Text style={[styles.label, { color: palette.subText }]}>{copy.fullName}</Text>
            <TextInput
              value={name}
              onChangeText={setName}
              placeholder="John Doe"
              placeholderTextColor={palette.fieldPlaceholder}
              style={[
                styles.input,
                {
                  color: palette.text,
                  backgroundColor: palette.fieldBg,
                  borderColor: palette.fieldBorder,
                },
              ]}
            />

            <Text style={[styles.label, { color: palette.subText }]}>{copy.email}</Text>
            <TextInput
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
              keyboardType="email-address"
              placeholder="john@example.com"
              placeholderTextColor={palette.fieldPlaceholder}
              style={[
                styles.input,
                {
                  color: palette.text,
                  backgroundColor: palette.fieldBg,
                  borderColor: palette.fieldBorder,
                },
              ]}
            />

            {error ? <Text style={styles.errorText}>{error}</Text> : null}

            <Pressable onPress={handleSubmit} style={styles.ctaButton}>
              <Text style={styles.ctaText}>{copy.enter}</Text>
            </Pressable>
          </View>

          <Text style={[styles.footerText, { color: palette.subText }]}>{copy.secure}</Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    padding: 16,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  card: {
    borderWidth: 1,
    borderRadius: 24,
    padding: 22,
  },
  cardCompact: {
    padding: 16,
    borderRadius: 18,
  },
  titleWrap: {
    alignItems: 'center',
    marginBottom: 24,
  },
  brand: {
    fontSize: 34,
    fontWeight: '900',
    color: '#22d3ee',
    marginBottom: 6,
  },
  brandCompact: {
    fontSize: 28,
  },
  subtitle: {
    fontSize: 15,
    fontWeight: '600',
  },
  form: {
    gap: 10,
  },
  label: {
    fontSize: 13,
    fontWeight: '700',
    marginTop: 6,
  },
  input: {
    borderWidth: 1,
    borderRadius: 14,
    fontSize: 16,
    paddingVertical: 12,
    paddingHorizontal: 14,
  },
  errorText: {
    marginTop: 4,
    color: '#f87171',
    fontWeight: '600',
  },
  ctaButton: {
    marginTop: 16,
    backgroundColor: '#06b6d4',
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
  },
  ctaText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '800',
  },
  footerText: {
    textAlign: 'center',
    fontSize: 11,
    marginTop: 18,
    textTransform: 'uppercase',
    letterSpacing: 1,
    fontWeight: '600',
  },
});

export default Login;
