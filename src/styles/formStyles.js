import { useMemo } from 'react';
import { StyleSheet } from 'react-native';
import { useTheme } from '../theme/ThemeContext';

/** Themed form + layout styles for auth screens. */
export default function useFormStyles() {
  const { mode, colors } = useTheme();

  const styles = useMemo(
    () =>
      StyleSheet.create({
        screen: {
          flex: 1,
          backgroundColor: colors.screenBg,
        },
        content: {
          flexGrow: 1,
          justifyContent: 'flex-start',
          padding: 20,
          paddingTop: 12,
          paddingBottom: 32,
        },
        card: {
          backgroundColor: colors.card,
          borderRadius: 16,
          padding: 20,
          shadowColor: colors.shadow,
          shadowOpacity: mode === 'dark' ? 0.35 : 0.08,
          shadowRadius: 12,
          shadowOffset: { width: 0, height: 6 },
          elevation: 3,
          borderWidth: mode === 'dark' ? 1 : 0,
          borderColor: colors.inputBorder,
        },
        title: {
          fontSize: 26,
          fontWeight: '700',
          color: colors.title,
          marginBottom: 6,
        },
        subtitle: {
          fontSize: 14,
          color: colors.subtitle,
          marginBottom: 20,
        },
        fieldGroup: {
          marginBottom: 14,
        },
        row: {
          flexDirection: 'row',
          gap: 10,
        },
        half: {
          flex: 1,
        },
        label: {
          fontSize: 13,
          fontWeight: '600',
          color: colors.label,
          marginBottom: 6,
        },
        input: {
          borderWidth: 1,
          borderColor: colors.inputBorder,
          borderRadius: 10,
          paddingHorizontal: 12,
          paddingVertical: 10,
          fontSize: 15,
          backgroundColor: colors.inputBg,
          color: colors.inputText,
        },
        inputError: {
          borderColor: colors.error,
        },
        error: {
          marginTop: 6,
          color: colors.error,
          fontSize: 12,
        },
        buttonPrimary: {
          marginTop: 8,
          backgroundColor: colors.primary,
          borderRadius: 10,
          paddingVertical: 12,
          alignItems: 'center',
        },
        buttonPrimaryText: {
          color: colors.primaryText,
          fontSize: 15,
          fontWeight: '700',
        },
        buttonGhost: {
          marginTop: 10,
          borderRadius: 10,
          paddingVertical: 12,
          alignItems: 'center',
          borderWidth: 1,
          borderColor: colors.ghostBorder,
          backgroundColor: colors.ghostBg,
        },
        buttonGhostText: {
          color: colors.ghostText,
          fontSize: 14,
          fontWeight: '600',
        },
        imagePreview: {
          width: 120,
          height: 120,
          borderRadius: 60,
          marginBottom: 8,
          borderWidth: 2,
          borderColor: colors.inputBorder,
          backgroundColor: colors.imagePlaceholderBg,
        },
        imagePlaceholder: {
          width: 120,
          height: 120,
          borderRadius: 60,
          marginBottom: 8,
          backgroundColor: colors.imagePlaceholderBg,
          alignItems: 'center',
          justifyContent: 'center',
          borderWidth: 2,
          borderColor: colors.inputBorder,
        },
        imagePlaceholderText: {
          fontSize: 12,
          color: colors.imagePlaceholderText,
          textAlign: 'center',
          paddingHorizontal: 8,
        },
        helper: {
          fontSize: 12,
          color: colors.helper,
          marginBottom: 8,
        },
        homeText: {
          fontSize: 15,
          color: colors.homeText,
          lineHeight: 22,
        },
      }),
    [colors, mode]
  );

  return { styles, colors, mode };
}
