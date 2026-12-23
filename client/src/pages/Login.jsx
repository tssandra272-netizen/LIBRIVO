import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { BookOpen } from "lucide-react";

export default function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  // Validation
  const validate = () => {
    const newErrors = {};

    // Email Validation
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())
    ) {
      newErrors.email = "Enter a valid email address";
    }

    // Password Validation
    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 8) {
      newErrors.password = "Password must contain at least 8 characters";
    } else if (/\s/.test(formData.password)) {
      newErrors.password = "Password cannot contain spaces";
    }

    return newErrors;
  };

  // Handle Input Change
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));

    setSuccess("");
  };

  // Handle Submit
  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validate();

    setErrors(validationErrors);
    setSuccess("");

    if (Object.keys(validationErrors).length === 0) {
      setSuccess("Login successful!");

      // Navigate to Home Page
      setTimeout(() => {
        navigate("/");
      }, 800);
    }
  };

  const inputStyle =
    "w-full border border-[#DED5C7] rounded-lg px-4 py-3 outline-none focus:border-[#58151D] transition";

  const labelStyle =
    "block mb-2 font-semibold text-[#30251F]";

  return (
    <div className="min-h-screen bg-[#F8F3E8] flex items-center justify-center px-4 py-12">

      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 md:p-10 border border-[#DED5C7]">

        {/* Heading */}
        <div className="text-center mb-8">

          <div className="flex justify-center mb-4">
            <div className="bg-[#F3EDE2] p-4 rounded-full">
              <BookOpen size={38} className="text-[#58151D]" />
            </div>
          </div>

          <h1 className="font-['Playfair_Display'] text-3xl font-bold text-[#58151D]">
            Welcome Back
          </h1>

          <p className="font-['Lato'] text-sm text-[#766B60] mt-2">
            Login to your LIBRIVO account
          </p>

        </div>

        {/* Login Form */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="space-y-5"
        >

          {/* Email */}
          <div>
            <label className={labelStyle}>
              Email Address <span className="text-red-600">*</span>
            </label>

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email address"
              autoComplete="email"
              className={`${inputStyle} ${
                errors.email ? "border-red-500" : ""
              }`}
            />

            {errors.email && (
              <p className="text-red-600 text-sm mt-1">
                {errors.email}
              </p>
            )}
          </div>

          {/* Password */}
          <div>
            <label className={labelStyle}>
              Password <span className="text-red-600">*</span>
            </label>

            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              autoComplete="current-password"
              className={`${inputStyle} ${
                errors.password ? "border-red-500" : ""
              }`}
            />

            {errors.password && (
              <p className="text-red-600 text-sm mt-1">
                {errors.password}
              </p>
            )}
          </div>

          {/* Success Message */}
          {success && (
            <p className="text-green-700 bg-green-50 border border-green-200 p-3 rounded-lg text-sm text-center">
              {success}
            </p>
          )}

          {/* Login Button */}
          <button
            type="submit"
            className="w-full bg-[#58151D] hover:bg-[#3F0E15] text-white py-3 rounded-lg font-semibold transition"
          >
            Login
          </button>

        </form>

        {/* Registration Link */}
        <p className="text-center text-sm text-[#766B60] mt-6">
          Don't have an account?{" "}
          <Link
            to="/register"
            className="text-[#58151D] font-semibold hover:underline"
          >
            Create Account
          </Link>
        </p>

      </div>
    </div>
  );
}