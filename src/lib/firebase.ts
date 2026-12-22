import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: 'AIzaSyCqL0uwFmJLQJfPCW3xCHpXFPZzLVvI_UU',
  authDomain: 'gemeente-aalsmeer-web.firebaseapp.com',
  projectId: 'gemeente-aalsmeer-web',
  storageBucket: 'gemeente-aalsmeer-web.firebasestorage.app',
  messagingSenderId: '146081241299',
  appId: '1:146081241299:web:2bb44810d350f0c729dc26',
}

export const app = initializeApp(firebaseConfig)
export const db = getFirestore(app)
