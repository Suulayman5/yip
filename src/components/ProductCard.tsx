import React, { useEffect, useRef } from 'react';
import { View, Text, Image, TouchableOpacity, Animated } from 'react-native';
import { Product } from '../types';

interface Props {
  product: Product;
  onDelete: () => void;
  index: number;
}

export default function ProductCard({ product, onDelete, index }: Props) {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(16)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 260,
        delay: index * 60,
        useNativeDriver: true,
      }),
      Animated.timing(translateY, {
        toValue: 0,
        duration: 260,
        delay: index * 60,
        useNativeDriver: true,
      }),
    ]).start();
  }, [fadeAnim, index, translateY]);

  const currencyPrefix = product.currency === 'NGN' ? '₦' : product.currency ? `${product.currency} ` : '$';
  const imageSource = product.imageUrl ?? product.imageUri;
  const hasImage = Boolean(imageSource);
  const initial = product.name?.trim()?.charAt(0)?.toUpperCase() ?? 'P';

  return (
    <Animated.View
      style={{ opacity: fadeAnim, transform: [{ translateY }] }}
      className="mb-4 overflow-hidden rounded-[28px] border border-white/70 bg-white/90 shadow-lg"
    >
      <View className="h-1 bg-fuchsia-500" />
      <View className="flex-row items-center gap-4 p-4">
        {hasImage ? (
          <Image source={{ uri: imageSource as string }} className="h-16 w-16 rounded-2xl bg-slate-100" />
        ) : (
          <View className="h-16 w-16 items-center justify-center rounded-2xl bg-cyan-500">
            <Text className="text-xl font-black text-white">{initial}</Text>
          </View>
        )}

        <View className="flex-1 gap-2">
          <View>
            <Text className="text-lg font-black text-slate-900">{product.name}</Text>
            <Text className="text-sm font-medium text-slate-500">Fresh item in your catalog</Text>
          </View>

          <View className="flex-row items-center gap-2">
            <View className="rounded-full bg-amber-100 px-3 py-1">
              <Text className="text-sm font-bold text-amber-900">
                {currencyPrefix}
                {product.price.toFixed(2)}
              </Text>
            </View>
            <View className="rounded-full bg-cyan-50 px-3 py-1">
              <Text className="text-xs font-semibold uppercase tracking-[2px] text-cyan-800">Active</Text>
            </View>
          </View>
        </View>

        <TouchableOpacity onPress={onDelete} className="rounded-2xl bg-rose-500 px-4 py-3 active:opacity-80">
          <Text className="text-sm font-bold text-white">Delete</Text>
        </TouchableOpacity>
      </View>
    </Animated.View>
  );
}
