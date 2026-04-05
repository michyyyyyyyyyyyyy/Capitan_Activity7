import { signInWithEmailAndPassword } from 'firebase/auth';
import { Controller, useForm } from 'react-hook-form';
import { Alert, Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { auth } from '../../firebase';
import { mapAuthError, setProfileSetupComplete } from '../auth/profileSetupStorage';
import GoogleSignInButton from '../components/GoogleSignInButton';
import useFormStyles from '../styles/formStyles';

export default function LoginScreen({ navigation }) {
  const { styles, colors, mode } = useFormStyles();

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const onSubmit = async (data) => {
    try {
      const cred = await signInWithEmailAndPassword(auth, data.email.trim(), data.password);
      await setProfileSetupComplete(cred.user.uid, true);
    } catch (e) {
      Alert.alert('Login failed', mapAuthError(e?.code));
    }
  };

  const kb = mode === 'dark' ? 'dark' : 'light';

  return (
    <ScrollView contentContainerStyle={styles.content} style={styles.screen}>
      <View style={styles.card}>
        <Text style={styles.title}>Welcome back</Text>
        <Text style={styles.subtitle}>Login to continue to your homepage.</Text>

        <View style={styles.fieldGroup}>
          <Text style={styles.label}>Email</Text>
          <Controller
            control={control}
            name="email"
            rules={{
              required: 'Email is required',
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: 'Please enter a valid email address',
              },
            }}
            render={({ field: { onChange, onBlur, value } }) => (
              <TextInput
                style={[styles.input, errors.email && styles.inputError]}
                placeholder="you@gmail.com"
                placeholderTextColor={colors.placeholder}
                keyboardAppearance={kb}
                autoCapitalize="none"
                keyboardType="email-address"
                onBlur={onBlur}
                onChangeText={onChange}
                value={value}
              />
            )}
          />
          {errors.email && <Text style={styles.error}>{errors.email.message}</Text>}
        </View>

        <View style={styles.fieldGroup}>
          <Text style={styles.label}>Password</Text>
          <Controller
            control={control}
            name="password"
            rules={{
              required: 'Password is required',
              minLength: {
                value: 6,
                message: 'Password must be at least 6 characters',
              },
            }}
            render={({ field: { onChange, onBlur, value } }) => (
              <TextInput
                style={[styles.input, errors.password && styles.inputError]}
                placeholder="••••••••"
                placeholderTextColor={colors.placeholder}
                keyboardAppearance={kb}
                secureTextEntry
                onBlur={onBlur}
                onChangeText={onChange}
                value={value}
              />
            )}
          />
          {errors.password && <Text style={styles.error}>{errors.password.message}</Text>}
        </View>

        <Pressable
          style={styles.buttonPrimary}
          onPress={handleSubmit(onSubmit)}
          disabled={isSubmitting}
        >
          <Text style={styles.buttonPrimaryText}>
            {isSubmitting ? 'Logging in...' : 'Login'}
          </Text>
        </Pressable>

        <Text style={[styles.subtitle, { textAlign: 'center', marginTop: 18, marginBottom: 0 }]}>
          or
        </Text>
        <GoogleSignInButton styles={styles} disabled={isSubmitting} label="Continue with Google" />

        <Pressable style={styles.buttonGhost} onPress={() => navigation.navigate('Register')}>
          <Text style={styles.buttonGhostText}>Create an account</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}
