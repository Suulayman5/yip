import { db } from './firebase';
import type { Product } from '../types';
import {
  addDoc,
  collection,
  deleteDoc,
  getDocs,
  doc,
  query,
  where,
} from '@react-native-firebase/firestore';

const COLLECTION = 'products';

export const fetchProducts = async (userId: string): Promise<Product[]> => {
  const productsRef = collection(db, COLLECTION);
  const productsQuery = query(productsRef, where('userId', '==', userId));
  const snapshot = await getDocs(productsQuery);

  const products = snapshot.docs.map((document) => ({
    id: document.id,
    ...(document.data() as Omit<Product, 'id'>),
  }));

  return products.sort((a, b) => {
    const aTime = a.createdAt ? new Date(a.createdAt).getTime() : 0;
    const bTime = b.createdAt ? new Date(b.createdAt).getTime() : 0;
    return bTime - aTime;
  });
};

export const addProduct = async (product: Omit<Product, 'id'>): Promise<Product> => {
  const docRef = await addDoc(collection(db, COLLECTION), product);
  return { id: docRef.id, ...product };
};

export const deleteProduct = async (productId: string): Promise<void> => {
  await deleteDoc(doc(collection(db, COLLECTION), productId));
};
