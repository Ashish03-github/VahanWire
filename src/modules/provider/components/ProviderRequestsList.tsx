import React from 'react';
import { View, FlatList } from 'react-native';
import ProviderRequestItem from './ProviderRequestItem';

const dummyRequests = [
  {
    id: '1',
    role: 'type',
    name: 'Advik Baghat',
    location: 'Noida Sector 62',
    to: 'Delhi T1',
  },
  {
    id: '2',
    role: 'type',
    name: 'Rahul Sharma',
    location: 'Gurgaon',
    to: 'IGI Airport',
  },
  {
    id: '3',
    role: 'type',
    name: 'Neha Verma',
    location: 'Noida Sector 18',
    to: 'CP Delhi',
  },
];

const ProviderRequestsList = () => {
  const handleOffer = (id: string, amount: string) => {
    console.log('Offer submitted:', { id, amount });
    // API call here
  };

  return (
    <View style={{ flex: 1 }}>
      <FlatList
        data={dummyRequests}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <ProviderRequestItem item={item} onOffer={handleOffer} />
        )}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

export default ProviderRequestsList;
