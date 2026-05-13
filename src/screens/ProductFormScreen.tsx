import React from 'react';
import { Alert, ScrollView, Text, View } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import Button from '@/components/Button';
import Input from '@/components/Input';
import ImagePicker from '@/components/ImagePicker';
import ScreenBackdrop from '@/components/ScreenBackdrop';
import { useProducts } from '@/hooks/useProducts';
import { useNavigation } from '@react-navigation/native';

const productSchema = z.object({
  name: z.string().min(1, 'Name is required').max(50, 'Name too long'),
  price: z.string().regex(/^\d+(\.\d{1,2})?$/, 'Invalid price (e.g., 19.99)'),
  imageUri: z.string().optional(),
});

type FormData = z.infer<typeof productSchema>;

export default function ProductFormScreen() {
  const { addProduct, isAdding } = useProducts();
  const navigation = useNavigation();

  const { control, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(productSchema),
    defaultValues: { name: '', price: '', imageUri: '' },
  });

  const onSubmit = async (data: FormData) => {
    try {
      await addProduct({
        name: data.name,
        price: parseFloat(data.price),
        description: '',
        currency: 'NGN',
        imageUri: data.imageUri ?? '',
      });
      navigation.goBack();
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Unable to add product';
      Alert.alert('Error', message);
    }
  };

  return (
    <View className="flex-1 bg-[#fff7ed]">
      <ScreenBackdrop />
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 16, paddingBottom: 40 }}
        showsVerticalScrollIndicator={false}
      >
        <View className="mb-5 rounded-[32px] bg-slate-950 px-5 py-5 shadow-2xl">
          <Text className="text-xs font-bold uppercase tracking-[4px] text-cyan-100">New product</Text>
          <Text className="mt-3 text-4xl font-black text-white">Add a fresh item</Text>
          <Text className="mt-3 text-base leading-6 text-slate-200">
            Keep it short, keep it sharp, and give your catalog something fun to show off.
          </Text>
        </View>

        <View className="gap-4 rounded-[32px] bg-white/95 p-5 shadow-2xl">
          <Controller
            control={control}
            name="imageUri"
            render={({ field }) => (
              <ImagePicker
                label="Product Image"
                value={field.value}
                onChange={field.onChange}
                error={errors.imageUri?.message}
              />
            )}
          />

          <Controller
            control={control}
            name="name"
            render={({ field }) => (
              <Input
                label="Product Name"
                placeholder="e.g., Wireless Headphones"
                value={field.value}
                onChangeText={field.onChange}
                error={errors.name?.message}
              />
            )}
          />

          <Controller
            control={control}
            name="price"
            render={({ field }) => (
              <Input
                label="Price (NGN)"
                placeholder="29.99"
                keyboardType="numeric"
                value={field.value}
                onChangeText={field.onChange}
                error={errors.price?.message}
              />
            )}
          />

          <View className="rounded-[24px] bg-cyan-50 px-4 py-4">
            <Text className="text-sm font-bold uppercase tracking-[2px] text-cyan-800">Quick tip</Text>
            <Text className="mt-2 text-sm leading-6 text-slate-600">
              Keep names punchy and prices clean so the catalog feels breezy on small screens.
            </Text>
          </View>

          <Button
            title={isAdding ? 'Saving product...' : 'Add Product'}
            onPress={handleSubmit(onSubmit)}
            disabled={isAdding}
          />
        </View>
      </ScrollView>
    </View>
  );
}
