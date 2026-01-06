import React from 'react';
import { Provider } from 'react-redux';
import { store } from './store/store';
import { StatusBar } from 'react-native';
import RootNavigator from './navigation/RootNavigator';
import useTheme from './common/hooks/useTheme';

// export type RootStackParamList = {
//   Products: { product: Product };
//   ProductDetails: { productId: string };
//   Cart: undefined;
// };

const App = () => {
  const { Colors } = useTheme();

  return (
    <Provider store={store}>
      <StatusBar
        backgroundColor={Colors.primary}
        barStyle="dark-content"
        translucent={false}
      />
      <RootNavigator />
    </Provider>
  );
};

export default App;
