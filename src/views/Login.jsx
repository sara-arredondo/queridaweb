import { useState } from "react";
import {
  GoogleAuthProvider,
  signInWithPopup,
} from "firebase/auth";
import { auth } from "../lib/firebase";
import LoginContainer from "../components/LoginContainer";


const ALLOWED_EMAIL = "anakata@queridaproductora.com ";

export default function Login() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const loginWithGoogle = async () => {
    setLoading(true);
    setError("");

    try {
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);

      const email = result.user.email;

      if (email !== ALLOWED_EMAIL) {
        await auth.signOut();
        setError("No tienes acceso");
        return;
      }

      console.log("Acceso autorizado:", email);
      // aquí luego rediriges
    } catch (err) {
      setError("Error al iniciar sesión");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const loginWithEmail = () => {
    // se implementa al final, como dijimos
    console.log("Login con correo (pendiente)");
  };

  return (
    <LoginContainer
      onGoogleLogin={loginWithGoogle}
      onEmailLogin={loginWithEmail}
      loading={loading}
      error={error}
    />
  );
}