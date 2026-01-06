import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ServiceDetailsScreen from '../modules/user/screens/ServiceDetailsScreen';

const Stack = createNativeStackNavigator();

export default function UserNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen
        name="ServiceDetailsScreen"
        component={ServiceDetailsScreen}
      />
    </Stack.Navigator>
  );
}
