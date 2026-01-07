import React from 'react';
import { InputField } from '@/common/components';

type ServiceFormProps = {
  values: {
    name: string;
    from: string;
    to: string;
  };
  errors: {
    name?: string;
    from?: string;
    to?: string;
  };
  onChange: (key: keyof ServiceFormProps['values'], value: string) => void;
};

const ServiceForm = ({ values, errors, onChange }: ServiceFormProps) => {
  return (
    <>
      <InputField
        label="Name"
        placeholder="Enter name"
        value={values.name}
        onChangeText={text => onChange('name', text)}
        error={errors.name}
      />

      <InputField
        label="From"
        placeholder="Enter from"
        value={values.from}
        onChangeText={text => onChange('from', text)}
        error={errors.from}
      />

      <InputField
        label="To"
        placeholder="Enter to"
        value={values.to}
        onChangeText={text => onChange('to', text)}
        error={errors.to}
      />
    </>
  );
};

export default ServiceForm;
