import { View, StyleSheet, ViewProps, StatusBar } from 'react-native';
import React from 'react';
import { ThemeColors } from '../../theme/theme.colors';
import useTheme from '../hooks/useTheme';
import { scale } from '../../theme/theme.scale';
import AppButton from './AppButton';
import AppHeader from './AppHeader';
import { SafeAreaView } from 'react-native-safe-area-context';

interface AppContainerProps extends ViewProps {
  children: React.ReactNode;
  buttonLabel?: string | null;
  screenHeadings: string | null;
  onPress?: () => void;
  isLoginModalVisible?: boolean;
  onModalClose?: () => void;
  canGoBack?: boolean;
}

const AppContainer: React.FC<AppContainerProps> = ({
  children,
  buttonLabel = '',
  screenHeadings,
  onPress,
  canGoBack = false,
}) => {
  const { Colors } = useTheme();
  const styles = React.useMemo(() => stylesFn(Colors), [Colors]);

  return (
    <SafeAreaView style={styles.containerWrapper}>
      <AppHeader canGoBack={canGoBack} heading={screenHeadings} />
      <View style={styles.container}>
        <View style={styles.childrenContainer}>{children}</View>

        {buttonLabel ? (
          <View style={styles.buttonContainer}>
            <AppButton
              title={buttonLabel}
              onPress={onPress ? onPress : () => {}}
            />
          </View>
        ) : null}
      </View>
    </SafeAreaView>
  );
};

const stylesFn = (Colors: ThemeColors) =>
  StyleSheet.create({
    containerWrapper: {
      flex: 1,
      backgroundColor: Colors.background,
    },
    container: {
      flex: 1,
      padding: scale(16),
    },
    childrenContainer: {
      flex: 1,
      // padding: scale(16),
    },
    buttonContainer: {
      flex: 0.06,
      justifyContent: 'center',
      alignItems: 'center',
    },
  });

export default AppContainer;
