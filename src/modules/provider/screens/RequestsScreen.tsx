import { View, Text, BackHandler } from 'react-native';
import React, { useCallback } from 'react';
import { BottomSheet, Container } from '@/common/components';
import RequestSheet from '../components/RequestSheet';
import { scaleVertical } from '@/theme/theme.scale';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { useAppDispatch } from '@/store/hooks';
import { clearRole } from '@/modules/role/store/role.slice';

const RequestsScreen = () => {
  const navigation = useNavigation();
  const dispatch = useAppDispatch();
  useFocusEffect(
    useCallback(() => {
      const onHardwareBackPress = () => {
        dispatch(clearRole());
        return true;
      };
      const subscription = BackHandler.addEventListener(
        'hardwareBackPress',
        onHardwareBackPress,
      );
      return () => subscription.remove();
    }, [navigation]),
  );
  return (
    <Container
      canGoBack
      screenHeadings={'Requests'}
      bottomSheetLabel="Offer Price"
      bottomSheetContent={<RequestSheet />}
      bottomSheetHeight={500}
      buttonLabel={'Open Sheet'}
    />
  );
};

export default RequestsScreen;
