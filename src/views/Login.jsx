import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../lib/firebase";
import LoginContainer from "../components/LoginContainer";
import { useNavigate } from "react-router-dom";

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

  const handleEmailLogin = async () => {
    if (!email || !password) {
      setError("Completa correo y contraseña");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const cred = await signInWithEmailAndPassword(auth, email, password);

      if (!ALLOWED_EMAILS.includes(cred.user.email)) {
        await auth.signOut();
        setError("No tienes acceso");
        setLoading(false);
        return;
      }

      console.log("Login OK:", cred.user.email);
      navigate("/cms"); // o /admin
    } catch (e) {
      console.error(e);
      setError("Correo o contraseña incorrectos");
    } finally {
      setLoading(false);
    }
  };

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