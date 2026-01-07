import colors from '@/theme/theme.colors';
import { normalizeFonts, scale, scaleVertical } from '@/theme/theme.scale';
import React, { useRef, useCallback, useState } from 'react';
import { View, StyleSheet, Text, Dimensions } from 'react-native';
import RBSheet from 'react-native-raw-bottom-sheet';
import { useFocusEffect } from '@react-navigation/native';

type AppBottomSheetProps = {
  label?: string;
  visible: boolean;
  onClose?: () => void;
  children: React.ReactNode;
  height?: number;
  backdropColor?: string;
};

const DEFAULT_HEIGHT = 540;

const AppBottomSheet = ({
  label,
  visible,
  onClose,
  children,
  height,
  backdropColor = 'rgba(0,0,0,0.5)',
}: AppBottomSheetProps) => {
  const sheetRef = useRef<RBSheet>(null);
  const [sheetHeight, setSheetHeight] = useState(DEFAULT_HEIGHT);

  const calculateHeight = useCallback(() => {
    const screenHeight = Dimensions.get('window').height;
    const finalHeight = height && height > 0 ? height : DEFAULT_HEIGHT;
    const calculated = Math.min(scaleVertical(finalHeight), screenHeight * 0.9);
    setSheetHeight(calculated);
  }, [height, sheetHeight]);

  useFocusEffect(
    useCallback(() => {
      calculateHeight();
    }, [calculateHeight]),
  );

  React.useEffect(() => {
    if (visible) {
      sheetRef.current?.open();
    } else {
      sheetRef.current?.close();
    }
  }, [visible]);

  return (
    <RBSheet
      ref={sheetRef}
      height={sheetHeight}
      openDuration={250}
      closeDuration={200}
      closeOnPressBack
      closeOnPressMask
      draggable
      onClose={onClose}
      customStyles={{
        wrapper: {
          backgroundColor: backdropColor,
        },
        container: styles.container,
        draggableIcon: styles.dragIcon,
      }}
    >
      <View style={styles.content}>
        {label && <Text style={styles.bottomSheetLabel}>{label}</Text>}
        {children}
      </View>
    </RBSheet>
  );
};

export default AppBottomSheet;

const styles = StyleSheet.create({
  container: {
    borderTopLeftRadius: scale(24),
    borderTopRightRadius: scale(24),
    paddingHorizontal: scale(16),
    paddingTop: 8,
    backgroundColor: colors.dark.background,
    elevation: 5,
  },
  dragIcon: {
    width: scale(100),
    marginTop: scale(20),
    backgroundColor: '#999',
  },
  content: {
    flex: 1,
  },
  bottomSheetLabel: {
    fontSize: normalizeFonts(16),
    fontWeight: '500',
    alignSelf: 'center',
  },
});
