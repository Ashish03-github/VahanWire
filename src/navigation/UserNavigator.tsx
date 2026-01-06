import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ServiceDetailsScreen from '../modules/user/screens/ServiceDetailsScreen';

const Stack = createNativeStackNavigator();

export default function UserNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="ServiceDetails" component={ServiceDetailsScreen} />
    </Stack.Navigator>
  );
}
