import { createNativeStackNavigator } from '@react-navigation/native-stack';
import RequestsScreen from '@/modules/provider/screens/RequestsScreen';

const Stack = createNativeStackNavigator();

export default function ProviderNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="RequestsScreen" component={RequestsScreen} />
    </Stack.Navigator>
  );
}
