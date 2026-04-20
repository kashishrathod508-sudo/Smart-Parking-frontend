import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import  axios from "axios";
import {useNavigate } from "react-router-dom";
import { toast } from "react-toastify";


export default function Login() {

  const navigate = useNavigate();  
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm();

 const submitHandler = async (data) => {
  try {
    const res = await axios.post("/user/login", data);

    console.log("response data...", res.data);
if (res.status === 200) {
  toast.success("login successfully");

  localStorage.setItem("token", res.data.token);
  localStorage.setItem("role", res.data.role);

  // ✅ IMPORTANT FIX
  localStorage.setItem(
    "user",
    JSON.stringify({
      _id: res.data.user?._id || res.data._id,
      role: res.data.role
    })
  );

  console.log("Saved role:", res.data.role);

  if (res.data.role === "Admin") {
    navigate("/admin");
  } else {
    navigate("/home");
  }
}
  } catch (err) {
    console.log("error...", err);
    toast.error("Login failed..");
  }
};
    
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-md">
        <h2 className="text-3xl font-bold text-center mb-6 text-blue-600">
          Login
        </h2>

        <form onSubmit={handleSubmit(submitHandler)}  className="space-y-5"> 
          <div>
            <label className="block mb-1 font-medium">Email</label>
            <input
              type="email"
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
              placeholder="Enter your email"
              {...register("email",{required:true})}
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">Password</label>
            <input
              type="password"
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
              placeholder="Enter your password"
              {...register("password", {
                  required: "Password is required",
                  minLength: {
                    value: 6,
                    message: "Minimum 6 characters"
                  }
                })}
            />
            {errors.password && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.password.message}
                </p>
              )}
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            Login
          </button>
        </form>

        <p className="text-center mt-4 text-sm text-gray-600">
          Don’t have an account?{" "}
          <Link to="/signup" className="text-blue-600 cursor-pointer hover:underline">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
};
