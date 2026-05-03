# MSTS Home (React Native CLI)

Native mobile smart-home app built with React Native CLI (TypeScript).

## Features

- Login flow with persisted user session
- Theme toggle (dark/light)
- Language switch (EN/BS)
- Room-first control flow:
  - living room, kitchen, bedroom, bathroom, parking
  - two light controls per room
  - porch lights in parking
  - fireplace toggle in bedroom
- Mock Bluetooth connect/send-command behavior (ready to swap for real BLE)

## Requirements

- Node.js (React Native 0.85 recommends Node 22.11+)
- Android Studio + Android SDK for Android builds
- Xcode + CocoaPods for iOS builds (macOS only)
- React Native environment setup:
  [https://reactnative.dev/docs/set-up-your-environment](https://reactnative.dev/docs/set-up-your-environment)

## Install

```sh
npm install
```

## Run

### 1) Start Metro

```sh
npm start
```

### 2) Run Android

```sh
npm run android
```

### 3) Run iOS

Install pods first (inside `ios`):

```sh
cd ios && bundle install && bundle exec pod install && cd ..
```

Then run:

```sh
npm run ios
```

## Notes

- App state persistence uses `@react-native-async-storage/async-storage`.
- Bluetooth is mocked in `services/bluetoothService.ts`.
