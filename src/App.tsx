import { onAuthStateChanged, type User } from "firebase/auth";
import { useEffect, useState } from "react";
import { Routes } from "react-router-dom";
import { auth } from "./config/firebase";
import LoadingPage from "./pages/Loading";

export default function App() {

  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  
  // Authentication
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setIsLoading(false);
    });
    return unsubscribe;
  }, []);

  if (isLoading) return <LoadingPage/>

  return (
    <Routes>

    </Routes>
  );
}