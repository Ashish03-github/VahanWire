import { View, StyleSheet, ViewProps } from 'react-native';
import React from 'react';
import { ThemeColors } from '../../theme/theme.colors';
import useTheme from '../hooks/useTheme';
import { scale } from '../../theme/theme.scale';
import AppButton from './AppButton';
import AppHeader from './AppHeader';
import { SafeAreaView } from 'react-native-safe-area-context';
import AppBottomSheet from './AppBottomSheet';

interface AppContainerProps extends ViewProps {
  children?: React.ReactNode;
  buttonLabel?: string | null;
  screenHeadings: string | null;
  onPress?: () => void;
  isLoginModalVisible?: boolean;
  onModalClose?: () => void;
  canGoBack?: boolean;

  bottomSheetLabel?: string;
  bottomSheetContent?: React.ReactNode;
  onBottomSheetClose?: () => void;
  bottomSheetHeight?: number;
}

const AppContainer: React.FC<AppContainerProps> = ({
  children,
  buttonLabel = '',
  screenHeadings,
  onPress,
  canGoBack = false,

  bottomSheetContent,
  bottomSheetLabel,
  onBottomSheetClose,
  bottomSheetHeight,
}) => {
  const bottomSheetRef = React.useRef<AppBottomSheet>(null);
  const { Colors } = useTheme();
  const styles = React.useMemo(() => stylesFn(Colors), [Colors]);

  const handleButtonPress = () => {
    if (bottomSheetContent) {
      bottomSheetRef.current?.open();
    } else {
      onPress?.();
    }
  };

  return (
    <SafeAreaView style={styles.containerWrapper}>
      {screenHeadings && (
        <AppHeader canGoBack={canGoBack} heading={screenHeadings} />
      )}
      <View style={styles.container}>
        <View style={styles.childrenContainer}>{children}</View>

        {buttonLabel ? (
          <View style={styles.buttonContainer}>
            <AppButton title={buttonLabel} onPress={handleButtonPress} />
          </View>
        ) : null}
      </View>

      <AppBottomSheet
        visible={bottomSheetContent ? true : false}
        label={bottomSheetLabel}
        height={bottomSheetHeight}
        onClose={onBottomSheetClose}
      >
        {bottomSheetContent}
      </AppBottomSheet>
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
