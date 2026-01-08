import { doc, setDoc, collection, getDocs, serverTimestamp } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { db, storage } from './firebase';
import { demoProducts } from './demoProducts';

async function uploadImageFromUrl(imageUrl: string, productName: string): Promise<string> {
  try {
    const response = await fetch(imageUrl);
    const blob = await response.blob();

    const filename = imageUrl.split('/').pop() || 'image.jpg';
    const storageRef = ref(storage, `products/${Date.now()}_${filename}`);

    await uploadBytes(storageRef, blob);
    const downloadUrl = await getDownloadURL(storageRef);

    return downloadUrl;
  } catch (error) {
    console.error(`Error uploading image for ${productName}:`, error);
    throw error;
  }
}

export async function initializeFirebaseData(): Promise<boolean> {
  if (typeof window === 'undefined' || !db || !storage) {
    console.warn('Firebase not available during SSR');
    return false;
  }

  try {
    const initDoc = doc(db, 'config', 'initialization');
    const initSnapshot = await getDocs(collection(db, 'config'));

    const existingInit = initSnapshot.docs.find(d => d.id === 'initialization');
    if (existingInit && existingInit.data().isInitialized) {
      return false;
    }

    console.log('Starting Firebase initialization with demo products...');

    for (const product of demoProducts) {
      const uploadedImageUrls: string[] = [];

      for (const imageUrl of product.images) {
        try {
          const downloadUrl = await uploadImageFromUrl(imageUrl, product.title);
          uploadedImageUrls.push(downloadUrl);
        } catch (error) {
          console.error(`Failed to upload image ${imageUrl}:`, error);
        }
      }

      await setDoc(doc(collection(db, 'products')), {
        ...product,
        images: uploadedImageUrls,
        createdAt: serverTimestamp(),
      });

      console.log(`Created product: ${product.title}`);
    }

    await setDoc(initDoc, {
      isInitialized: true,
      initializedAt: serverTimestamp(),
    });

    console.log('Firebase initialization completed successfully!');
    return true;
  } catch (error) {
    console.error('Error initializing Firebase data:', error);
    throw error;
  }
}

export async function checkIfInitialized(): Promise<boolean> {
  if (typeof window === 'undefined' || !db) {
    return false;
  }

  try {
    const snapshot = await getDocs(collection(db, 'config'));
    const existingInit = snapshot.docs.find(d => d.id === 'initialization');

    return existingInit ? existingInit.data().isInitialized === true : false;
  } catch (error) {
    console.error('Error checking initialization:', error);
    return false;
  }
}
