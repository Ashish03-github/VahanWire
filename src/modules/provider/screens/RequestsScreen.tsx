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

  const onClose = () => {
    dispatch(clearRole());
  };

  const getBottomSheetHelper = () => {
    return {
      label: 'Offer Price',
      height: scaleVertical(500),
      content: <RequestSheet />,
      onClose: onClose,
    };
  };

  return (
    <Container
      canGoBack
      screenHeadings={'Requests'}
      bottomSheetLabel={getBottomSheetHelper().label}
      bottomSheetContent={getBottomSheetHelper().content}
      onBottomSheetClose={getBottomSheetHelper().onClose}
      bottomSheetHeight={getBottomSheetHelper().height}
      onPress={onClose}
    />
  );
};

export default RequestsScreen;
