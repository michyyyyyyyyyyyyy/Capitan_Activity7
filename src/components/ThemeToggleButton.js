import { Pressable, Text } from 'react-native';
import { useTheme } from '../theme/ThemeContext';

export default function ThemeToggleButton() {
  const { mode, colors, toggleTheme } = useTheme();

  return (
    <Pressable
      onPress={toggleTheme}
      hitSlop={12}
      style={{ paddingHorizontal: 10, paddingVertical: 6 }}
      accessibilityRole="button"
      accessibilityLabel={mode === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
    >
      <Text style={{ color: colors.navHeaderText, fontWeight: '600', fontSize: 15 }}>
        {mode === 'dark' ? 'Light mode' : 'Dark mode'}
      </Text>
    </Pressable>
  );
}
