import React from 'react';
import { View } from 'react-native';
import { scale } from '@/theme/theme.scale';
import RoleCard from '@/modules/role/components/RoleCard';
import { Button, InputField } from '@/common/components';

type RequestItemProps = {
  item: {
    id: string;
    role: string;
    name: string;
    location: string;
    to: string;
  };
  onOffer: (id: string, amount: string) => void;
};

const ProviderRequestItem = ({ item, onOffer }: RequestItemProps) => {
  const [amount, setAmount] = React.useState('');

  return (
    <View style={{ marginBottom: scale(24) }}>
      <RoleCard
        role={item.role}
        name={item.name}
        location={item.location}
        to={item.to}
      />

      <InputField
        label="Enter Amount"
        placeholder="Enter offer price"
        value={amount}
        onChangeText={setAmount}
        inputWrapperStyle={{ marginTop: scale(16) }}
      />

      <Button title="Offer Price" onPress={() => onOffer(item.id, amount)} />
    </View>
  );
};

export default ProviderRequestItem;
