import { BackHandler } from 'react-native';
import React, { useCallback } from 'react';
import { Container } from '@/common/components';
import { scaleVertical } from '@/theme/theme.scale';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { useAppDispatch } from '@/store/hooks';
import { clearRole } from '@/modules/role/store/role.slice';
import ProviderRequestsList from '../components/ProviderRequestsList';
import { dummyRequests } from '../constants/provider.dummy.data';
import { onServiceRequest } from '@/modules/user/store/user.slice';
import { onOffer } from '../store/provider.slice';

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

  const handleOffer = () => {
    dispatch(onOffer(true));
    dispatch(clearRole());
  };

  const getBottomSheetHelper = () => {
    return {
      label: 'Offer Price',
      height: scaleVertical(500),
      content: (
        <ProviderRequestsList
          requests={dummyRequests}
          handleOffer={handleOffer}
        />
      ),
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
