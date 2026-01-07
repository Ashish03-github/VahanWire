import React, { useCallback, useState } from 'react';
import { BackHandler } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';

import { Container } from '@/common/components';
import ServiceForm from '../components/ServiceForm';
import SearchingModal from '../components/SearchingModal';
import { useAppDispatch, useAppSelctor } from '@/store/hooks';
import { clearRole } from '@/modules/role/store/role.slice';
import { scaleVertical } from '@/theme/theme.scale';
import ServiceItem from '../components/ServiceItem';
import RequestsList from '../components/RequestsList';
import { DUMMY_REQUESTS } from '../constants/user.dummy.data';
import { ServiceItemData } from '../types/user.types';
import SuccessComponent from '../components/SuccessComponent';
import { onServiceRequest } from '../store/user.slice';

type FormValues = {
  name: string;
  from: string;
  to: string;
};

const ServiceDetailsScreen = () => {
  const dispatch = useAppDispatch();
  const isServiceRequested = useAppSelctor(state => state.user.isRequested);
  const isOffered = useAppSelctor(state => state.provider.isOffered);

  console.log(
    'isoffered',
    isOffered,
    'is service requested',
    isServiceRequested,
  );
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isAccepted, setIsAccepted] = useState(false);
  const [formValues, setFormValues] = useState<FormValues>({
    name: '',
    from: '',
    to: '',
  });

  const [errors, setErrors] = useState<Partial<FormValues>>({});

  const onChange = (key: keyof FormValues, value: string) => {
    switch (key) {
      case 'name':
        setFormValues(prev => ({ ...prev, name: value }));
        setErrors(prev => ({ ...prev, name: undefined }));
        break;

      case 'from':
        setFormValues(prev => ({ ...prev, from: value }));
        setErrors(prev => ({ ...prev, from: undefined }));
        break;

      case 'to':
        setFormValues(prev => ({ ...prev, to: value }));
        setErrors(prev => ({ ...prev, to: undefined }));
        break;

      default:
        break;
    }
  };

  const validateForm = () => {
    const newErrors: Partial<FormValues> = {};

    if (!formValues.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formValues.from.trim()) {
      newErrors.from = 'From location is required';
    }

    if (!formValues.to.trim()) {
      newErrors.to = 'To location is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const onFindServices = () => {
    if (!validateForm()) return;
    dispatch(onServiceRequest(true));
    setIsModalVisible(true);
  };

  useFocusEffect(
    useCallback(() => {
      const onBackPress = () => {
        dispatch(clearRole());
        return true;
      };

      const subscription = BackHandler.addEventListener(
        'hardwareBackPress',
        onBackPress,
      );

      return () => subscription.remove();
    }, [isModalVisible, dispatch]),
  );

  const onAcceptOffer = (item: ServiceItemData) => {
    setIsAccepted(true);
  };

  const getBottomSheetHelper = () => {
    if (isAccepted) {
      return {
        height: scaleVertical(280),
        content: <SuccessComponent />,
        onClose: () => {
          dispatch(clearRole());
        },
      };
    }
    if (isServiceRequested && isOffered) {
      return {
        height: scaleVertical(530),
        content: (
          <RequestsList requests={DUMMY_REQUESTS} onAccept={onAcceptOffer} />
        ),
        onClose: () => {
          dispatch(clearRole());
        },
      };
    }
    return null;
  };

  const bottomSheet = getBottomSheetHelper();

  return (
    <Container
      screenHeadings="Services"
      buttonLabel="Find Services"
      onPress={onFindServices}
      bottomSheetContent={bottomSheet?.content}
      bottomSheetHeight={bottomSheet?.height}
      onBottomSheetClose={bottomSheet?.onClose}
    >
      <ServiceForm values={formValues} errors={errors} onChange={onChange} />

      <SearchingModal
        visible={isModalVisible}
        onClose={() => {
          dispatch(clearRole());
          setIsModalVisible(false);
        }}
      />
    </Container>
  );
};

export default ServiceDetailsScreen;
