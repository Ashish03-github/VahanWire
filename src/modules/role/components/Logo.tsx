import { View, Text, StyleSheet } from 'react-native';
import React from 'react';
import useTheme from '@/common/hooks/useTheme';
import { ThemeColors } from '@/theme/theme.colors';
import { normalizeFonts, scale } from '@/theme/theme.scale';

const Logo = () => {
  const { Colors } = useTheme();
  const styles = React.useMemo(() => stylesFn(Colors), [Colors]);
  return (
    <View style={styles.container}>
      <Text style={styles.logoText}>Logo</Text>
    </View>
  );
};

const stylesFn = (Colors: ThemeColors) =>
  StyleSheet.create({
    container: {
      width: scale(106),
      height: scale(106),
      borderRadius: scale(16),
      borderWidth: scale(1),
      backgroundColor: Colors.logoBackground,
      borderColor: Colors.superLightGrey,
      justifyContent: 'center',
      alignItems: 'center',
      elevation: 5,
    },
    logoText: {
      fontSize: normalizeFonts(22),
      fontWeight: '500',
      color: Colors.white,
    },
  });

export default Logo;
