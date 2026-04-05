import { onAuthStateChanged } from 'firebase/auth';
import { useEffect, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { auth } from '../../firebase';
import { clearProfileSessionCache, isProfileSetupComplete } from '../auth/profileSetupStorage';
import ThemeToggleButton from '../components/ThemeToggleButton';
import { useTheme } from '../theme/ThemeContext';
import AccountSetupScreen from '../screens/AccountSetupScreen';
import HomeScreen from '../screens/HomeScreen';
import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  const { colors } = useTheme();
  const [user, setUser] = useState(undefined);
  const [appEntry, setAppEntry] = useState(null);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u ?? null);
    });
    return unsub;
  }, []);

  useEffect(() => {
    if (!user) {
      clearProfileSessionCache();
      setAppEntry(null);
      return;
    }
    let cancelled = false;
    setAppEntry(null);
    (async () => {
      await new Promise((resolve) => setTimeout(resolve, 0));
      if (cancelled) {
        return;
      }
      const done = await isProfileSetupComplete(user.uid);
      if (!cancelled) {
        setAppEntry(done ? 'Home' : 'AccountSetup');
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [user]);

  if (user === undefined) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: colors.screenBg,
        }}
      >
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  if (user && appEntry === null) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: colors.screenBg,
        }}
      >
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  const stackKey = user ? `${user.uid}-${appEntry}` : 'guest';
  const initialRouteName = user ? appEntry : 'Login';

  return (
    <Stack.Navigator
      key={stackKey}
      initialRouteName={initialRouteName}
      screenOptions={{
        headerStyle: { backgroundColor: colors.navHeader },
        headerTintColor: colors.navHeaderText,
        headerTitleStyle: { color: colors.navHeaderText },
        headerShadowVisible: false,
        headerRight: () => <ThemeToggleButton />,
      }}
    >
      {user ? (
        <>
          <Stack.Screen
            name="AccountSetup"
            component={AccountSetupScreen}
            options={{ title: 'Setup Account' }}
          />
          <Stack.Screen
            name="Home"
            component={HomeScreen}
            options={{ title: 'Home', headerBackVisible: false }}
          />
        </>
      ) : (
        <>
          <Stack.Screen name="Login" component={LoginScreen} options={{ title: 'Login' }} />
          <Stack.Screen name="Register" component={RegisterScreen} options={{ title: 'Register' }} />
        </>
      )}
    </Stack.Navigator>
  );
}
