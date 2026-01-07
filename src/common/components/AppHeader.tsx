import { View, Text, StyleSheet } from 'react-native';
import React from 'react';
import { ThemeColors } from '@/theme/theme.colors';
import useTheme from '../hooks/useTheme';
import { normalizeFonts, scale, scaleVertical } from '@/theme/theme.scale';
import AppIcon from './AppIcon';
import { AppHeaderProps } from './components.type';
import { useNavigation } from '@react-navigation/native';

const AppHeader: React.FC<AppHeaderProps> = ({ heading, canGoBack }) => {
  const { Colors } = useTheme();
  const navigation = useNavigation();
  const styles = React.useMemo(() => stylesFn(Colors), [Colors]);

  const goBack = () => {
    // navigation.goBack();
  };

  return (
    <View style={styles.headerContainer}>
      {canGoBack && (
        <View style={styles.backIconContainer}>
          <AppIcon
            size={14}
            onPress={goBack}
            name="chevron-left"
            color={Colors.white}
          />
        </View>
      )}

      <Text style={styles.heading} numberOfLines={1}>
        {heading}
      </Text>
    </View>
  );
};

const stylesFn = (Colors: ThemeColors) =>
  StyleSheet.create({
    headerContainer: {
      width: '100%',
      height: scaleVertical(62),
      backgroundColor: Colors.primary,
      borderBottomLeftRadius: scale(28),
      borderBottomRightRadius: scale(28),
      justifyContent: 'center',
      alignItems: 'center',
    },

    backIconContainer: {
      position: 'absolute',
      left: scale(16),
      justifyContent: 'center',
      alignItems: 'center',
    },

    heading: {
      color: Colors.white,
      fontSize: normalizeFonts(20),
      fontWeight: '500',
    },
  });

export default AppHeader;
