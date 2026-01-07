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
  onOffer: () => void;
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
        leftIcon="indian-rupee-sign"
        placeholder="Enter offer price"
        keyboardType="number-pad"
        value={amount}
        onChangeText={setAmount}
        inputWrapperStyle={{ marginTop: scale(16) }}
      />

      <Button
        title="Offer Price"
        style={{ marginTop: scale(16) }}
        onPress={() => onOffer()}
      />
    </View>
  );
};

export default ProviderRequestItem;
