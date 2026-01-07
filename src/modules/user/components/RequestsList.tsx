import React from 'react';
import { FlatList } from 'react-native';
import ServiceItem from './ServiceItem';
import { ServiceItemData } from '../types/user.types';

interface RequestsListProps {
  requests: ServiceItemData[];
  onAccept: (item: ServiceItemData) => void;
}

const RequestsList: React.FC<RequestsListProps> = ({ requests, onAccept }) => {
  const renderItem = React.useCallback(
    ({ item, index }: { item: ServiceItemData; index: number }) => (
      <ServiceItem
        item={item}
        index={index.toString()}
        onAccept={() => onAccept(item)}
      />
    ),
    [onAccept],
  );

  return (
    <FlatList
      data={requests}
      renderItem={renderItem}
      keyExtractor={(_, i) => i.toString()}
      showsVerticalScrollIndicator={false}
    />
  );
};

export default RequestsList;
