import { View, Text, StyleSheet, Pressable } from 'react-native';
import React, { useMemo } from 'react';
import useTheme from '@/common/hooks/useTheme';
import { ThemeColors } from '@/theme/theme.colors';
import { normalizeFonts, scale, scaleVertical } from '@/theme/theme.scale';
import { AppIcon } from '@/common/components';
import { useNavigation } from '@react-navigation/native';
import { useAppDispatch } from '@/store/hooks';
import { setRole } from '../store/role.slice';

type RoleType = 'User' | 'Provider' | 'type';

interface RoleCardProps {
  role: RoleType;
  iconName?: string;
  name?: string;
  location?: string;
  to?: string;
}

const RoleCard: React.FC<RoleCardProps> = ({
  role,
  iconName = 'user-large',
  name,
  location,
  to,
}) => {
  const navigation = useNavigation<any>();
  const { Colors } = useTheme();
  const styles = useMemo(() => stylesFn(Colors), [Colors]);
  const dispatch = useAppDispatch();

  const isTypeRole = role === 'type';

  const navigateTo = () => {
    role === 'User' ? dispatch(setRole('USER')) : dispatch(setRole('PROVIDER'));
  };

  return (
    <Pressable onPress={navigateTo} style={styles.container}>
      <View style={styles.roleIconWrapper}>
        <View style={styles.roleIcon}>
          {/* <AppIcon name={iconName} color={Colors.grey} /> */}
        </View>
      </View>

      <View style={styles.roleDetailsContainer}>
        {isTypeRole ? (
          <>
            {name && <Text style={styles.roleText}>{name}</Text>}
            {location && (
              <Text style={styles.otherText}>Location: {location}</Text>
            )}
            {to && <Text style={styles.otherText}>To: {to}</Text>}
          </>
        ) : (
          <Text style={styles.roleText}>{role}</Text>
        )}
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
      lineHeight: scale(24),
      fontWeight: '500',
    },
    otherText: {
      fontSize: normalizeFonts(14),
      lineHeight: scale(20),
      color: Colors.grey,
    },
  });

export default RoleCard;
