import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';

import { LoadingIndicator } from '@/components/LoadingIndicator';
import { useAuth } from '@/hooks/useAuth';
import LoginScreen from '@/screens/LoginScreen';
import ProductFormScreen from '@/screens/ProductFormScreen';
import ProductListScreen from '@/screens/ProductListScreen';
import RegisterScreen from '@/screens/RegisterScreen';

export type RootStackParamList = {
  Login: undefined;
  Register: undefined;
  ProductList: undefined;
  ProductForm: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export function AppNavigator() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <>
        <StatusBar style="dark" />
        <LoadingIndicator label="Loading the fun stuff" />
      </>
    );
  }

  return (
    <>
      <StatusBar style={user ? 'dark' : 'light'} />
      <Stack.Navigator
        key={user ? 'app' : 'auth'}
        initialRouteName={user ? 'ProductList' : 'Login'}
        screenOptions={{
          headerShadowVisible: false,
          headerStyle: { backgroundColor: '#0f172a' },
          headerTintColor: '#ffffff',
          contentStyle: { backgroundColor: '#fff7ed' },
          headerTitleStyle: { fontWeight: '800' },
          // headerBackTitleVisible: false,
        }}
      >
        {user ? (
          <>
            <Stack.Screen name="ProductList" component={ProductListScreen} options={{ title: 'Stock Studio' }} />
            <Stack.Screen name="ProductForm" component={ProductFormScreen} options={{ title: 'Add Product' }} />
          </>
        ) : (
          <>
            <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
            <Stack.Screen name="Register" component={RegisterScreen} options={{ headerShown: false }} />
          </>
        )}
      </Stack.Navigator>
    </>
  );
}

export default AppNavigator;
