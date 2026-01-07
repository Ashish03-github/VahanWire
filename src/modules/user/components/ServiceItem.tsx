import { View, Text, StyleSheet } from 'react-native';
import React from 'react';
import useTheme from '@/common/hooks/useTheme';
import { ThemeColors } from '@/theme/theme.colors';
import { normalizeFonts, scale, scaleVertical } from '@/theme/theme.scale';
import { AppIcon, Button } from '@/common/components';
import { ServiceItemProps } from '../types/user.types';

const ServiceItem: React.FC<ServiceItemProps> = ({ item, index, onAccept }) => {
  const { Colors } = useTheme();
  const styles = React.useMemo(() => stylesFn(Colors), [Colors]);
  return (
    <View key={index} style={styles.container}>
      <View style={styles.serviceDetailsContainer}>
        <View style={styles.providerIconContainer}>
          <View
            style={[styles.providerIcon, , { backgroundColor: item.iconColor }]}
          />
        </View>
        <View style={styles.providerDetailsContainer}>
          <Text style={styles.providerName}>{item.providerName}</Text>
        </View>
        <View style={styles.providerPriceContainer}>
          <AppIcon name="indian-rupee-sign" size={18} />
          <Text style={styles.price}>{item.price}</Text>
        </View>
      </View>
      <View style={styles.serviceButtonContainer}>
        <Button title="Accept" onPress={() => onAccept()} />
      </View>
    </View>
  );
};

const stylesFn = (Colors: ThemeColors) =>
  StyleSheet.create({
    container: {
      height: scaleVertical(168),
      borderBottomWidth: 1,
      borderBottomColor: Colors.lightGrey,
    },
    serviceDetailsContainer: {
      flex: 0.6,
      flexDirection: 'row',
      justifyContent: 'space-between',
      //   alignItems: 'center',
    },
    providerIconContainer: {
      flex: 0.2,
      justifyContent: 'center',
      alignItems: 'flex-start',
      //   backgroundColor: 'red',
    },
    providerIcon: {
      width: scale(60),
      height: scale(60),
      borderRadius: scale(20),
      borderWidth: scale(1),
      backgroundColor: Colors.option1,
      borderColor: Colors.superLightGrey,
      elevation: 5,
    },
    providerDetailsContainer: {
      flex: 0.5,
      justifyContent: 'center',
    },
    providerName: {
      fontSize: normalizeFonts(22),
      fontWeight: '500',
    },
    providerPriceContainer: {
      flex: 0.3,
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      //   backgroundColor: 'red',
    },
    price: {
      fontSize: normalizeFonts(24),
      fontWeight: '600',
      marginLeft: scale(5),
    },
    serviceButtonContainer: {
      flex: 0.4,
    },
  });

export default ServiceItem;
