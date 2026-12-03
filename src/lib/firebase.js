import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: 'AIzaSyDY1o9Ri5Qo5pd61Kteh0ZTySvqQ-z1Unw',
  authDomain: 'stylora-f8778.firebaseapp.com',
  projectId: 'stylora-f8778',
  storageBucket: 'stylora-f8778.firebasestorage.app',
  messagingSenderId: '159595449236',
  appId: '1:159595449236:web:1b1671552cd495aba3dd81',
  measurementId: 'G-RVGW7Z0JWV',
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);