import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Pressable,
} from 'react-native';
import React from 'react';
import useTheme from '@/common/hooks/useTheme';
import { ThemeColors } from '@/theme/theme.colors';
import { normalizeFonts, scale, scaleVertical } from '@/theme/theme.scale';
import { AppIcon } from '@/common/components';
import { useNavigation } from '@react-navigation/native';
import { RoleCardProps } from './components.type';

const RoleCard: React.FC<RoleCardProps> = ({
  iconName = 'user-large',
  role,
}) => {
  const navigation = useNavigation();
  const { Colors } = useTheme();
  const styles = React.useMemo(() => stylesFn(Colors), [Colors]);

  const navigateTo = () => {
    role === 'User'
      ? navigation.navigate('ServiceDetailsScreen')
      : navigation.navigate('RequestsScreen');
  };
  return (
    <Pressable onPress={navigateTo} style={styles.container}>
      <View style={styles.roleIconWrapper}>
        <View style={styles.roleIcon}>
          <AppIcon name={iconName} color={Colors.grey} />
        </View>
      </View>
      <View style={styles.roleDetailsContainer}>
        <Text style={styles.roleText}>{role}</Text>
      </View>
    </Pressable>
  );
};

const stylesFn = (Colors: ThemeColors) =>
  StyleSheet.create({
    container: {
      width: '100%',
      height: scaleVertical(124),
      borderRadius: scale(10),
      borderWidth: scale(1),
      backgroundColor: Colors.white,
      borderColor: Colors.superLightGrey,
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      marginTop: scale(45),
    },
    roleIconWrapper: {
      flex: 0.35,
      justifyContent: 'center',
      alignItems: 'center',
    },
    roleIcon: {
      width: scale(84),
      height: scale(84),
      borderRadius: scale(84),
      backgroundColor: Colors.roleIconBackground,
      elevation: 2,
      justifyContent: 'center',
      alignItems: 'center',
    },
    roleDetailsContainer: {
      flex: 0.65,
      justifyContent: 'center',
    },
    roleText: {
      fontSize: normalizeFonts(22),
      fontWeight: '500',
    },
  });

export default RoleCard;
