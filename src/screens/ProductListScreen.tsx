import React, { useEffect } from 'react';
import { FlatList, Pressable, Text, TouchableOpacity, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import LoadingIndicator from '@/components/LoadingIndicator';
import ProductCard from '@/components/ProductCard';
import ScreenBackdrop from '@/components/ScreenBackdrop';
import { useAuth } from '@/hooks/useAuth';
import { useProducts } from '@/hooks/useProducts';
import { useToast } from '@/hooks/useToast';
import type { RootStackParamList } from '@/navigation/AppNavigator';

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'ProductList'>;

export default function ProductListScreen() {
  const { products, isLoading, deleteProduct, limitReached } = useProducts();
  const { showToast } = useToast();
  const navigation = useNavigation<NavigationProp>();
  const { logOut, user } = useAuth();
  useEffect(() => {
    if (limitReached) {
      showToast('You have reached the limit of 5 products', 'info');
    }
  }, [limitReached, showToast]);

  if (isLoading) return <LoadingIndicator label="Warming up your shop" />;

  return (
    <View className="flex-1 bg-[#fff7ed]">
      <ScreenBackdrop />
      <View className="px-5 pb-4 pt-3">
        <View className="flex-row items-start justify-between gap-4">
          <View className="flex-1">
            <Text className="text-xs font-bold uppercase tracking-[4px] text-fuchsia-600">miniStock</Text>
            <Text className="mt-2 text-4xl font-black text-slate-950">Stock that feels alive</Text>
            <Text className="mt-3 text-base leading-6 text-slate-600">
              Manage up to 5 products with a bright, friendly dashboard built to stay quick.
            </Text>
            <Text className="mt-3 text-sm font-semibold text-slate-500">
              {user?.displayName || user?.email ? `Signed in as ${user.displayName || user.email}` : 'Ready to build your catalog'}
            </Text>
          </View>

          <TouchableOpacity
            onPress={() => logOut()}
            className="rounded-full bg-slate-950 px-4 py-3 shadow-lg active:opacity-80"
          >
            <Text className="text-sm font-bold text-white">Logout</Text>
          </TouchableOpacity>
        </View>

        <View className="mt-5 flex-row gap-3">
          <View className="flex-1 rounded-[24px] bg-fuchsia-600 px-4 py-4 shadow-lg">
            <Text className="text-xs font-bold uppercase tracking-[2px] text-fuchsia-100">Products</Text>
            <Text className="mt-2 text-3xl font-black text-white">{products.length}</Text>
          </View>
          <View className="flex-1 rounded-[24px] bg-cyan-500 px-4 py-4 shadow-lg">
            <Text className="text-xs font-bold uppercase tracking-[2px] text-cyan-50">Remaining</Text>
            <Text className="mt-2 text-3xl font-black text-white">{Math.max(5 - products.length, 0)}</Text>
          </View>
        </View>
      </View>

      <View className="flex-1 rounded-t-[32px] bg-white/85 px-4 pt-4">
        <FlatList
          data={products}
          keyExtractor={(item) => item.id}
          renderItem={({ item, index }) => (
            <ProductCard product={item} onDelete={() => deleteProduct(item.id)} index={index} />
          )}
          contentContainerStyle={{ paddingBottom: 120 }}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View className="mt-10 items-center rounded-[32px] border border-dashed border-fuchsia-200 bg-white px-6 py-10">
              <Text className="text-xl font-black text-slate-900">No products yet</Text>
              <Text className="mt-2 text-center text-sm leading-6 text-slate-500">
                Tap the floating plus button and add your first bright little product.
              </Text>
            </View>
          }
        />
      </View>

      <Pressable
        className={`absolute bottom-6 right-6 h-16 w-16 items-center justify-center rounded-full bg-fuchsia-600 shadow-2xl ${
          limitReached ? 'opacity-50' : ''
        }`}
        onPress={() => {
          if (limitReached) {
            showToast('Cannot add more than 5 products', 'error');
          } else {
            navigation.navigate('ProductForm');
          }
        }}
        disabled={limitReached}
      >
        <Text className="text-3xl font-black leading-none text-white">+</Text>
      </Pressable>
    </View>
  );
}
