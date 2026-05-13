export type Product = {
  id: string;
  name: string;
  description?: string;
  price: number;
  currency?: string;
  imageUri?: string;
  imageUrl?: string;
  userId?: string;
  createdAt?: string;
};

export type ToastVariant = 'success' | 'error' | 'info';
