import { NavigationContainer } from '@react-navigation/native';
import { useSelector } from 'react-redux';

import RoleNavigator from './RoleNavigator';
import UserNavigator from './UserNavigator';
import ProviderNavigator from './ProviderNavigator';
import { useAppSelctor } from '@/store/hooks';

export default function RootNavigator() {
  const role = useAppSelctor(state => state.role.selectedRole);

  return (
    <NavigationContainer>
      {!role && <RoleNavigator />}
      {role === 'USER' && <UserNavigator />}
      {role === 'PROVIDER' && <ProviderNavigator />}
    </NavigationContainer>
  );
}
