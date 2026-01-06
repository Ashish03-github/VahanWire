import RequestsScreen from '@/modules/provider/screens/RequestsScreen';
import ServiceDetailsScreen from '@/modules/user/screens/ServiceDetailsScreen';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import RoleSelectionScreen from '@role/screens/RoleSelectionScreen';

const Stack = createNativeStackNavigator();

export default function RoleNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen
        name="RoleSelectionScreen"
        component={RoleSelectionScreen}
      />
      {/* <Stack.Screen
        name="ServiceDetailsScreen"
        component={ServiceDetailsScreen}
      />
      <Stack.Screen name="RequestsScreen" component={RequestsScreen} /> */}
    </Stack.Navigator>
  );
}
