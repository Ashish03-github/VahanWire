import React from 'react';
import { Modal, Pressable, Text, StyleSheet } from 'react-native';
import { normalizeFonts, scale } from '@/theme/theme.scale';

interface Props {
  visible: boolean;
  onClose: () => void;
}

const SearchingModal = ({ visible, onClose }: Props) => {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent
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
