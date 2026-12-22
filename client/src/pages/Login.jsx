import { useState } from "react";
import { Link } from "react-router-dom";
import { BookOpen } from "lucide-react";

export default function Login() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ) {
      newErrors.email = "Enter a valid email address";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 8) {
      newErrors.password = "Password must contain at least 8 characters";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSuccess("");

    if (validate()) {
      setSuccess("Login form validated successfully!");

      console.log("Login Data:", formData);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F3E8] flex items-center justify-center px-4 py-12">

      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 md:p-10">

        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <BookOpen size={38} className="text-[#58151D]" />
          </div>

          <h1 className="font-display text-3xl font-bold text-[#58151D]">
            Welcome Back
          </h1>

          <p className="font-sans text-sm text-[#766B60] mt-2">
            Login to your LIBRIVO account
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">

          <div>
            <label className="block text-sm font-semibold text-[#30251F] mb-2">
              Email Address
            </label>

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              className={`w-full border rounded-lg px-4 py-3 outline-none transition ${
                errors.email
                  ? "border-red-500"
                  : "border-[#DED5C7] focus:border-[#58151D]"
              }`}
            />

            {errors.email && (
              <p className="text-red-500 text-xs mt-2">
                {errors.email}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#30251F] mb-2">
              Password
            </label>

            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              className={`w-full border rounded-lg px-4 py-3 outline-none transition ${
                errors.password
                  ? "border-red-500"
                  : "border-[#DED5C7] focus:border-[#58151D]"
              }`}
            />

            {errors.password && (
              <p className="text-red-500 text-xs mt-2">
                {errors.password}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="w-full bg-[#58151D] text-white py-3 rounded-lg font-semibold hover:bg-[#76232D] transition"
          >
            Login
          </button>

          {success && (
            <p className="text-green-600 text-sm text-center">
              {success}
            </p>
          )}

        </form>

        <p className="text-center text-sm text-[#766B60] mt-6">
          Don't have an account?{" "}
          <Link
            to="/register"
            className="text-[#58151D] font-semibold hover:underline"
          >
            Register
          </Link>
        </p>

      </div>
    </div>
  );
}