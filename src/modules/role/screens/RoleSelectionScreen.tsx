import { View, Text, StyleSheet } from 'react-native';
import React from 'react';
import { Container } from '@/common/components';
import useTheme from '@/common/hooks/useTheme';
import { ThemeColors } from '@/theme/theme.colors';
import Logo from '../components/Logo';
import RoleCard from '../components/RoleCard';
import { Roles } from '../constants/role.dummy.data';

const RoleSelectionScreen = () => {
  const { Colors } = useTheme();
  const styles = React.useMemo(() => stylesFn(Colors), [Colors]);

  return (
    <Container screenHeadings={null}>
      <View style={styles.container}>
        <View style={styles.logoContainer}>
          <Logo />
        </View>
        <View style={styles.roleOptionContainer}>
          {Roles.map((item, index) => (
            <RoleCard key={index} role={item.role} />
          ))}
        </View>
      </View>
    </Container>
  );
};

const stylesFn = (Colors: ThemeColors) =>
  StyleSheet.create({
    container: {
      flex: 1,
    },
    logoContainer: {
      flex: 0.4,
      justifyContent: 'center',
      alignItems: 'center',
    },
    roleOptionContainer: {
      flex: 0.6,
    },
  });

export default RoleSelectionScreen;
