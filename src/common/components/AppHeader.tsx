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
    navigation.goBack();
  };
  return (
    <View style={styles.headerContainer}>
      {canGoBack ? (
        <AppIcon onPress={goBack} name="arrow-left" size={20} />
      ) : null}
      <Text style={styles.heading}>{heading}</Text>
    </View>
  );
};

const stylesFn = (Colors: ThemeColors) =>
  StyleSheet.create({
    headerContainer: {
      width: '100%',
      flexDirection: 'row',
      marginTop: scaleVertical(20),
      paddingVertical: scaleVertical(10),
      // height: scaleVertical(0),
      alignItems: 'center',
    },
    heading: {
      fontSize: normalizeFonts(22),
      color: Colors.black,
      marginLeft: scale(16),
    },
  });
export default AppHeader;
