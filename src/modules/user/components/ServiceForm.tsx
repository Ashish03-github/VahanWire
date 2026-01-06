import React from 'react';
import { InputField } from '@/common/components';

const ServiceForm = () => {
  return (
    <>
      <InputField label="Name" placeholder="Enter name" />
      <InputField label="From" placeholder="Enter from" />
      <InputField label="To" placeholder="Enter to" />
    </>
  );
};

export default ServiceForm;
