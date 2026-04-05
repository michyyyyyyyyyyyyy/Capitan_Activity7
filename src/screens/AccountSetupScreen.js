import * as ImagePicker from 'expo-image-picker';
import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { Alert, Image, Platform, Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { auth } from '../../firebase';
import { setProfileSetupComplete } from '../auth/profileSetupStorage';
import useFormStyles from '../styles/formStyles';

export default function AccountSetupScreen({ navigation }) {
  const { styles, colors, mode } = useFormStyles();
  const [photoUri, setPhotoUri] = useState('');

  const {
    control,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      photo: '',
      firstName: '',
      lastName: '',
      homepage: '',
    },
  });

  const kb = mode === 'dark' ? 'dark' : 'light';

  const pickProfilePhoto = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (permission.status !== 'granted') {
      Alert.alert(
        'Photos needed',
        'Please allow photo access in Settings so you can choose a profile picture.',
        [{ text: 'OK' }]
      );
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: Platform.OS === 'ios',
      quality: 0.85,
      aspect: [1, 1],
    });

    if (result.canceled) {
      return;
    }

    const asset = result.assets?.[0];
    if (!asset?.uri) {
      Alert.alert('Could not load image', 'Try choosing a different photo.');
      return;
    }

    setPhotoUri(asset.uri);
    setValue('photo', asset.uri, { shouldValidate: true, shouldDirty: true });
  };

  const onSubmit = async () => {
    const uid = auth.currentUser?.uid;
    if (uid) {
      await setProfileSetupComplete(uid, true);
    }
    navigation.replace('Home');
  };

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator
    >
      <View style={styles.card}>
        <Text style={styles.title}>Setup account</Text>
        <Text style={styles.subtitle}>Complete your profile to continue.</Text>

        <View style={styles.fieldGroup}>
          <Text style={styles.label}>Profile Photo</Text>
          {photoUri ? (
            <Image
              key={photoUri}
              source={{ uri: photoUri }}
              style={styles.imagePreview}
              resizeMode="cover"
              accessibilityLabel="Selected profile photo preview"
            />
          ) : (
            <View style={styles.imagePlaceholder} accessibilityLabel="No profile photo selected">
              <Text style={styles.imagePlaceholderText}>Tap below to add a photo</Text>
            </View>
          )}
          <Text style={styles.helper}>Select one profile picture from your gallery.</Text>
          <Controller
            control={control}
            name="photo"
            rules={{ required: 'Profile photo is required' }}
            render={() => (
              <Pressable
                style={styles.buttonGhost}
                onPress={pickProfilePhoto}
                accessibilityRole="button"
                accessibilityLabel="Choose profile photo from gallery"
              >
                <Text style={styles.buttonGhostText}>
                  {photoUri ? 'Change photo' : 'Choose Photo'}
                </Text>
              </Pressable>
            )}
          />
          {errors.photo && <Text style={styles.error}>{errors.photo.message}</Text>}
        </View>

        <View style={styles.row}>
          <View style={[styles.fieldGroup, styles.half]}>
            <Text style={styles.label}>First Name</Text>
            <Controller
              control={control}
              name="firstName"
              rules={{ required: 'First name is required' }}
              render={({ field: { onChange, onBlur, value } }) => (
                <TextInput
                  style={[styles.input, errors.firstName && styles.inputError]}
                  placeholder="Juan"
                  placeholderTextColor={colors.placeholder}
                  keyboardAppearance={kb}
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={value}
                />
              )}
            />
            {errors.firstName && <Text style={styles.error}>{errors.firstName.message}</Text>}
          </View>

          <View style={[styles.fieldGroup, styles.half]}>
            <Text style={styles.label}>Last Name</Text>
            <Controller
              control={control}
              name="lastName"
              rules={{ required: 'Last name is required' }}
              render={({ field: { onChange, onBlur, value } }) => (
                <TextInput
                  style={[styles.input, errors.lastName && styles.inputError]}
                  placeholder="Dela Cruz"
                  placeholderTextColor={colors.placeholder}
                  keyboardAppearance={kb}
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={value}
                />
              )}
            />
            {errors.lastName && <Text style={styles.error}>{errors.lastName.message}</Text>}
          </View>
        </View>

        <View style={styles.fieldGroup}>
          <Text style={styles.label}>Homepage Redirect</Text>
          <Controller
            control={control}
            name="homepage"
            rules={{
              required: 'Homepage URL is required',
              pattern: {
                value: /^(https?:\/\/)([\w-]+\.)+[\w-]+(\/[\w\-._~:/?#[\]@!$&'()*+,;=]*)?$/,
                message: 'Please enter a valid URL (include https://)',
              },
            }}
            render={({ field: { onChange, onBlur, value } }) => (
              <TextInput
                style={[styles.input, errors.homepage && styles.inputError]}
                placeholder="https://example.com/home"
                placeholderTextColor={colors.placeholder}
                keyboardAppearance={kb}
                autoCapitalize="none"
                keyboardType="url"
                onBlur={onBlur}
                onChangeText={onChange}
                value={value}
              />
            )}
          />
          {errors.homepage && <Text style={styles.error}>{errors.homepage.message}</Text>}
        </View>

        <Pressable
          style={styles.buttonPrimary}
          onPress={handleSubmit(onSubmit)}
          disabled={isSubmitting}
        >
          <Text style={styles.buttonPrimaryText}>
            {isSubmitting ? 'Saving...' : 'Finish setup'}
          </Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}
