import React, { useCallback, useEffect } from 'react';
import { Modal, Pressable, Text, StyleSheet, BackHandler } from 'react-native';
import { normalizeFonts, scale } from '@/theme/theme.scale';
import { useFocusEffect } from '@react-navigation/native';
import { useAppDispatch } from '@/store/hooks';
import { clearRole } from '@/modules/role/store/role.slice';

interface Props {
  visible: boolean;
  onClose: () => void;
}

const SearchingModal = ({ visible, onClose }: Props) => {
  const dispatch = useAppDispatch();

  useFocusEffect(
    useCallback(() => {
      const onBackPress = () => {
        dispatch(clearRole());
        if (visible) {
          onClose();
          return true;
        }
        return false;
      };

      const subscription = BackHandler.addEventListener(
        'hardwareBackPress',
        onBackPress,
      );

      return () => subscription.remove();
    }, [visible, onClose]),
  );

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent
      onRequestClose={onClose}
    >
      <Pressable style={styles.overlay} onPress={onClose}>
        <Text style={styles.text}>Searching Provider</Text>
      </Pressable>
    </Modal>
  );
};

export default SearchingModal;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: scale(20),
  },
  text: {
    fontSize: normalizeFonts(22),
    color: 'white',
    fontWeight: '500',
  },
});
