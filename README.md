# Login & Registration Flow (Expo + React Native + React Hook Form)

This project is a **mobile application** built with **Expo (React Native)** and **React Hook Form**.
It implements login, registration, and account setup screens with form validation and mobile navigation.

## Features

- **Login screen**
  - Email
  - Password
  - Validation using React Hook Form
- **Registration screen**
  - Email
  - Password
  - Confirm Password (must match)
- **Account Setup screen** (shown after successful registration)
  - Profile Photo (picked from phone gallery)
  - First Name
  - Last Name
  - Homepage Redirect (URL)
- **Homepage screen**
  - Shown after successful login or after finishing account setup
- Native mobile UI using React Native components
- **Light and dark themes** (React Context + AsyncStorage); use **Dark mode** / **Light mode** in the top-right header on any screen
- No real backend or data persistence (forms just log data to the console)

## How to run

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start Expo:

   ```bash
   npm start
   ```

3. Run on a phone/emulator:

   - Android: `npm run android`
   - iOS: `npm run ios` (macOS required for simulator)
   - Or scan QR code in **Expo Go** using your phone.

### If Expo Go shows “Something went wrong”

1. **Match the SDK** – This project uses **Expo SDK 54**. The **Expo Go** app on your phone must support that SDK. Update Expo Go from the [Google Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent) or [App Store](https://apps.apple.com/app/expo-go/id982107779). If the project used a **newer** SDK than your Expo Go app, opening the project shows a generic error like “Something went wrong.”
2. **After changing Expo SDK** – Delete `node_modules`, run `npm install` again, then `npm start`. If install fails on OneDrive, copy the project to a normal folder (e.g. `C:\dev\...`) and install there.
3. **Same Wi‑Fi** – Phone and computer must be on the same network (or use tunnel; see below).
4. **Try tunnel mode** (works when LAN/firewall blocks the dev server):

   ```bash
   npm run start:tunnel
   ```

   Scan the new QR code. The first run can take a minute.

## Flow Behavior (Required)

- Successful **Register** -> navigates to **Account Setup**
- Successful **Login** -> navigates to **Homepage**
- Successful **Account Setup** -> navigates to **Homepage**
- Validation errors are shown for invalid/missing fields on all forms

## Main Files

- `App.js` – App entry with theme provider and navigation container.
- `src/theme/ThemeContext.jsx` – Light/dark theme state and persistence.
- `src/components/ThemeToggleButton.js` – Header toggle for theme.
- `src/navigation/AppNavigator.js` – Native stack navigation setup.
- `src/screens/LoginScreen.js` – Login form and validation.
- `src/screens/RegisterScreen.js` – Registration form and validation.
- `src/screens/AccountSetupScreen.js` – Account setup form, photo picker, and URL validation.
- `src/screens/HomeScreen.js` – Destination after login / setup.
- `src/styles/formStyles.js` – Shared React Native styles.

