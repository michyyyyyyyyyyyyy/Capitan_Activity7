import AsyncStorage from '@react-native-async-storage/async-storage';

const key = (uid) => `profileSetupComplete_${uid}`;

/** In-memory cache so routing matches Google sign-in before AsyncStorage I/O finishes. */
const sessionProfileDone = new Map();

export function clearProfileSessionCache() {
  sessionProfileDone.clear();
}

export async function setProfileSetupComplete(uid, complete) {
  sessionProfileDone.set(uid, complete);
  await AsyncStorage.setItem(key(uid), complete ? '1' : '0');
}

export async function isProfileSetupComplete(uid) {
  if (sessionProfileDone.has(uid)) {
    return sessionProfileDone.get(uid);
  }
  const v = await AsyncStorage.getItem(key(uid));
  const done = v === '1';
  sessionProfileDone.set(uid, done);
  return done;
}

export function mapAuthError(code) {
  if (!code) return 'Something went wrong. Please try again.';
  if (code === 'auth/invalid-email') return 'That email address is not valid.';
  if (code === 'auth/user-disabled') return 'This account has been disabled.';
  if (code === 'auth/user-not-found') return 'No account with this email. Register first, then log in.';
  if (code === 'auth/wrong-password' || code === 'auth/invalid-credential') {
    return 'Wrong email or password. If you are new, register first.';
  }
  if (code === 'auth/email-already-in-use') return 'This email is already registered. Try logging in instead.';
  if (code === 'auth/weak-password') return 'Password is too weak. Use at least 6 characters.';
  if (code === 'auth/network-request-failed') return 'Network error. Check your connection.';
  if (code === 'auth/too-many-requests') return 'Too many attempts. Wait a moment and try again.';
  if (code === 'auth/account-exists-with-different-credential') {
    return 'This email is already used with another sign-in method.';
  }
  return 'Something went wrong. Please try again.';
}
