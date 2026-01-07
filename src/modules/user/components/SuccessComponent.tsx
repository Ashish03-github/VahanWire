import { View, Text, StyleSheet } from 'react-native';
import React from 'react';
import { ThemeColors } from '@/theme/theme.colors';
import useTheme from '@/common/hooks/useTheme';
import { AppAnimation } from '@/common/components';
import { scale } from '@/theme/theme.scale';

const SuccessComponent = () => {
  const { Colors } = useTheme();
  const styles = React.useMemo(() => stylesFn(Colors), []);
  return (
    <View style={styles.container}>
      <AppAnimation />
      <Text style={styles.hooyahText}>Hooyah!</Text>
      <Text style={styles.accetedText}>Booking Accepted</Text>
    </View>
  );
};

const stylesFn = (Colors: ThemeColors) =>
  StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: 'flex-end',
      alignItems: 'center',
      paddingBottom: scale(30),
    },
    hooyahText: {
      fontSize: 30,
      fontWeight: '600',
    },
    accetedText: {
      fontSize: 20,
      fontWeight: '400',
    },
  });

export default SuccessComponent;
