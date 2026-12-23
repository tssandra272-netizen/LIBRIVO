import { useState } from "react";
import { Mail, Phone, MapPin, Send, BookOpen } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    } else if (formData.name.trim().length < 3) {
      newErrors.name = "Name must contain at least 3 characters";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Enter a valid email address";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^[6-9][0-9]{9}$/.test(formData.phone)) {
      newErrors.phone = "Enter a valid 10-digit phone number";
    }

    if (!formData.address.trim()) {
      newErrors.address = "Address is required";
    }

    if (!formData.subject.trim()) {
      newErrors.subject = "Subject is required";
    }

    // Message is optional
    if (
      formData.message.trim() &&
      formData.message.trim().length < 10
    ) {
      newErrors.message = "Message must contain at least 10 characters";
    }

    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]:
        name === "phone"
          ? value.replace(/\D/g, "").slice(0, 10)
          : value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));

    setSuccess("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      setSuccess("Your message has been submitted successfully!");

      setFormData({
        name: "",
        email: "",
        phone: "",
        address: "",
        subject: "",
        message: "",
      });
    }
  };

  const inputStyle =
    "w-full border border-[#DED5C7] rounded-lg px-4 py-3 outline-none focus:border-[#58151D] transition";

  const labelStyle =
    "block mb-2 font-semibold text-[#30251F]";

  const Required = () => (
    <span className="text-red-600 ml-1 font-bold">*</span>
  );

  return (
    <section className="bg-[#F8F3E8] min-h-screen px-6 py-16">
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-12">
          <p className="text-[#A47B3C] uppercase tracking-[3px] text-sm mb-3">
            Get In Touch
          </p>

          <h1 className="font-['Playfair_Display'] text-4xl md:text-5xl font-bold text-[#30251F]">
            Contact Us
          </h1>

          <p className="text-[#766B60] mt-4">
            Have questions? We'd love to hear from you.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10">

          {/* Contact Information */}
          <div className="bg-[#58151D] text-white rounded-2xl p-8 md:p-10">

            <BookOpen size={38} className="text-[#D8B66E] mb-6" />

            <h2 className="font-['Playfair_Display'] text-3xl font-bold mb-4">
              Let's Connect
            </h2>

            <p className="text-white/75 mb-10 leading-7">
              Feel free to contact us for book rentals, memberships,
              availability and other enquiries.
            </p>

            <div className="space-y-7">

              <div className="flex gap-4 items-start">
                <Mail className="text-[#D8B66E]" />
                <div>
                  <p className="font-semibold">Email</p>
                  <p className="text-white/75">
                    support@librivo.com
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <Phone className="text-[#D8B66E]" />
                <div>
                  <p className="font-semibold">Phone</p>
                  <p className="text-white/75">
                    +91 98765 43210
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <MapPin className="text-[#D8B66E]" />
                <div>
                  <p className="font-semibold">Address</p>
                  <p className="text-white/75">
                    Kerala, India
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white border border-[#DED5C7] rounded-2xl p-8 md:p-10">

            <h2 className="font-['Playfair_Display'] text-2xl font-bold text-[#30251F] mb-3">
              Send Us a Message
            </h2>

           

            <form
              onSubmit={handleSubmit}
              noValidate
              className="space-y-5"
            >

              {/* Full Name */}
              <div>
                <label className={labelStyle}>
                  Full Name <Required />
                </label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  className={`${inputStyle} ${
                    errors.name ? "border-red-500" : ""
                  }`}
                />

                {errors.name && (
                  <p className="text-red-600 text-sm mt-1">
                    {errors.name}
                  </p>
                )}
              </div>

              {/* Email */}
              <div>
                <label className={labelStyle}>
                  Email Address <Required />
                </label>

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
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

              {/* Phone */}
              <div>
                <label className={labelStyle}>
                  Phone Number <Required />
                </label>

                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter 10-digit phone number"
                  maxLength={10}
                  className={`${inputStyle} ${
                    errors.phone ? "border-red-500" : ""
                  }`}
                />

                {errors.phone && (
                  <p className="text-red-600 text-sm mt-1">
                    {errors.phone}
                  </p>
                )}
              </div>

              {/* Address */}
              <div>
                <label className={labelStyle}>
                  Address <Required />
                </label>

                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="Enter your full address"
                  rows={3}
                  className={`${inputStyle} ${
                    errors.address ? "border-red-500" : ""
                  }`}
                />

                {errors.address && (
                  <p className="text-red-600 text-sm mt-1">
                    {errors.address}
                  </p>
                )}
              </div>

              {/* Subject */}
              <div>
                <label className={labelStyle}>
                  Subject <Required />
                </label>

                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Enter subject"
                  className={`${inputStyle} ${
                    errors.subject ? "border-red-500" : ""
                  }`}
                />

                {errors.subject && (
                  <p className="text-red-600 text-sm mt-1">
                    {errors.subject}
                  </p>
                )}
              </div>

              {/* Your Message - Optional */}
              <div>
                <label className={labelStyle}>
                  Your Message
                  <span className="text-[#766B60] text-xs font-normal ml-2">
                    (Optional)
                  </span>
                </label>

                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  rows={4}
                  className={`${inputStyle} ${
                    errors.message ? "border-red-500" : ""
                  }`}
                />

                {errors.message && (
                  <p className="text-red-600 text-sm mt-1">
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Success Message */}
              {success && (
                <p className="text-green-700 bg-green-50 border border-green-200 p-3 rounded-lg">
                  {success}
                </p>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-[#58151D] hover:bg-[#3F0E15] text-white py-3 rounded-lg flex items-center justify-center gap-2 font-semibold transition"
              >
                Send Message
                <Send size={18} />
              </button>

            </form>
          </div>

        </div>
      </div>
    </section>
  );
}
