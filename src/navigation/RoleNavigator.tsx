import { createNativeStackNavigator } from '@react-navigation/native-stack';
import RoleSelectionScreen from '@role/screens/RoleSelectionScreen';

const Stack = createNativeStackNavigator();

export default function RoleNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen
        name="RoleSelectionScreen"
        component={RoleSelectionScreen}
      />
    </Stack.Navigator>
  );
}
