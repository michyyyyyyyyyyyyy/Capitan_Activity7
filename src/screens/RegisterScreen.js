import { createUserWithEmailAndPassword } from 'firebase/auth';
import { Controller, useForm } from 'react-hook-form';
import { Alert, Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { auth } from '../../firebase';
import { mapAuthError } from '../auth/profileSetupStorage';
import GoogleSignInButton from '../components/GoogleSignInButton';
import useFormStyles from '../styles/formStyles';

export default function RegisterScreen({ navigation }) {
  const { styles, colors, mode } = useFormStyles();

  const {
    control,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      email: '',
      password: '',
      confirmPassword: '',
    },
  });

  const passwordValue = watch('password');

  const onSubmit = async (data) => {
    try {
      await createUserWithEmailAndPassword(auth, data.email.trim(), data.password);
    } catch (e) {
      Alert.alert('Registration failed', mapAuthError(e?.code));
    }
  };

  const kb = mode === 'dark' ? 'dark' : 'light';

  return (
    <ScrollView contentContainerStyle={styles.content} style={styles.screen}>
      <View style={styles.card}>
        <Text style={styles.title}>Create account</Text>
        <Text style={styles.subtitle}>Register with your email and password.</Text>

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
                placeholder="Create a password"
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

        <View style={styles.fieldGroup}>
          <Text style={styles.label}>Confirm Password</Text>
          <Controller
            control={control}
            name="confirmPassword"
            rules={{
              required: 'Please confirm your password',
              validate: (value) => value === passwordValue || 'Passwords do not match',
            }}
            render={({ field: { onChange, onBlur, value } }) => (
              <TextInput
                style={[styles.input, errors.confirmPassword && styles.inputError]}
                placeholder="Re-enter your password"
                placeholderTextColor={colors.placeholder}
                keyboardAppearance={kb}
                secureTextEntry
                onBlur={onBlur}
                onChangeText={onChange}
                value={value}
              />
            )}
          />
          {errors.confirmPassword && (
            <Text style={styles.error}>{errors.confirmPassword.message}</Text>
          )}
        </View>

        <Pressable
          style={styles.buttonPrimary}
          onPress={handleSubmit(onSubmit)}
          disabled={isSubmitting}
        >
          <Text style={styles.buttonPrimaryText}>
            {isSubmitting ? 'Registering...' : 'Register'}
          </Text>
        </Pressable>

        <Text style={[styles.subtitle, { textAlign: 'center', marginTop: 18, marginBottom: 0 }]}>
          or
        </Text>
        <GoogleSignInButton styles={styles} disabled={isSubmitting} label="Sign up with Google" />

        <Pressable style={styles.buttonGhost} onPress={() => navigation.navigate('Login')}>
          <Text style={styles.buttonGhostText}>Back to login</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}
