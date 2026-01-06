import { View, Text } from 'react-native';
import React from 'react';
import { scale, scaleVertical } from '@/theme/theme.scale';
import RoleCard from '@/modules/role/components/RoleCard';
import { Button, InputField } from '@/common/components';

const RequestSheet = () => {
  return (
    <View style={{ flex: 1, justifyContent: 'space-around' }}>
      <RoleCard
        role="type"
        name="Advik Baghat"
        location="Noida Sector 62"
        to="Delhi T1"
      />
      <InputField
        label="Enter Amount"
        inputWrapperStyle={{ marginTop: scale(20) }}
        placeholder="Enter offer price"
      />
      <Button title="Offer Price" onPress={() => {}} />
    </View>
  );
};

export default RequestSheet;
