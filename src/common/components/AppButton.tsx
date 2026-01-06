import { Text, TouchableOpacity, StyleSheet } from 'react-native';
import React from 'react';
import useTheme from '../hooks/useTheme';
import { ThemeColors } from '@/theme/theme.colors';
import { AppButtonProps } from './components.type';
import { normalizeFonts, scale } from '@/theme/theme.scale';

const AppButton: React.FC<AppButtonProps> = ({
  title = 'Continue',
  onPress,
  style,
}) => {
  const { Colors } = useTheme();
  const styles = React.useMemo(() => styleFn(Colors), [Colors]);
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      style={[styles.buttonContainer, style]}
    >
      <Text style={styles.buttonTitle}>{title}</Text>
    </TouchableOpacity>
  );
};

const styleFn = (Colors: ThemeColors) =>
  StyleSheet.create({
    buttonContainer: {
      width: '100%',
      minHeight: scale(50),
      borderRadius: scale(10),
      backgroundColor: Colors.buttonColor,
      justifyContent: 'center',
      alignItems: 'center',
    },
    buttonTitle: {
      fontSize: normalizeFonts(16),
      color: Colors.white,
      fontWeight: '600',
    },
  });

export default AppButton;
