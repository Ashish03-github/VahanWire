import { View, Text } from 'react-native';
import React from 'react';
import { BottomSheet, Container } from '@/common/components';
import RequestSheet from '../components/RequestSheet';
import { scaleVertical } from '@/theme/theme.scale';

const RequestsScreen = () => {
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
