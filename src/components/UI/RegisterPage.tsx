"use client";
import React, { useState } from "react";
import { registerUser } from "../../services/authService";
import Image from "next/image";
import goLogo from "../../assets/Black Primary Logo.png";

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    agencyName: "",
    businessRegNo: "",
    contactEmail: "",
    phoneNumber: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await registerUser(formData);
      console.log("Registered:", response.data);
      alert("Registration successful!");
    } catch (error) {
      console.error("Registration failed", error);
      alert("Registration failed");
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Panel */}
      <div className="bg-[#00b262] w-1/3 flex flex-col justify-center items-center text-white p-8">
        <div className="relative w-32 h-32 mb-4">
          <Image src={goLogo} alt="Go Logo" fill style={{ objectFit: "contain" }} />
        </div>
        <h2 className="text-2xl font-bold text-center">Start Your Journey with Us</h2>
        <p className="text-center mt-2 text-sm">
          Join our travel network and manage drivers, vehicles, and trips — all in one place.
        </p>
      </div>

      {/* Right Panel (Form) */}
      <div className="flex-1 flex flex-col justify-center items-center p-8">
        {/* Step indicators */}
        <div className="flex justify-center gap-4 mb-6">
          <span className="w-8 h-8 flex items-center justify-center bg-green-500 text-white rounded-full">1</span>
          <span className="w-8 h-8 flex items-center justify-center bg-gray-300 rounded-full">2</span>
          <span className="w-8 h-8 flex items-center justify-center bg-gray-300 rounded-full">3</span>
        </div>

        {/* Form */}
        <form className="w-full max-w-lg" onSubmit={handleSubmit}>
          <label className="block mb-4">
            <span className="block text-sm font-medium text-gray-700">Agency Name</span>
            <input
              type="text"
              name="agencyName"
              value={formData.agencyName}
              onChange={handleChange}
              required
              className="mt-1 block w-full border border-gray-300 rounded-md p-2"
              placeholder="Enter your official business name"
            />
          </label>

          <label className="block mb-4">
            <span className="block text-sm font-medium text-gray-700">Business Registration Number</span>
            <input
              type="text"
              name="businessRegNo"
              value={formData.businessRegNo}
              onChange={handleChange}
              required
              className="mt-1 block w-full border border-gray-300 rounded-md p-2"
              placeholder="As issued by your local transport authority"
            />
          </label>

          <label className="block mb-4">
            <span className="block text-sm font-medium text-gray-700">Contact Email</span>
            <input
              type="email"
              name="contactEmail"
              value={formData.contactEmail}
              onChange={handleChange}
              required
              className="mt-1 block w-full border border-gray-300 rounded-md p-2"
              placeholder="We'll use this for all notifications and credentials"
            />
          </label>

          <label className="block mb-6">
            <span className="block text-sm font-medium text-gray-700">Phone Number</span>
            <input
              type="tel"
              name="phoneNumber"
              value={formData.phoneNumber}
              onChange={handleChange}
              required
              className="mt-1 block w-full border border-gray-300 rounded-md p-2"
              placeholder="Preferably a mobile or WhatsApp-enabled number"
            />
          </label>

          {/* Register Button */}
          <button
            type="submit"
            className="w-full bg-[#00b262] text-white py-3 rounded-md text-lg font-bold"
          >
            REGISTER
          </button>
        </form>
      </div>
    </div>
  );
}
