import React from 'react';
import { View, Alert } from 'react-native';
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
  onOffer: (amount: number) => void;
};

const ProviderRequestItem = ({ item, onOffer }: RequestItemProps) => {
  const [amount, setAmount] = React.useState('');
  const [error, setError] = React.useState('');

  const handleOfferPress = () => {
    const trimmedAmount = amount.trim();
    if (!trimmedAmount) {
      setError('Amount is required');
      return;
    }
    const numericAmount = Number(trimmedAmount);
    if (isNaN(numericAmount) || numericAmount <= 0) {
      setError('Please enter a valid amount');
      return;
    }
    setError('');
    onOffer(numericAmount);
  };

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
        onChangeText={text => {
          setAmount(text);
          if (error) setError('');
        }}
        error={error}
        inputWrapperStyle={{ marginTop: scale(16) }}
      />

      <Button
        title="Offer Price"
        style={{ marginTop: scale(16) }}
        onPress={handleOfferPress}
      />
    </View>
  );
};

export default ProviderRequestItem;
