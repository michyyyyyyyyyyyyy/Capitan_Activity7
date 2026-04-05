import * as Google from 'expo-auth-session/providers/google';
import Constants from 'expo-constants';
import {
  GoogleAuthProvider,
  getAdditionalUserInfo,
  signInWithCredential,
} from 'firebase/auth';
import { useEffect, useRef, useState } from 'react';
import { Alert, Pressable, Text } from 'react-native';
import { auth } from '../../firebase';
import { mapAuthError, setProfileSetupComplete } from '../auth/profileSetupStorage';

export default function GoogleSignInButton({ styles, disabled, label = 'Continue with Google' }) {
  const [busy, setBusy] = useState(false);
  const processedRef = useRef(null);
  const extra = Constants.expoConfig?.extra ?? {};
  const webClientId = typeof extra.googleWebClientId === 'string' ? extra.googleWebClientId.trim() : '';
  const iosClientId =
    typeof extra.googleIosClientId === 'string' && extra.googleIosClientId.trim()
      ? extra.googleIosClientId.trim()
      : undefined;
  const androidClientId =
    typeof extra.googleAndroidClientId === 'string' && extra.googleAndroidClientId.trim()
      ? extra.googleAndroidClientId.trim()
      : undefined;

  const [request, response, promptAsync] = Google.useIdTokenAuthRequest({
    clientId: webClientId || '000000000000-placeholder.apps.googleusercontent.com',
    iosClientId,
    androidClientId,
  });

  useEffect(() => {
    if (!response) {
      return;
    }
    const sig =
      response.type === 'success'
        ? `ok-${response.params?.id_token ?? ''}`
        : `${response.type}-${response.error?.message ?? ''}`;
    if (processedRef.current === sig) {
      return;
    }
    processedRef.current = sig;

    if (response.type === 'success') {
      const idToken = response.params?.id_token;
      if (!idToken) {
        Alert.alert(
          'Google Sign-In',
          'No ID token returned. Set expo.extra.googleWebClientId in app.json to your Web client ID from Firebase (Project settings → your Web app, or Google Cloud OAuth client).'
        );
        return;
      }
      (async () => {
        try {
          setBusy(true);
          const credential = GoogleAuthProvider.credential(idToken);
          const result = await signInWithCredential(auth, credential);
          const info = getAdditionalUserInfo(result);
          const isNewUser = info?.isNewUser ?? false;
          await setProfileSetupComplete(result.user.uid, !isNewUser);
        } catch (e) {
          Alert.alert('Google Sign-In', mapAuthError(e?.code));
        } finally {
          setBusy(false);
        }
      })();
    } else if (response.type === 'error') {
      Alert.alert('Google Sign-In', response.error?.message ?? 'Sign-in was cancelled or failed.');
    }
  }, [response]);

  const onPress = async () => {
    if (!webClientId) {
      Alert.alert(
        'Google Sign-In',
        'Add your Web client ID to app.json under expo.extra.googleWebClientId. Use the OAuth 2.0 Web client from the same Google Cloud project as Firebase, and enable Google sign-in in Firebase Authentication.'
      );
      return;
    }
    try {
      setBusy(true);
      await promptAsync();
    } catch (e) {
      Alert.alert('Google Sign-In', e?.message ?? 'Could not open Google sign-in.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <Pressable
      style={[styles.buttonGhost, { marginTop: 14 }]}
      onPress={onPress}
      disabled={disabled || busy || !request}
    >
      <Text style={styles.buttonGhostText}>{busy ? 'Signing in…' : label}</Text>
    </Pressable>
  );
}
