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

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    } else if (formData.name.trim().length < 3) {
      newErrors.name = "Name must contain at least 3 characters";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ) {
      newErrors.email = "Enter a valid email address";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^[0-9]{10}$/.test(formData.phone)) {
      newErrors.phone = "Enter a valid 10-digit phone number";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 8) {
      newErrors.password = "Password must contain at least 8 characters";
    } else if (!/(?=.*[A-Za-z])(?=.*\d)/.test(formData.password)) {
      newErrors.password = "Password must contain letters and numbers";
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "Confirm your password";
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSuccess("");

    if (validate()) {
      setSuccess("Registration form validated successfully!");

      console.log("Registration Data:", formData);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F3E8] flex items-center justify-center px-4 py-12">

      <div className="w-full max-w-lg bg-white rounded-2xl shadow-xl p-8 md:p-10">

        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <BookOpen size={38} className="text-[#58151D]" />
          </div>

          <h1 className="font-display text-3xl font-bold text-[#58151D]">
            Create Account
          </h1>

          <p className="font-sans text-sm text-[#766B60] mt-2">
            Join the LIBRIVO reading community
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">

          {[
            { name: "name", label: "Full Name", type: "text" },
            { name: "email", label: "Email Address", type: "email" },
            { name: "phone", label: "Phone Number", type: "tel" },
            { name: "password", label: "Password", type: "password" },
            {
              name: "confirmPassword",
              label: "Confirm Password",
              type: "password",
            },
          ].map((field) => (
            <div key={field.name}>
              <label className="block text-sm font-semibold text-[#30251F] mb-2">
                {field.label}
              </label>

              <input
                type={field.type}
                name={field.name}
                value={formData[field.name]}
                onChange={handleChange}
                className={`w-full border rounded-lg px-4 py-3 outline-none transition ${
                  errors[field.name]
                    ? "border-red-500"
                    : "border-[#DED5C7] focus:border-[#58151D]"
                }`}
                placeholder={`Enter ${field.label.toLowerCase()}`}
              />

              {errors[field.name] && (
                <p className="text-red-500 text-xs mt-2">
                  {errors[field.name]}
                </p>
              )}
            </div>
          ))}

          <button
            type="submit"
            className="w-full bg-[#58151D] text-white py-3 rounded-lg font-semibold hover:bg-[#76232D] transition"
          >
            Register
          </button>

          {success && (
            <p className="text-green-600 text-sm text-center">
              {success}
            </p>
          )}

        </form>

        <p className="text-center text-sm text-[#766B60] mt-6">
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