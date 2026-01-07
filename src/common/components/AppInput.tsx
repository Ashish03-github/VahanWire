import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TextInputProps,
  StyleProp,
  ViewStyle,
} from 'react-native';
import React from 'react';
import { normalizeFonts, scale, scaleVertical } from '@/theme/theme.scale';
import { ThemeColors } from '@/theme/theme.colors';
import useTheme from '../hooks/useTheme';

interface AppInputProps extends TextInputProps {
  label: string;
  error?: string;
  inputWrapperStyle?: StyleProp<ViewStyle>;
}
const AppInput: React.FC<AppInputProps> = ({
  label,
  value,
  error,
  placeholder,
  inputWrapperStyle,
  onChangeText,
  ...props
}) => {
  const { Colors } = useTheme();
  const styles = React.useMemo(() => stylesFn(Colors), [Colors]);
  return (
    <View style={[styles.inputWrapper, inputWrapperStyle]}>
      <Text style={styles.inputLabel}>{label}</Text>
      <TextInput
        value={value}
        style={styles.inputStyle}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={Colors.grey}
        {...props}
      />

      {error ? <Text style={styles.errorText}>{error}</Text> : null}
    </View>
  );
};

export default AppInput;

const stylesFn = (Colors: ThemeColors) =>
  StyleSheet.create({
    container: {
      width: '100%',
      height: '100%',
      padding: scale(20),
      justifyContent: 'center',
    },
    inputWrapper: {
      marginBottom: scale(16),
    },
    inputLabel: {
      marginBottom: scale(10),
      color: Colors.primary,
      fontWeight: '500',
    },
    inputStyle: {
      width: '100%',
      minHeight: scaleVertical(48),
      borderRadius: scale(8),
      fontSize: normalizeFonts(16),
      color: Colors.black,
      borderColor: Colors.lightGrey,
      paddingHorizontal: scale(16),
      backgroundColor: Colors.white,
    },
    buttonContainer: {
      flex: 0.1,
      paddingHorizontal: scale(16),
      justifyContent: 'center',
      alignItems: 'center',
    },
    errorText: {
      color: 'red',
      fontSize: normalizeFonts(12),
      marginTop: scale(5),
    },
  });
