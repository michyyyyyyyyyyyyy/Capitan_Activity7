import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

export default function Setup() {
  const { register, handleSubmit } = useForm();
  const navigate = useNavigate();

  const onSubmit = (data) => {
    console.log(data); // not required to save
    navigate("/home");
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register("firstName", { required: true })} placeholder="First Name" />
      <input {...register("lastName", { required: true })} placeholder="Last Name" />
      <input type="file" {...register("photo")} />

      <button type="submit">Finish Setup</button>
    </form>
  );
}