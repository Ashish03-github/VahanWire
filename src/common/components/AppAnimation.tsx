import { View, Text, StyleSheet } from 'react-native';
import React from 'react';
import LottieView from 'lottie-react-native';
import { scale } from '@/theme/theme.scale';

const AppAnimation = () => {
  return (
    <View style={styles.container}>
      <LottieView
        loop
        autoPlay
        style={styles.lottie}
        source={require('assets/lottie/Successful.json')}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  lottie: {
    width: scale(340),
    height: scale(240),
    // backgroundColor: 'red',
  },
});

export default AppAnimation;
