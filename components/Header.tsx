
import React from 'react';
import { Pressable, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { User, BluetoothStatus, Language } from '../types';

interface HeaderProps {
  user: User;
  onLogout: () => void;
  onBluetoothConnect: () => void;
  btStatus: BluetoothStatus;
  isDarkMode: boolean;
  onToggleTheme: () => void;
  language: Language;
  onLanguageChange: (language: Language) => void;
}

const Header: React.FC<HeaderProps> = ({
  user,
  onLogout,
  onBluetoothConnect,
  btStatus,
  isDarkMode,
  onToggleTheme,
  language,
  onLanguageChange,
}) => {
  const { width } = useWindowDimensions();
  const compact = width < 410;

  const copy =
    language === 'bs'
      ? {
          online: 'Sistem aktivan',
          themeTitle: isDarkMode ? 'Prebaci na svijetlu temu' : 'Prebaci na tamnu temu',
          pairing: 'Povezivanje...',
          connected: 'Povezano',
          sync: 'Sinhronizuj',
          signOut: 'Odjava',
        }
      : {
          online: 'Systems Online',
          themeTitle: isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode',
          pairing: 'Pairing...',
          connected: 'Connected',
          sync: 'Sync',
          signOut: 'Sign Out',
        };

  const palette = isDarkMode
    ? {
        bg: '#0f172a',
        border: '#1e293b',
        title: '#22d3ee',
        text: '#e2e8f0',
        subText: '#94a3b8',
        chipBg: '#020617',
      }
    : {
        bg: '#ffffff',
        border: '#e2e8f0',
        title: '#0891b2',
        text: '#0f172a',
        subText: '#64748b',
        chipBg: '#f8fafc',
      };

  return (
    <View style={[styles.wrap, { backgroundColor: palette.bg, borderColor: palette.border }]}>
      <View style={styles.topRow}>
        <View style={styles.brandWrap}>
          <View style={styles.avatarOuter}>
            <View style={[styles.avatarInner, { backgroundColor: palette.bg }]}>
              <Text style={[styles.avatarText, { color: palette.text }]}>{user.name.charAt(0).toUpperCase()}</Text>
            </View>
          </View>
          <View>
            <Text style={[styles.brandTitle, { color: palette.title }]}>MSTS Home</Text>
            {!compact ? <Text style={[styles.onlineText, { color: palette.subText }]}>{copy.online}</Text> : null}
          </View>
        </View>
        <View style={styles.actionsWrap}>
          <View style={[styles.languageWrap, { backgroundColor: palette.chipBg, borderColor: palette.border }]}>
            <Pressable
              onPress={() => onLanguageChange('en')}
              style={[styles.langButton, language === 'en' ? styles.langButtonActive : null]}
            >
              <Text style={[styles.langText, { color: palette.text }]}>EN</Text>
            </Pressable>
            <Pressable
              onPress={() => onLanguageChange('bs')}
              style={[styles.langButton, language === 'bs' ? styles.langButtonActive : null]}
            >
              <Text style={[styles.langText, { color: palette.text }]}>BS</Text>
            </Pressable>
          </View>

          <Pressable
            onPress={onToggleTheme}
            style={[styles.iconButton, { backgroundColor: palette.chipBg, borderColor: palette.border }]}
            accessibilityLabel={copy.themeTitle}
          >
            <Text style={[styles.iconText, { color: palette.text }]}>{isDarkMode ? 'SUN' : 'MOON'}</Text>
          </Pressable>

          <Pressable
            onPress={onLogout}
            style={[styles.iconButton, { backgroundColor: palette.chipBg, borderColor: palette.border }]}
            accessibilityLabel={copy.signOut}
          >
            <Text style={[styles.iconText, styles.logoutText]}>OUT</Text>
          </Pressable>
        </View>
      </View>

      <View style={styles.bottomRow}>
        <Pressable
          onPress={onBluetoothConnect}
          disabled={btStatus === 'connecting' || btStatus === 'connected'}
          style={[
            styles.syncButton,
            { borderColor: palette.border, backgroundColor: palette.chipBg },
            btStatus === 'connected' ? styles.syncConnected : null,
            btStatus === 'connecting' ? styles.syncConnecting : null,
          ]}
        >
          <Text style={[styles.syncText, { color: palette.text }]}>
            {btStatus === 'connecting' ? copy.pairing : btStatus === 'connected' ? copy.connected : copy.sync}
          </Text>
        </Pressable>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  wrap: {
    borderBottomWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 10,
    gap: 8,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  bottomRow: {
    width: '100%',
  },
  brandWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flexShrink: 1,
  },
  avatarOuter: {
    borderRadius: 14,
    padding: 2,
    backgroundColor: '#06b6d4',
  },
  avatarInner: {
    borderRadius: 12,
    width: 34,
    height: 34,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontWeight: '900',
    fontSize: 14,
  },
  brandTitle: {
    fontWeight: '900',
    fontSize: 18,
  },
  onlineText: {
    fontSize: 10,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  actionsWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  languageWrap: {
    flexDirection: 'row',
    borderWidth: 1,
    borderRadius: 10,
    overflow: 'hidden',
  },
  langButton: {
    paddingHorizontal: 8,
    paddingVertical: 6,
  },
  langButtonActive: {
    backgroundColor: '#06b6d4',
  },
  langText: {
    fontSize: 11,
    fontWeight: '800',
  },
  iconButton: {
    borderWidth: 1,
    borderRadius: 10,
    paddingVertical: 7,
    paddingHorizontal: 8,
  },
  iconText: {
    fontSize: 10,
    fontWeight: '800',
  },
  logoutText: {
    color: '#ef4444',
  },
  syncButton: {
    borderWidth: 1,
    borderRadius: 10,
    paddingVertical: 9,
    alignItems: 'center',
  },
  syncConnecting: {
    opacity: 0.6,
  },
  syncConnected: {
    borderColor: '#10b981',
  },
  syncText: {
    fontSize: 10,
    fontWeight: '800',
    textTransform: 'uppercase',
  },
});

export default Header;
