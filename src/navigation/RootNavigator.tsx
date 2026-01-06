import { NavigationContainer } from '@react-navigation/native';
import { useSelector } from 'react-redux';

import RoleNavigator from './RoleNavigator';
import UserNavigator from './UserNavigator';
import ProviderNavigator from './ProviderNavigator';

export default function RootNavigator() {
  // const role = useSelector(state => state.role.selectedRole);

  return (
    <NavigationContainer>
      {/* {!role && <RoleNavigator />}
      {role === 'USER' && <UserNavigator />}
      {role === 'PROVIDER' && <ProviderNavigator />} */}

      <RoleNavigator />
    </NavigationContainer>
  );
}
