import { onAuthStateChanged, signOut } from 'firebase/auth';
import { useEffect, useState } from 'react';
import { Alert, Pressable, ScrollView, Text, View } from 'react-native';
import { auth } from '../../firebase';
import useFormStyles from '../styles/formStyles';

export default function HomeScreen() {
  const { styles } = useFormStyles();
  const [email, setEmail] = useState(auth.currentUser?.email ?? '');

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      setEmail(u?.email ?? '');
    });
    return unsub;
  }, []);

  const logout = async () => {
    try {
      await signOut(auth);
    } catch (e) {
      Alert.alert('Log out', e?.message ?? 'Could not sign out.');
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.content} style={styles.screen}>
      <View style={styles.card}>
        <Text style={styles.title}>Homepage</Text>
        <Text style={styles.subtitle}>
          You are signed in with Firebase Authentication{email ? ` as ${email}` : ''}.
        </Text>
        <Text style={styles.homeText}>
          This is a simple mobile homepage. In a real app, your main features would be displayed
          here after login or account setup.
        </Text>

        <Pressable style={styles.buttonGhost} onPress={logout}>
          <Text style={styles.buttonGhostText}>Log out</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}
