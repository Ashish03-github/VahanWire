import colors from '@/theme/theme.colors';
import { normalizeFonts, scale } from '@/theme/theme.scale';
import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Text } from 'react-native';
import RBSheet from 'react-native-raw-bottom-sheet';

type AppBottomSheetProps = {
  label?: string;
  visible: boolean;
  onClose?: () => void;
  children: React.ReactNode;
  height?: number;
  backdropColor?: string;
};

const AppBottomSheet = ({
  label,
  visible,
  onClose,
  children,
  height,
  backdropColor = 'rgba(0,0,0,0.5)',
}: AppBottomSheetProps) => {
  const sheetRef = useRef<RBSheet>(null);

  useEffect(() => {
    if (visible) {
      sheetRef.current?.open();
    } else {
      sheetRef.current?.close();
    }
  }, [visible]);

  return (
    <RBSheet
      ref={sheetRef}
      height={height}
      openDuration={250}
      closeDuration={200}
      closeOnPressBack
      closeOnPressMask
      useNativeDriver
      onClose={onClose}
      draggable={true}
      customStyles={{
        wrapper: {
          backgroundColor: backdropColor,
        },
        container: styles.container,
        draggableIcon: styles.dragIcon,
      }}
    >
      <View style={styles.content}>
        <Text style={styles.bottomSheeLabel}>{label}</Text>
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
  bottomSheeLabel: {
    fontSize: normalizeFonts(16),
    fontWeight: '500',
    alignSelf: 'center',
  },
});
