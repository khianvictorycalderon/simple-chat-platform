import { onAuthStateChanged, type User } from "firebase/auth";
import { useEffect, useState } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { auth } from "./config/firebase";
import LoadingPage from "./pages/Loading";
import PublicLayout from "./layouts/Public";
import ProgramPage from "./pages/Program";
import HomePage from "./pages/Home";
import RegisterPage from "./pages/Register";
import LoginPage from "./pages/Login";
import PrivateLayout from "./layouts/Private";

export default function App() {

  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  
  // Simple Authentication
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setIsLoading(false);
    });
    return unsubscribe;
  }, []);

  if (isLoading) return <LoadingPage/>

  // Page to show if user is authenticated
  if (user) {
    return (
      <Routes>
        <Route element={<PrivateLayout/>}>
          <Route path="/" element={<ProgramPage/>} ></Route>

          {/* Auth guard for logged user */}
          <Route path="/login" element={<Navigate to="/" />} ></Route>
          <Route path="/register" element={<Navigate to="/" />} ></Route>

        </Route>
      </Routes>
    );
  }

  // Normal page
  return (
    <Routes>

      <Route element={<PublicLayout/>}>
        <Route path="/" element={<HomePage/>} ></Route>
        <Route path="/login" element={<LoginPage/>} ></Route>
        <Route path="/register" element={<RegisterPage/>} ></Route>
      </Route>

    </Routes>
  );
}