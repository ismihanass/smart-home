
import React, { useMemo, useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { User, Device, BluetoothStatus, Language } from '../types';
import DeviceCard from './DeviceCard';
import Header from './Header';
import { connectToDevice } from '../services/bluetoothService';

interface DashboardProps {
  user: User;
  onLogout: () => void;
  isDarkMode: boolean;
  onToggleTheme: () => void;
  language: Language;
  onLanguageChange: (language: Language) => void;
}

type RoomId = 'living-room' | 'kitchen' | 'bedroom' | 'bathroom' | 'parking';

const ROOMS: Array<{ id: RoomId; labelEn: string; labelBs: string }> = [
  { id: 'living-room', labelEn: 'Living Room', labelBs: 'Dnevna soba' },
  { id: 'kitchen', labelEn: 'Kitchen', labelBs: 'Kuhinja' },
  { id: 'bedroom', labelEn: 'Bedroom', labelBs: 'Spavaca soba' },
  { id: 'bathroom', labelEn: 'Bathroom', labelBs: 'Kupatilo' },
  { id: 'parking', labelEn: 'Parking', labelBs: 'Parking' },
];

// Localized labels per device id so EN/BS switch updates device names too.
const INITIAL_DEVICES: Device[] = [
  { id: 'living-1', name: 'Ceiling Light', type: 'light', isOn: false, room: 'living-room' },
  { id: 'living-2', name: 'Corner Light', type: 'light', isOn: false, room: 'living-room' },
  { id: 'kitchen-1', name: 'Main Light', type: 'light', isOn: false, room: 'kitchen' },
  { id: 'kitchen-2', name: 'Counter Light', type: 'light', isOn: false, room: 'kitchen' },
  { id: 'bedroom-1', name: 'Bedside Light', type: 'light', isOn: false, room: 'bedroom' },
  { id: 'bedroom-2', name: 'Wardrobe Light', type: 'light', isOn: false, room: 'bedroom' },
  { id: 'bedroom-fireplace', name: 'Fireplace', type: 'fireplace', isOn: false, room: 'bedroom' },
  { id: 'bathroom-1', name: 'Mirror Light', type: 'light', isOn: false, room: 'bathroom' },
  { id: 'bathroom-2', name: 'Shower Light', type: 'light', isOn: false, room: 'bathroom' },
  { id: 'parking-1', name: 'Porch Light Left', type: 'light', isOn: false, room: 'parking' },
  { id: 'parking-2', name: 'Porch Light Right', type: 'light', isOn: false, room: 'parking' },
];

// Keep translations near ids to avoid hardcoding strings in render blocks.
const DEVICE_LABELS: Record<string, { en: string; bs: string }> = {
  'living-1': { en: 'Ceiling Light', bs: 'Plafonsko svjetlo' },
  'living-2': { en: 'Corner Light', bs: 'Ugaono svjetlo' },
  'kitchen-1': { en: 'Main Light', bs: 'Glavno svjetlo' },
  'kitchen-2': { en: 'Counter Light', bs: 'Svjetlo iznad pulta' },
  'bedroom-1': { en: 'Bedside Light', bs: 'Svjetlo pored kreveta' },
  'bedroom-2': { en: 'Wardrobe Light', bs: 'Svjetlo ormara' },
  'bedroom-fireplace': { en: 'Fireplace', bs: 'Kamin' },
  'bathroom-1': { en: 'Mirror Light', bs: 'Svjetlo ogledala' },
  'bathroom-2': { en: 'Shower Light', bs: 'Svjetlo tus kabine' },
  'parking-1': { en: 'Porch Light Left', bs: 'Veranda svjetlo lijevo' },
  'parking-2': { en: 'Porch Light Right', bs: 'Veranda svjetlo desno' },
};

const Dashboard: React.FC<DashboardProps> = ({
  user,
  onLogout,
  isDarkMode,
  onToggleTheme,
  language,
  onLanguageChange,
}) => {
  const { width } = useWindowDimensions();
  const compact = width < 420;

  const [devices, setDevices] = useState<Device[]>(INITIAL_DEVICES);
  const [selectedRoom, setSelectedRoom] = useState<RoomId | null>(null);
  const [btStatus, setBtStatus] = useState<BluetoothStatus>('disconnected');
  const copy =
    language === 'bs'
      ? {
          hello: 'Zdravo',
          chooseRoom: 'odaberi sobu',
          roomHint: 'Odaberi sobu za upravljanje uredjajima.',
          room: 'Soba',
          roomControls: 'Kontrole sobe',
          changeRoom: 'Promijeni sobu',
        }
      : {
          hello: 'Hi',
          chooseRoom: 'choose a room',
          roomHint: 'Select one room to control its devices.',
          room: 'Room',
          roomControls: 'Room Controls',
          changeRoom: 'Change Room',
        };

  const handleToggle = (deviceId: string) => {
    setDevices((prev) =>
      prev.map((d) =>
        d.id === deviceId ? { ...d, isOn: !d.isOn } : d
      )
    );
  };

  const handleBluetoothConnect = async () => {
    setBtStatus('connecting');
    const success = await connectToDevice('Main Hub');
    if (success) {
      setBtStatus('connected');
    } else {
      setBtStatus('disconnected');
    }
  };

  const selectedRoomLabel = useMemo(() => {
    if (!selectedRoom) {
      return '';
    }
    const room = ROOMS.find((item) => item.id === selectedRoom);
    if (!room) {
      return '';
    }
    return language === 'bs' ? room.labelBs : room.labelEn;
  }, [language, selectedRoom]);

  const selectedRoomDevices = useMemo(
    () => devices.filter((device) => device.room === selectedRoom),
    [devices, selectedRoom]
  );

  const roomLabelById = useMemo(
    () =>
      ROOMS.reduce<Record<RoomId, string>>((acc, room) => {
        acc[room.id] = language === 'bs' ? room.labelBs : room.labelEn;
        return acc;
      }, {} as Record<RoomId, string>),
    [language]
  );

  const palette = isDarkMode
    ? {
        bg: '#020617',
        card: '#0f172a',
        border: '#1e293b',
        text: '#f8fafc',
        subText: '#94a3b8',
      }
    : {
        bg: '#f8fafc',
        card: '#ffffff',
        border: '#e2e8f0',
        text: '#0f172a',
        subText: '#64748b',
      };

  return (
    <View style={[styles.container, { backgroundColor: palette.bg }]}>
      <Header
        user={user}
        onLogout={onLogout}
        onBluetoothConnect={handleBluetoothConnect}
        btStatus={btStatus}
        isDarkMode={isDarkMode}
        onToggleTheme={onToggleTheme}
        language={language}
        onLanguageChange={onLanguageChange}
      />

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {!selectedRoom ? (
          <View>
            <View style={styles.heroWrap}>
              <Text style={[styles.heroTitle, compact ? styles.heroTitleCompact : null, { color: palette.text }]}>
                {copy.hello} {user.name.split(' ')[0]}, {copy.chooseRoom}
              </Text>
              <Text style={[styles.heroText, compact ? styles.heroTextCompact : null, { color: palette.subText }]}>
                {copy.roomHint}
              </Text>
            </View>

            <View style={styles.roomGrid}>
              {ROOMS.map((room) => (
                <Pressable
                  key={room.id}
                  onPress={() => setSelectedRoom(room.id)}
                  style={[
                    styles.roomCard,
                    compact ? styles.roomCardCompact : null,
                    { backgroundColor: palette.card, borderColor: palette.border },
                  ]}
                >
                  <Text style={[styles.roomLabel, { color: palette.subText }]}>{copy.room}</Text>
                  <Text style={[styles.roomName, { color: palette.text }]}>
                    {language === 'bs' ? room.labelBs : room.labelEn}
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>
        ) : (
          <View>
            <View style={[styles.roomHeader, compact ? styles.roomHeaderCompact : null]}>
              <View style={styles.roomHeaderTitleWrap}>
                <Text style={[styles.roomControls, { color: palette.subText }]}>{copy.roomControls}</Text>
                <Text style={[styles.selectedRoomTitle, compact ? styles.selectedRoomTitleCompact : null, { color: palette.text }]}>
                  {selectedRoomLabel}
                </Text>
              </View>
              <Pressable
                onPress={() => setSelectedRoom(null)}
                style={[
                  styles.changeRoomButton,
                  compact ? styles.changeRoomButtonCompact : null,
                  { backgroundColor: palette.card, borderColor: palette.border },
                ]}
              >
                <Text style={[styles.changeRoomText, { color: palette.text }]}>{copy.changeRoom}</Text>
              </Pressable>
            </View>

            <View style={styles.deviceGrid}>
              {selectedRoomDevices.map((device) => (
                <DeviceCard
                  key={device.id}
                  device={device}
                  onToggle={() => handleToggle(device.id)}
                  isDarkMode={isDarkMode}
                  language={language}
                  roomLabel={roomLabelById[device.room as RoomId] ?? device.room}
                  displayName={DEVICE_LABELS[device.id]?.[language] ?? device.name}
                />
              ))}
            </View>
          </View>
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 32,
  },
  heroWrap: {
    marginBottom: 18,
  },
  heroTitle: {
    fontSize: 30,
    fontWeight: '900',
    lineHeight: 36,
    marginBottom: 8,
  },
  heroText: {
    fontSize: 15,
    fontWeight: '500',
  },
  heroTitleCompact: {
    fontSize: 24,
    lineHeight: 30,
  },
  heroTextCompact: {
    fontSize: 14,
  },
  roomGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  roomCard: {
    borderWidth: 1,
    borderRadius: 20,
    paddingVertical: 18,
    paddingHorizontal: 16,
    width: '48%',
  },
  roomCardCompact: {
    width: '100%',
    paddingVertical: 14,
    borderRadius: 16,
  },
  roomLabel: {
    textTransform: 'uppercase',
    fontSize: 11,
    fontWeight: '700',
    marginBottom: 4,
  },
  roomName: {
    fontSize: 21,
    fontWeight: '800',
  },
  roomHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
    gap: 10,
  },
  roomHeaderCompact: {
    alignItems: 'flex-start',
    flexDirection: 'column',
    gap: 8,
  },
  roomHeaderTitleWrap: {
    flexShrink: 1,
  },
  roomControls: {
    textTransform: 'uppercase',
    fontSize: 11,
    fontWeight: '700',
    marginBottom: 5,
  },
  selectedRoomTitle: {
    fontSize: 30,
    fontWeight: '900',
  },
  selectedRoomTitleCompact: {
    fontSize: 24,
  },
  changeRoomButton: {
    borderWidth: 1,
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 12,
  },
  changeRoomButtonCompact: {
    alignSelf: 'flex-start',
  },
  changeRoomText: {
    fontSize: 11,
    textTransform: 'uppercase',
    fontWeight: '700',
  },
  deviceGrid: {
    gap: 10,
  },
});

export default Dashboard;
