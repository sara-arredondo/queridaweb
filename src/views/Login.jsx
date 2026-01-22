import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../lib/firebase";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { useEffect } from "react";

import LoginContainer from "../components/LoginContainer";

const ALLOWED_EMAILS = [
  "anakata@queridaproductora.com",
  "sara.arredondo.giraldo@gmail.com",
];

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();
  const { user, loading: authLoading } = useAuth();

  useEffect(() => {
    if (!authLoading && user) {
      navigate("/cms");
    }
  }, [user, authLoading]);

  const handleEmailLogin = async () => {
    if (!email || !password) {
      setError("Completa correo y contraseña");
      return;
    }

    setLoading(true);
    setError("");

    try {
          await signInWithEmailAndPassword(auth, email, password);
        } catch (e) {
          console.error(e);
          setError("Correo o contraseña incorrectos");
          setLoading(false);
        }
      };

      if (authLoading) {
        return null; 
      }

      return (
        <LoginContainer
          email={email}
          password={password}
          onEmailChange={setEmail}
          onPasswordChange={setPassword}
          onEmailLogin={handleEmailLogin}
          loading={loading}
          error={error}
        />
      );
    }
