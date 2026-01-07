import React from 'react';
import { View, FlatList } from 'react-native';
import ProviderRequestItem from './ProviderRequestItem';
import { dummyRequests } from '../constants/provider.dummy.data';
import { ProivderRequest } from './components.type';

type ProviderRequestsListProps = {
  requests: ProivderRequest[];
  handleOffer: () => void;
};
const ProviderRequestsList: React.FC<ProviderRequestsListProps> = ({
  requests,
  handleOffer,
}) => {
  return (
    <View style={{ flex: 1 }}>
      <FlatList
        data={requests}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <ProviderRequestItem item={item} onOffer={() => handleOffer()} />
        )}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};
export default ProviderRequestsList;
