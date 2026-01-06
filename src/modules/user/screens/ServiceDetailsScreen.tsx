import { View, Text } from 'react-native';
import React from 'react';
import { Container, InputField } from '@/common/components';

const ServiceDetailsScreen = () => {
  return (
    <Container
      canGoBack={true}
      screenHeadings={'Service'}
      buttonLabel={'Find Services'}
    >
      <InputField label="Name" placeholder="Enter name" />
      <InputField label="From" placeholder="Enter from" />
      <InputField label="To" placeholder="Enter to" />
    </Container>
  );
};

export default ServiceDetailsScreen;
