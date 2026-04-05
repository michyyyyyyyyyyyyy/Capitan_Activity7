import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import {
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
} from "firebase/auth";
import { auth } from "../firebase";

export default function LoginPage() {
  const { register, handleSubmit } = useForm();
  const navigate = useNavigate();

  // ✅ Email & Password Login
  const onSubmit = async (data) => {
    try {
      await signInWithEmailAndPassword(auth, data.email, data.password);
      alert("Login successful!");
      navigate("/home");
    } catch (error) {
      alert("User not found or wrong password!");
    }
  };

  // ✅ Google Login
  const googleLogin = async () => {
    const provider = new GoogleAuthProvider();

    try {
      await signInWithPopup(auth, provider);
      alert("Google login successful!");
      navigate("/home");
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register("email", { required: true })} placeholder="Email" />
      
      <input
        type="password"
        {...register("password", { required: true })}
        placeholder="Password"
      />

      <button type="submit">Login</button>

      <button type="button" onClick={googleLogin}>
        Login with Google
      </button>
    </form>
  );
}