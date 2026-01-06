import React, { useState } from 'react';
import { Container } from '@/common/components';
import ServiceForm from '../components/ServiceForm';
import SearchingModal from '../components/SearchingModal';

const ServiceDetailsScreen = () => {
  const [isModalVisible, setIsModalVisible] = useState(false);

  const toggleModal = () => {
    setIsModalVisible(prev => !prev);
  };

  return (
    <Container
      canGoBack
      screenHeadings="Services"
      buttonLabel="Find Services"
      onPress={toggleModal}
    >
      <ServiceForm />
      <SearchingModal visible={isModalVisible} onClose={toggleModal} />
    </Container>
  );
};

export default ServiceDetailsScreen;
