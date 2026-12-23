import { useState } from "react";
import { Link } from "react-router-dom";
import { BookOpen } from "lucide-react";

export default function Registration() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  // Handle Input Changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: name === "phone"
        ? value.replace(/\D/g, "").slice(0, 10)
        : value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));

    setSuccess("");
  };

  // Form Validation
  const validate = () => {
    const newErrors = {};

    // Name Validation
    if (!formData.name.trim()) {
      newErrors.name = "Full name is required";
    } else if (formData.name.trim().length < 3) {
      newErrors.name = "Name must contain at least 3 characters";
    } else if (!/^[A-Za-z][A-Za-z\s.'-]*$/.test(formData.name.trim())) {
      newErrors.name = "Enter a valid name";
    }

    // Email Validation
    if (!formData.email.trim()) {
      newErrors.email = "Email address is required";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())
    ) {
      newErrors.email = "Enter a valid email address";
    }

    // Phone Validation
    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^[6-9][0-9]{9}$/.test(formData.phone.trim())) {
      newErrors.phone = "Enter a valid 10-digit Indian phone number";
    }

    // Password Validation
    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 8) {
      newErrors.password = "Password must contain at least 8 characters";
    } else if (
      !/[A-Za-z]/.test(formData.password) ||
      !/[0-9]/.test(formData.password)
    ) {
      newErrors.password = "Password must contain letters and numbers";
    } else if (/\s/.test(formData.password)) {
      newErrors.password = "Password cannot contain spaces";
    }

    // Confirm Password Validation
    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "Please confirm your password";
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    return newErrors;
  };

  // Submit Form
  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validate();

    setErrors(validationErrors);
    setSuccess("");

    if (Object.keys(validationErrors).length === 0) {
      // Clear all input fields
      setFormData({
        name: "",
        email: "",
        phone: "",
        password: "",
        confirmPassword: "",
      });

      setErrors({});

      setSuccess("Registration completed successfully!");
    }
  };

  const inputStyle =
    "font-['Lato'] w-full border rounded-lg px-4 py-3 outline-none transition focus:ring-2 focus:ring-[#58151D]/10";

  const labelStyle =
    "font-['Lato'] block text-sm font-semibold text-[#30251F] mb-2";

  return (
    <div className="min-h-screen bg-[#F8F3E8] flex items-center justify-center px-4 py-12">

      <div className="w-full max-w-lg bg-white rounded-2xl shadow-xl p-8 md:p-10 border border-[#DED5C7]">

        {/* Heading */}
        <div className="text-center mb-8">

          <div className="flex justify-center mb-4">
            <div className="bg-[#F3EDE2] p-4 rounded-full">
              <BookOpen size={38} className="text-[#58151D]" />
            </div>
          </div>

          <h1 className="font-['Playfair_Display'] text-3xl font-bold text-[#58151D]">
            Create Account
          </h1>

          <p className="font-['Lato'] text-sm text-[#766B60] mt-2">
            Join the LIBRIVO reading community
          </p>

        </div>

        {/* Registration Form */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="space-y-5"
        >

          {/* Full Name */}
          <div>
            <label className={labelStyle}>
              Full Name <span className="text-red-500">*</span>
            </label>

            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your full name"
              autoComplete="name"
              className={`${inputStyle} ${
                errors.name
                  ? "border-red-500"
                  : "border-[#DED5C7] focus:border-[#58151D]"
              }`}
            />

            {errors.name && (
              <p className="text-red-500 text-xs mt-2">
                {errors.name}
              </p>
            )}
          </div>

          {/* Email */}
          <div>
            <label className={labelStyle}>
              Email Address <span className="text-red-500">*</span>
            </label>

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email address"
              autoComplete="email"
              className={`${inputStyle} ${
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

          {/* Phone */}
          <div>
            <label className={labelStyle}>
              Phone Number <span className="text-red-500">*</span>
            </label>

            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Enter 10-digit phone number"
              autoComplete="tel"
              maxLength={10}
              className={`${inputStyle} ${
                errors.phone
                  ? "border-red-500"
                  : "border-[#DED5C7] focus:border-[#58151D]"
              }`}
            />

            {errors.phone && (
              <p className="text-red-500 text-xs mt-2">
                {errors.phone}
              </p>
            )}
          </div>

          {/* Password */}
          <div>
            <label className={labelStyle}>
              Password <span className="text-red-500">*</span>
            </label>

            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              autoComplete="new-password"
              className={`${inputStyle} ${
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

            <p className="text-xs text-[#A99B89] mt-2">
              Minimum 8 characters with letters and numbers.
            </p>
          </div>

          {/* Confirm Password */}
          <div>
            <label className={labelStyle}>
              Confirm Password <span className="text-red-500">*</span>
            </label>

            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Re-enter your password"
              autoComplete="new-password"
              className={`${inputStyle} ${
                errors.confirmPassword
                  ? "border-red-500"
                  : "border-[#DED5C7] focus:border-[#58151D]"
              }`}
            />

            {errors.confirmPassword && (
              <p className="text-red-500 text-xs mt-2">
                {errors.confirmPassword}
              </p>
            )}
          </div>

          {/* Success Message */}
          {success && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-3">
              <p className="text-green-700 text-sm text-center">
                {success}
              </p>
            </div>
          )}

          {/* Create Account Button */}
          <button
            type="submit"
            className="font-['Lato'] w-full bg-[#58151D] text-white py-3 rounded-lg font-semibold hover:bg-[#76232D] transition duration-300"
          >
            Create Account
          </button>

        </form>

        {/* Login Link */}
        <p className="font-['Lato'] text-center text-sm text-[#766B60] mt-6">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-[#58151D] font-semibold hover:underline"
          >
            Login
          </Link>
        </p>

      </div>

    </div>
  );
}