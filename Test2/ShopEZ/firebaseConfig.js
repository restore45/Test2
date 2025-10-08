import { initializeApp } from "firebase/app";
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore'; 

const firebaseConfig = {
  apiKey: "AIzaSyDx1G0xUjHVdI_iqB9SNu4aqJghO5cDnJo",
  authDomain: "my-log-in-app-2-d26b2.firebaseapp.com",
  projectId: "my-log-in-app-2-d26b2",
  storageBucket: "my-log-in-app-2-d26b2.firebasestorage.app",
  messagingSenderId: "247951818624",
  appId: "1:247951818624:web:b48dafff47d59729f94b65"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const database = getFirestore(app); 

const getFirebase = () => ({ app, auth, database });

export default getFirebase;