import React from "react";
import { useForm } from "react-hook-form";
import axios from "axios"
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
export default function Register() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const navigate = useNavigate()
  const onSubmit = async(data) => {
   try{
    const res = await axios.post("http://localhost:8181/user/register",data,{withCredentials:true})
    toast.success(res.data.message)
    navigate("/dashboard")
   }catch(error){
    console.log(error);
   }
  };


  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Create your account
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Start building better habits today
          </p>
        </div>

        {/* Card */}
        <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-7">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">

            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Email
              </label>

              <input
                id="email"
                type="email"
                placeholder="you@example.com"
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: "Enter a valid email address",
                  },
                })}
                className={`w-full rounded-lg border px-4 py-3 text-sm outline-none transition
                  ${
                    errors.email
                      ? "border-red-400 focus:ring-2 focus:ring-red-100"
                      : "border-gray-300 focus:border-gray-900 focus:ring-2 focus:ring-gray-100"
                  }`}
              />

              {errors.email && (
                <p className="mt-1.5 text-sm text-red-500">
                  {errors.email.message}
                </p>
              )}
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Password
              </label>

              <input
                id="password"
                type="password"
                placeholder="Minimum 8 characters"
                {...register("password", {
                  required: "Password is required",
                  minLength: {
                    value: 8,
                    message: "Password must be at least 8 characters",
                  },
                  maxLength: {
                    value: 20,
                    message: "Password cannot exceed 20 characters",
                  },
                })}
                className={`w-full rounded-lg border px-4 py-3 text-sm outline-none transition
                  ${
                    errors.password
                      ? "border-red-400 focus:ring-2 focus:ring-red-100"
                      : "border-gray-300 focus:border-gray-900 focus:ring-2 focus:ring-gray-100"
                  }`}
              />

              {errors.password && (
                <p className="mt-1.5 text-sm text-red-500">
                  {errors.password.message}
                </p>
              )}
            </div>

            {/* Timezone */}
            <div>
              <label
                htmlFor="timezone"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Timezone
              </label>

              <select
                id="timezone"
                {...register("timezone", {
                  required: "Please select your timezone",
                })}
                defaultValue=""
                className={`w-full rounded-lg border px-4 py-3 text-sm bg-white outline-none transition
                  ${
                    errors.timezone
                      ? "border-red-400 focus:ring-2 focus:ring-red-100"
                      : "border-gray-300 focus:border-gray-900 focus:ring-2 focus:ring-gray-100"
                  }`}
              >
                <option value="" disabled>
                  Select your timezone
                </option>

                <option value="Asia/Kolkata">
                  Asia/Kolkata (India)
                </option>

                <option value="America/New_York">
                  America/New_York
                </option>

                <option value="America/Los_Angeles">
                  America/Los_Angeles
                </option>

                <option value="Europe/London">
                  Europe/London
                </option>

                <option value="Europe/Berlin">
                  Europe/Berlin
                </option>

                <option value="Asia/Tokyo">
                  Asia/Tokyo
                </option>

                <option value="Australia/Sydney">
                  Australia/Sydney
                </option>
              </select>

              {errors.timezone && (
                <p className="mt-1.5 text-sm text-red-500">
                  {errors.timezone.message}
                </p>
              )}
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full rounded-lg bg-gray-900 py-3 text-sm font-semibold text-white
                         hover:bg-gray-800 active:scale-[0.99] transition"
            >
              Create account
            </button>
          </form>

          {/* Login */}
          <p className="text-center text-sm text-gray-500 mt-6">
            Already have an account?{" "}
            <button
              type="button"
              onClick={()=>navigate("/")}
              className="font-semibold text-gray-900 hover:underline"
            >
              Log in
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}