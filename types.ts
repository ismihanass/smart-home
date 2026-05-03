
export type DeviceType = 'light' | 'outlet' | 'security' | 'fireplace';
export type BluetoothStatus = 'disconnected' | 'connecting' | 'connected';
export type Language = 'en' | 'bs';

export interface Device {
  id: string;
  name: string;
  type: DeviceType;
  isOn: boolean;
  room: string;
}

export interface User {
  name: string;
  email: string;
}
