import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { fetchProducts, addProduct, deleteProduct } from '../services/productService';
import { uploadProductImage } from '../services/storageService';
import { Product } from '../types';
import { useAuth } from './useAuth';
import { useToast } from './useToast';
import { DEFAULT_CURRENCY } from '../utils/constants';

export const useProducts = () => {
  const { user } = useAuth();
  const { showToast } = useToast();
  const queryClient = useQueryClient();

  const {
    data: products = [],
    isLoading,
  } = useQuery({
    queryKey: ['products', user?.uid],
    queryFn: () => fetchProducts(user!.uid),
    enabled: !!user,
  });

  const addProductMutation = useMutation({
    mutationFn: async (newProduct: Omit<Product, 'id' | 'userId' | 'createdAt'> & { imageUri: string }) => {
      if (!user) throw new Error('User not authenticated');
      if (products.length >= 5) throw new Error('Product limit reached (max 5)');

      const imageUrl = newProduct.imageUri ? await uploadProductImage(user.uid, newProduct.imageUri) : '';
      
      const productData = {
        name: newProduct.name,
        price: newProduct.price,
        imageUrl: imageUrl || undefined,
        description: '',
        currency: DEFAULT_CURRENCY,
        userId: user.uid,
        createdAt: new Date().toISOString(),
      };
      return addProduct(productData);
    },
    onMutate: async (newProduct) => {
      // Optimistic update
      await queryClient.cancelQueries({ queryKey: ['products', user?.uid] });
      const previousProducts = queryClient.getQueryData<Product[]>(['products', user?.uid]);
      
      const optimisticProduct: Product = {
        id: `temp-${Date.now()}`,
        name: newProduct.name,
        price: newProduct.price,
        imageUri: newProduct.imageUri || undefined,
        description: '',
        currency: DEFAULT_CURRENCY,
        userId: user!.uid,
        createdAt: new Date().toISOString(),
      };
      
      queryClient.setQueryData(['products', user?.uid], (old: Product[] = []) => [optimisticProduct, ...old]);
      console.log('Optimistically added product=========>>>>>>>>>>', optimisticProduct);
      return { previousProducts };
    },
    onError: (err: unknown, _, context) => {
      queryClient.setQueryData(['products', user?.uid], context?.previousProducts);
      const message = err instanceof Error ? err.message : 'Failed to add product';
      console.error('Error adding product=========>>>>>>>>', message);
      showToast(message, 'error');
    },
    onSuccess: () => {
      showToast('Product added successfully!', 'success');
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['products', user?.uid] });
    },
  });

  const deleteProductMutation = useMutation({
    mutationFn: deleteProduct,
    onMutate: async (productId) => {
      await queryClient.cancelQueries({ queryKey: ['products', user?.uid] });
      const previousProducts = queryClient.getQueryData<Product[]>(['products', user?.uid]);
      queryClient.setQueryData(['products', user?.uid], (old: Product[] = []) => old.filter(p => p.id !== productId));
      return { previousProducts };
    },
    onError: (_, __, context) => {
      queryClient.setQueryData(['products', user?.uid], context?.previousProducts);
      showToast('Failed to delete product', 'error');
    },
    onSuccess: () => showToast('Product deleted', 'info'),
    onSettled: () => queryClient.invalidateQueries({ queryKey: ['products', user?.uid] }),
  });

  return {
    products,
    isLoading,
    addProduct: addProductMutation.mutateAsync,
    deleteProduct: deleteProductMutation.mutateAsync,
    isAdding: addProductMutation.isPending,
    limitReached: products.length >= 5,
  };
};
