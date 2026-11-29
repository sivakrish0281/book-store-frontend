import { zodResolver } from "@hookform/resolvers/zod";
import Input from "../components-tag/Input";
import { useForm } from "react-hook-form";
import { Link, useLocation } from "react-router";
import { useNavigate } from "react-router";
import { userLoginSchema } from '../validation/user';
import { useState } from "react";
import { loginApi } from "../service/auth-service";
import { useAuth } from "../auth/useAuth";

function Login() {

  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const {register, handleSubmit, formState: {errors}} = useForm({
    resolver: zodResolver(userLoginSchema),
    defaultValues: {
      email: "",
      password: ""
    }
  });

  const onSubmit = async(requestData) => {
      try {
        setLoading(true);
        const response = await loginApi(requestData);
        sessionStorage.setItem("accessToken", response.data.accessToken);
        await login(response.data.accessToken);
        alert("Login successfully, so redirecting to store!");
        navigate(
        location.state?.from?.pathname ?? "/home",
        { replace: true }
      );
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
      } finally {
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
          <button type="submit" disabled={loading} className="bg-gray-700 text-amber-50 p-2 w-full">{loading ? "Logging in..." : "Login"}</button>
        </form>

        <p className="text-center text-sm text-gray-600 mt-6">
          Don't have an account?
          <Link to="/signin" className="underline">Sign up</Link>
        </p>
        {error && <p className="text-red-600">{error}</p>}
      </div>
    </div>
  );
}

export default Login;