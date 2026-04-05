import { useForm } from "react-hook-form";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";
import { useNavigate } from "react-router-dom";
await createUserWithEmailAndPassword(auth, data.email, data.password);

export default function Register() {
  const { register, handleSubmit, watch } = useForm();
  const navigate = useNavigate();

  const onSubmit = (data) => {
    createUserWithEmailAndPassword(auth, data.email, data.password)
      .then(() => {
        alert("Registered!");
        navigate("/setup-account");
      })
      .catch((err) => alert(err.message));
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register("email", { required: true })} placeholder="Email" />

      <input
        type="password"
        {...register("password", { required: true, minLength: 6 })}
        placeholder="Password"
      />

      <input
        type="password"
        {...register("confirmPassword", {
          validate: (value) =>
            value === watch("password") || "Passwords do not match",
        })}
        placeholder="Confirm Password"
      />
        
      <button type="submit">Register</button>
    </form>
    
  );
}