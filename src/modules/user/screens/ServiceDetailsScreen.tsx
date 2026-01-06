import React, { useCallback, useState } from 'react';
import { Container } from '@/common/components';
import ServiceForm from '../components/ServiceForm';
import SearchingModal from '../components/SearchingModal';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { useAppDispatch } from '@/store/hooks';
import { clearRole } from '@/modules/role/store/role.slice';
import { BackHandler } from 'react-native';

const ServiceDetailsScreen = () => {
  const navigation = useNavigation();
  const dispatch = useAppDispatch();
  const [isModalVisible, setIsModalVisible] = useState(false);
  const toggleModal = () => {
    setIsModalVisible(prev => !prev);
  };

  useFocusEffect(
    useCallback(() => {
      const onHardwareBackPress = () => {
        setIsModalVisible(false);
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
