import Input from "../components-tag/Input";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link } from "react-router";
import { useNavigate } from "react-router";
import { userRegisterSchema } from '../validation/user';
import axiosInstances from "../service/axios";

function Register() {
  const navigate = useNavigate();

    const {
      register,
      handleSubmit,
      reset,
      formState: { errors, isSubmitting },
    } = useForm({
      resolver: zodResolver(userRegisterSchema),
      mode: "onBlur",
      defaultValues: {
        name: "",
        email: "",
        password: "",
      }
    });

    const onSubmit = async (data) => {
    try {
      const response = await axiosInstances.post("/auth/signin", data);
      console.log(response.data);
      alert("Registerd successfully, so redirecting to Login!");
      reset();
      navigate("/");
    } catch (error) {
      console.error(
        "Register failed:",
        error.response?.data || error.message
      );
    }
    
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">

      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg">

        <h2 className="text-3xl font-bold text-center text-gray-800 mb-2">
          Welcome Back
        </h2>

        <p className="text-center text-gray-500 mb-8">
          Login to your account
        </p>

        <form onSubmit={handleSubmit(onSubmit)}>
            <Input
              label="name"
              name="name"
              type="text"
              placeholder="Enter your Name"
              required
              register={register}
              maxLength={25}
              error={errors.name}
            />
            <Input
              label="Email Address"
              name="email"
              type="email"
              placeholder="Enter your email"
              required
              maxLength={50}
              register={register}
              error={errors.email}
            />
            <Input
              label="Password"
              name="password"
              type="password"
              placeholder="Enter your password"
              required
              register={register}
              maxLength={25}
              error={errors.password}
            />
            <div className="flex justify-end gap-3">
              <button type="button" onClick={() => reset()} className="bg-gray-600 text-white px-4 py-2 rounded">Reset</button>
              <button type="submit" disabled={isSubmitting} className="bg-gray-600 text-white px-4 py-2 rounded"> {isSubmitting ? 'Submitting...' : 'Submit'} </button>
            </div>
          </form>
          <Link to={-1} className="text-sm text-gray-600 mt-6">Back</Link>

        <p className="text-center text-sm text-gray-600 mt-6">
          Don't have an account?
          <Link to="/login" className="underline">Sign up</Link>
        </p>

      </div>
    </div>
  );
}

export default Register;