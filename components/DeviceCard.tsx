
import React from 'react';
import { Pressable, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { Device, Language } from '../types';
import { sendCommand } from '../services/bluetoothService';

interface DeviceCardProps {
  device: Device;
  onToggle: () => void;
  isDarkMode: boolean;
  language: Language;
  roomLabel: string;
  displayName: string;
}

const DeviceCard: React.FC<DeviceCardProps> = ({
  device,
  onToggle,
  isDarkMode,
  language,
  roomLabel,
  displayName,
}) => {
  const { width } = useWindowDimensions();
  const compact = width < 420;

  const handleToggle = async () => {
    const newState = !device.isOn;
    onToggle();
    await sendCommand(device.id, newState);
  };

  const getIcon = (): string => {
    switch (device.type) {
      case 'light':
        return 'LGT';
      case 'fireplace':
        return 'FIR';
      case 'outlet':
        return 'OUT';
      default:
        return 'SEC';
    }
  };

  const palette = isDarkMode
    ? {
        cardOn: '#0f172a',
        cardOff: '#0f172a',
        cardBorderOn: '#22d3ee',
        cardBorderOff: '#1e293b',
        textOn: '#f8fafc',
        textOff: '#94a3b8',
        badgeOn: '#06b6d4',
        badgeOff: '#1e293b',
      }
    : {
        cardOn: '#ffffff',
        cardOff: '#ffffff',
        cardBorderOn: '#06b6d4',
        cardBorderOff: '#e2e8f0',
        textOn: '#0f172a',
        textOff: '#64748b',
        badgeOn: '#0891b2',
        badgeOff: '#cbd5e1',
      };

  const copy =
    language === 'bs'
      ? { active: 'Aktivno', standby: 'Mirovanje' }
      : { active: 'Active', standby: 'Standby' };

  return (
    <Pressable
      style={[
        styles.card,
        compact ? styles.cardCompact : null,
        {
          backgroundColor: device.isOn ? palette.cardOn : palette.cardOff,
          borderColor: device.isOn ? palette.cardBorderOn : palette.cardBorderOff,
        },
      ]}
      onPress={handleToggle}
    >
      <View style={styles.rowTop}>
        <View style={[styles.iconWrap, { backgroundColor: device.isOn ? palette.badgeOn : palette.badgeOff }]}>
          <Text style={styles.iconText}>{getIcon()}</Text>
        </View>
        <View style={[styles.toggleTrack, device.isOn ? styles.toggleTrackOn : styles.toggleTrackOff]}>
          <View style={[styles.toggleDot, device.isOn ? styles.toggleOn : styles.toggleOff]} />
        </View>
      </View>

      <View style={styles.rowBottom}>
        <Text style={[styles.title, compact ? styles.titleCompact : null, { color: device.isOn ? palette.textOn : palette.textOff }]}>
          {displayName}
        </Text>
        <Text style={[styles.subtitle, { color: device.isOn ? palette.badgeOn : palette.textOff }]}>
          {device.isOn ? copy.active : copy.standby} | {roomLabel}
        </Text>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: 24,
    borderWidth: 1,
    padding: 16,
    minHeight: 170,
    justifyContent: 'space-between',
  },
  cardCompact: {
    minHeight: 140,
    borderRadius: 18,
    padding: 14,
  },
  rowTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  rowBottom: {
    marginTop: 10,
    gap: 4,
  },
  iconWrap: {
    width: 52,
    height: 52,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconText: {
    color: '#ffffff',
    fontWeight: '800',
  },
  toggleTrack: {
    width: 52,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    paddingHorizontal: 3,
  },
  toggleTrackOn: {
    backgroundColor: '#22d3ee',
  },
  toggleTrackOff: {
    backgroundColor: '#475569',
  },
  toggleDot: {
    width: 21,
    height: 21,
    borderRadius: 11,
    backgroundColor: '#ffffff',
  },
  toggleOn: {
    alignSelf: 'flex-end',
  },
  toggleOff: {
    alignSelf: 'flex-start',
  },
  title: {
    fontSize: 18,
    fontWeight: '800',
  },
  titleCompact: {
    fontSize: 16,
  },
  subtitle: {
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
});

export default DeviceCard;
