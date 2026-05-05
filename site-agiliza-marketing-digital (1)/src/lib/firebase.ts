/// <reference types="vite/client" />
import { initializeApp } from 'firebase/app';
import { getFirestore, Firestore } from 'firebase/firestore';
import { getAuth, Auth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyADSVJiLKUC2ESbihm_x1ilm7W2VRslZ8s",
  authDomain: "siteagiliza-370f0.firebaseapp.com",
  projectId: "siteagiliza-370f0",
  storageBucket: "siteagiliza-370f0.firebasestorage.app",
  messagingSenderId: "1071762485705",
  appId: "1:1071762485705:web:f0c903af2ccf9364733818"
};

let app;
let db: Firestore;
let auth: Auth;

try {
  app = initializeApp(firebaseConfig);
  db = getFirestore(app);
  auth = getAuth(app);
} catch (error) {
  console.error('Error initializing Firebase:', error);
  // @ts-ignore
  db = null;
  // @ts-ignore
  auth = null;
}

export { db, auth };
