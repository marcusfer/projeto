import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Esta é uma configuração de cliente do Firebase e ficará visível no site.
// A proteção dos dados deve ser feita pelas regras de segurança do Firestore.
const firebaseConfig = {
  apiKey: "AIzaSyB3TV8J5GxqVt1uLamOWk0MudizzuYigW8",
  authDomain: "cursoapp-44749.firebaseapp.com",
  projectId: "cursoapp-44749",
  storageBucket: "cursoapp-44749.firebasestorage.app",
  messagingSenderId: "441797092003",
  appId: "1:441797092003:web:ad2f686029afe2f898d516",
};

const firebaseApp = initializeApp(firebaseConfig);
const db = getFirestore(firebaseApp);

export { db };
