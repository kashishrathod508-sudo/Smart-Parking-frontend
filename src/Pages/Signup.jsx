import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

const Signup = () => {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  // watch role
  const role = watch("role");

  const onSubmit = async (data) => {
    try {
      const userData = {
        fullName: data.name,
        email: data.email,
        mobile: data.mobile,
        password: data.password,
        role: data.role,

        // Only user ke liye vehicle data bhejna
        vehicleNumber: data.role === "User" ? data.vehicleNumber : null,
        vehicleType: data.role === "User" ? data.vehicleType : null,
      };

      const res = await axios.post(
        "http://localhost:3002/user/register",
        userData
      );

      if (res.status === 201) {
        toast.success("User registered successfully 🎉");
        navigate("/");
      }
    } catch (error) {
      console.log(error);
      toast.error(error.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-xl shadow-md w-96">
        <h2 className="text-2xl font-semibold text-center mb-6">
          Create Account
        </h2>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

          {/* Full Name */}
          <div>
            <input
              type="text"
              placeholder="Full Name"
              className="w-full p-3 border rounded-lg"
              {...register("name", { required: "Name is required" })}
            />
            {errors.name && (
              <p className="text-sm text-red-500 mt-1">{errors.name.message}</p>
            )}
          </div>

          {/* Email */}
          <div>
            <input
              type="email"
              placeholder="Email"
              className="w-full p-3 border rounded-lg"
              {...register("email", { required: "Email is required" })}
            />
            {errors.email && (
              <p className="text-sm text-red-500 mt-1">{errors.email.message}</p>
            )}
          </div>

          {/* Mobile Number */}
          <div>
            <input
              type="text"
              placeholder="Mobile Number"
              className="w-full p-3 border rounded-lg"
              {...register("mobile", {
                required: "Mobile number is required",
                minLength: { value: 10, message: "Enter valid mobile number" },
                maxLength: { value: 10, message: "Enter valid mobile number" },
              })}
            />
            {errors.mobile && (
              <p className="text-sm text-red-500 mt-1">
                {errors.mobile.message}
              </p>
            )}
          </div>

          {/* Password */}
          <div>
            <input
              type="password"
              placeholder="Password"
              className="w-full p-3 border rounded-lg"
              {...register("password", { required: "Password is required" })}
            />
            {errors.password && (
              <p className="text-sm text-red-500 mt-1">
                {errors.password.message}
              </p>
            )}
          </div>

          {/* Confirm Password */}
          <div>
            <input
              type="password"
              placeholder="Confirm Password"
              className="w-full p-3 border rounded-lg"
              {...register("confirmPassword", {
                required: "Confirm password is required",
                validate: (value) =>
                  value === watch("password") || "Passwords do not match",
              })}
            />
            {errors.confirmPassword && (
              <p className="text-sm text-red-500 mt-1">
                {errors.confirmPassword.message}
              </p>
            )}
          </div>

          {/* Role */}
          <div>
            <select
              className="w-full p-3 border rounded-lg"
              {...register("role", { required: "Role is required" })}
            >
              <option value="">Select Role</option>
              <option value="Admin">Admin</option>
              <option value="User">User</option>
            </select>

            {errors.role && (
              <p className="text-sm text-red-500 mt-1">{errors.role.message}</p>
            )}
          </div>

          {/* Vehicle Details ⇒ Only for User */}
          {role === "User" && (
            <>
              {/* Vehicle Number */}
              <div>
                <input
                  type="text"
                  placeholder="Vehicle Number"
                  className="w-full p-3 border rounded-lg"
                  {...register("vehicleNumber", {
                    required: "Vehicle number is required for users",
                  })}
                />
                {errors.vehicleNumber && (
                  <p className="text-sm text-red-500 mt-1">
                    {errors.vehicleNumber.message}
                  </p>
                )}
              </div>

              {/* Vehicle Type */}
              <div>
                <select
                  className="w-full p-3 border rounded-lg"
                  {...register("vehicleType", {
                    required: "Vehicle type is required for users",
                  })}
                >
                  <option value="">Select Vehicle Type</option>
                  <option value="Two-Wheeler">Two-Wheeler</option>
                  <option value="Four-Wheeler">Four-Wheeler</option>
                </select>

                {errors.vehicleType && (
                  <p className="text-sm text-red-500 mt-1">
                    {errors.vehicleType.message}
                  </p>
                )}
              </div>
            </>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-black text-white p-3 rounded-lg hover:bg-gray-800 transition"
          >
            Sign Up
          </button>
        </form>

        <p className="text-sm text-center mt-4">
          Already have an account?{" "}
          <Link to="/" className="text-black font-medium">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;