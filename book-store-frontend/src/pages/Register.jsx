import Input from "../components-tag/Input";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link } from "react-router";
import { useNavigate } from "react-router";
import { userRegisterSchema } from '../validation/user';
import axiosInstances from "../service/axios";
import { useState } from "react";

function Register() {
  const navigate = useNavigate();
    const {
      register,
      handleSubmit,
      reset,
      formState: { errors },
    } = useForm({
      resolver: zodResolver(userRegisterSchema),
      mode: "onBlur",
      defaultValues: {
        name: "",
        email: "",
        password: "",
      }
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const onSubmit = async (data) => {
    try {
      setLoading(true);
      const response = await axiosInstances.post("/auth/signin", data);
      console.log(response.data);
      alert("Registerd successfully, so redirecting to Login!");
      reset();
      navigate("/");
    } catch (error) {
      if (error.response) {
          const status = error.response.status;
          switch (status) {
            case 400:
              setError("Bad Request");
              break;

            case 401:
              setError("Unauthorized. Please signup.");
              break;

            case 403:
              setError("Access Denied");
              break;

            case 404:
              setError("Resource Not Found");
              break;

            case 500:
              setError("Internal Server Error");
              break;

            default:
              setError("Something went wrong");
          }

        } else if (error.request) {
          setError("Server is not responding");
        } else {
          setError(error.message);
        }
    }
    finally {
      setLoading(false);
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
              maxLength={35}
              error={errors.name}
            />
            <Input
              label="Email Address"
              name="email"
              type="email"
              placeholder="Enter your email"
              required
              maxLength={35}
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
              maxLength={35}
              error={errors.password}
            />
            <div className="flex justify-end gap-3">
              <button type="button" onClick={() => reset()} className="bg-gray-600 text-white px-4 py-2 rounded">Reset</button>
              <button type="submit" disabled={loading} className="bg-gray-600 text-white px-4 py-2 rounded"> {loading ? 'Submitting...' : 'Submit'} </button>
            </div>
          </form>
          <Link to={-1} className="text-sm text-gray-600 mt-6">Back</Link>

        <p className="text-center text-sm text-gray-600 mt-6">
          Don't have an account?
          <Link to="/login" className="underline">Login</Link>
        </p>
        {error && <p className="text-red-600">{error}</p>}
      </div>
    </div>
  );
}

export default Register;