import { View, Text, FlatList } from 'react-native';
import React, { useEffect } from 'react';
import ServiceItem from './ServiceItem';
import { DUMMY_REQUESTS } from '../constants/user.dummy.data';
import { ServiceItemData } from '../types/user.types';
import SuccessComponent from './SuccessComponent';

interface RequestsListProps {
  isAccepted: boolean;
  requests: ServiceItemData[];
  onAccept: (item: ServiceItemData) => void;
}
const RequestsList: React.FC<RequestsListProps> = ({
  isAccepted,
  requests,
  onAccept,
}) => {
  // useEffect(() => {}, [isAccepted]);

  const renderItem = React.useCallback(
    ({ item, index }: { item: ServiceItemData; index: number }) => (
      <ServiceItem
        item={item}
        onAccept={() => onAccept(item)}
        index={index.toString()}
      />
    ),
    [],
  );
  return (
    <>
      {!isAccepted ? (
        <FlatList
          data={requests}
          renderItem={renderItem}
          keyExtractor={(_, i) => i.toString()}
          showsVerticalScrollIndicator={false}
        />
      ) : (
        <SuccessComponent />
      )}
    </>
  );
};

export default RequestsList;
