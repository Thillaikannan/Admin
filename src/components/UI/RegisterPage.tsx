// src/components/UI/RegisterPage.tsx

"use client";

import React, { useState, useEffect } from "react";
import { registerUser } from "../../services/authService";
import Image from "next/image";
import goLogo from "../../assets/Black Icon.png";
import { motion, AnimatePresence } from "framer-motion";
import { useDispatch, useSelector } from "react-redux";
import { RootState, AppDispatch } from "../../store";
import {
  registerStart,
  registerSuccess,
  registerFailure,
  resetAuthStatus,
} from "../../store/slices/authSlice";
import { useRouter } from "next/navigation";

// Define the shape of your form data and file data
interface FormData {
  agencyName: string;
  businessRegNo: string;
  contactEmail: string;
  phoneNumber: string;
  password?: string;
  confirmPassword?: string;
}

interface FileData {
  businessLicense: File | null;
  roadTransportPermit: File | null;
  travelInsurance?: File | null;
}

// Define the steps of your multi-step form
const steps = [
  { id: 1, name: "Contact Info" },
  { id: 2, name: "Password" },
  { id: 3, name: "Documents" },
];

export default function RegisterPage() {
  const [formData, setFormData] = useState<FormData>({
    agencyName: "",
    businessRegNo: "",
    contactEmail: "",
    phoneNumber: "",
    password: "",
    confirmPassword: "",
  });
  const [fileData, setFileData] = useState<FileData>({
    businessLicense: null,
    roadTransportPermit: null,
    travelInsurance: null,
  });
  const [currentStep, setCurrentStep] = useState(1);
  const dispatch = useDispatch<AppDispatch>();
  const { status, isAuthenticated } = useSelector((state: RootState) => state.auth);
  const router = useRouter();

  // Redirect to homepage if user is already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      router.push("/");
    }
  }, [isAuthenticated, router]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, files } = e.target;
    if (files && files.length > 0) {
      setFileData((prev) => ({ ...prev, [name]: files[0] }));
    }
  };

  const handleNextStep = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (currentStep === 1) {
      if (
        formData.agencyName &&
        formData.businessRegNo &&
        formData.contactEmail &&
        formData.phoneNumber
      ) {
        setCurrentStep(2);
      } else {
        alert("Please fill out all fields.");
      }
    } else if (currentStep === 2) {
      if (
        formData.password &&
        formData.confirmPassword &&
        formData.password === formData.confirmPassword
      ) {
        setCurrentStep(3);
      } else {
        alert("Passwords do not match or are invalid.");
      }
    } else if (currentStep === 3) {
      handleSubmit();
    }
  };

  const handleSubmit = async () => {
    dispatch(registerStart());

    const submissionData = new FormData();
    submissionData.append("agencyName", formData.agencyName);
    submissionData.append("businessRegNo", formData.businessRegNo);
    submissionData.append("contactEmail", formData.contactEmail);
    submissionData.append("phoneNumber", formData.phoneNumber);
    if (formData.password) {
      submissionData.append("password", formData.password);
    }
    if (fileData.businessLicense)
      submissionData.append("businessLicense", fileData.businessLicense);
    if (fileData.roadTransportPermit)
      submissionData.append("roadTransportPermit", fileData.roadTransportPermit);
    if (fileData.travelInsurance)
      submissionData.append("travelInsurance", fileData.travelInsurance);

    try {
      const response = await registerUser(submissionData);
      dispatch(registerSuccess(response.data));
      localStorage.setItem("registrationData", JSON.stringify(response.data));
    } catch (error: any) {
      dispatch(registerFailure(error.message));
    }
  };

  const handleBackToForm = () => {
    dispatch(resetAuthStatus());
  };

  const renderFormContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <>
            <label className="block mb-6 font-custom">
              <span className="block text-sm font-medium text-gray-700 mb-1">
                Agency Name
              </span>
              <input
                type="text"
                name="agencyName"
                value={formData.agencyName}
                onChange={handleChange}
                required
                className="mt-1 block w-full border-b border-gray-300 rounded-none p-3 focus:border-[#00b262] transition font-custom"
                placeholder="Enter your official business name"
              />
            </label>
            <label className="block mb-6 font-custom">
              <span className="block text-sm font-medium text-gray-700 mb-1">
                Business Registration Number
              </span>
              <input
                type="text"
                name="businessRegNo"
                value={formData.businessRegNo}
                onChange={handleChange}
                required
                className="mt-1 block w-full border-b border-gray-300 rounded-none p-3 focus:border-[#00b262] transition font-custom"
                placeholder="As issued by your local transport authority"
              />
            </label>
            <label className="block mb-6 font-custom">
              <span className="block text-sm font-medium text-gray-700 mb-1">
                Contact Email
              </span>
              <input
                type="email"
                name="contactEmail"
                value={formData.contactEmail}
                onChange={handleChange}
                required
                className="mt-1 block w-full border-b border-gray-300 rounded-none p-3 focus:border-[#00b262] transition font-custom"
                placeholder="We'll use this for all notifications and credentials"
              />
            </label>
            <label className="block mb-8 font-custom">
              <span className="block text-sm font-medium text-gray-700 mb-1">
                Phone Number
              </span>
              <input
                type="tel"
                name="phoneNumber"
                value={formData.phoneNumber}
                onChange={handleChange}
                required
                className="mt-1 block w-full border-b border-gray-300 rounded-none p-3 focus:border-[#00b262] transition font-custom"
                placeholder="Preferably a mobile or WhatsApp-enabled number"
              />
            </label>
          </>
        );
      case 2:
        return (
          <>
            <label className="block mb-6 font-custom">
              <span className="block text-sm font-medium text-gray-700 mb-1">
                Create Password
              </span>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
                className="mt-1 block w-full border-b border-gray-300 rounded-none p-3 focus:border-[#00b262] transition font-custom"
                placeholder="Minimum 8 characters with a number or symbol"
              />
            </label>
            <label className="block mb-6 font-custom">
              <span className="block text-sm font-medium text-gray-700 mb-1">
                Confirm Password
              </span>
              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
                className="mt-1 block w-full border-b border-gray-300 rounded-none p-3 focus:border-[#00b262] transition font-custom"
                placeholder="Rewrite the Password"
              />
            </label>
          </>
        );
      case 3:
        return (
          <>
            <div className="space-y-6 font-custom">
              <div className="border border-green-200 rounded-lg p-6">
                <p className="text-sm font-bold text-gray-700 mb-2">Business License</p>
                <label
                  htmlFor="businessLicense"
                  className="flex items-center justify-center p-4 border border-dashed border-gray-400 rounded-lg cursor-pointer hover:bg-gray-50 transition"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                    className="w-6 h-6 text-gray-600 mr-2"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5"
                    />
                  </svg>
                  <span className="text-gray-600 text-sm">
                    {fileData.businessLicense?.name || "Upload the Document"}
                  </span>
                  <input
                    id="businessLicense"
                    type="file"
                    name="businessLicense"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                </label>
                <p className="text-xs text-gray-500 mt-2">
                  We will not share this document. We can't capture real-time
                  data.
                </p>
              </div>

              <div className="border border-green-200 rounded-lg p-6">
                <p className="text-sm font-bold text-gray-700 mb-2">
                  Road Transport Permit
                </p>
                <label
                  htmlFor="roadTransportPermit"
                  className="flex items-center justify-center p-4 border border-dashed border-gray-400 rounded-lg cursor-pointer hover:bg-gray-50 transition"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                    className="w-6 h-6 text-gray-600 mr-2"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5"
                    />
                  </svg>
                  <span className="text-gray-600 text-sm">
                    {fileData.roadTransportPermit?.name || "Upload the Document"}
                  </span>
                  <input
                    id="roadTransportPermit"
                    type="file"
                    name="roadTransportPermit"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                </label>
                <p className="text-xs text-gray-500 mt-2">
                  We will not share this document. We can't capture real-time
                  data.
                </p>
              </div>

              <div className="border border-green-200 rounded-lg p-6">
                <p className="text-sm font-bold text-gray-700 mb-2">
                  Optional: Travel Insurance or Fleet Certificate
                </p>
                <label
                  htmlFor="travelInsurance"
                  className="flex items-center justify-center p-4 border border-dashed border-gray-400 rounded-lg cursor-pointer hover:bg-gray-50 transition"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                    className="w-6 h-6 text-gray-600 mr-2"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5"
                    />
                  </svg>
                  <span className="text-gray-600 text-sm">
                    {fileData.travelInsurance?.name || "Upload the Document"}
                  </span>
                  <input
                    id="travelInsurance"
                    type="file"
                    name="travelInsurance"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                </label>
                <p className="text-xs text-gray-500 mt-2">
                  We will not share this document. We can't capture real-time
                  data.
                </p>
              </div>
            </div>
          </>
        );
      default:
        return null;
    }
  };

  const renderStatusScreen = () => {
    if (status === "succeeded") {
      return (
        <div className="w-full max-w-xl bg-white rounded-[40px] shadow-2xl p-10 md:p-14 text-center font-custom">
          <div className="flex justify-center items-center h-full flex-col">
            <Image
              src="/assets/success-illustration.svg"
              alt="Success"
              width={120}
              height={120}
              className="mb-6"
            />
            <h2 className="text-2xl font-bold text-green-600 mb-4">
              Your application has been submitted!
            </h2>
            <p className="text-lg text-gray-700">
              We'll verify your documents and send your login details within 1-2
              working days.
            </p>
          </div>
        </div>
      );
    }

    if (status === "failed") {
      return (
        <div className="w-full max-w-xl bg-white rounded-[40px] shadow-2xl p-10 md:p-14 text-center font-custom">
          <h2 className="text-2xl font-bold text-red-600 mb-4">
            Submission Failed
          </h2>
          <p className="text-lg text-gray-700 mb-6">
            There was an error submitting your application. Please try again
            later.
          </p>
          <button
            onClick={handleBackToForm}
            className="w-full bg-gray-500 hover:bg-gray-600 text-white py-4 rounded-lg text-xl font-bold tracking-wide transition font-custom"
          >
            Go Back
          </button>
        </div>
      );
    }
  };

  return (
    <div className="min-h-screen bg-[#00b262] flex flex-col md:flex-row items-center justify-center p-8 font-custom">
      {/* Left Panel - Logo and text */}
      <div className="flex flex-col items-center justify-center text-center text-white p-8 md:p-12 md:w-2/5 font-custom">
        <div className="relative w-full max-w-[500px] aspect-[5/4] mb-2">
          <Image
            src={goLogo}
            alt="Go Logo"
            fill
            style={{ objectFit: "contain" }}
            priority
          />
        </div>
        <h2 className="text-2xl md:text-3xl font-bold mb-2 font-custom">
          Start Your Journey with Us
        </h2>
        <p className="text-white/90 max-w-xs text-base font-custom">
          Join our travel network and manage drivers, vehicles, and trips — all
          in one place.
        </p>
      </div>

      {/* Right Panel - Form and Status */}
      <div className="flex-1 flex flex-col justify-center items-center w-full md:w-auto p-4">
        {(status === "succeeded" || status === "failed") ? (
          renderStatusScreen()
        ) : (
          <div className="w-full max-w-xl bg-white rounded-[40px] shadow-2xl p-10 md:p-14 relative">
            {currentStep > 1 && (
              <div
                className="absolute top-10 left-10 md:left-14 cursor-pointer"
                onClick={() => setCurrentStep(currentStep - 1)}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={2}
                  stroke="currentColor"
                  className="w-8 h-8 text-gray-500 hover:text-gray-700 transition-colors"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18"
                  />
                </svg>
              </div>
            )}
            <div className="flex justify-center gap-4 mb-9">
              {steps.map((step) => (
                <span
                  key={step.id}
                  className={`w-10 h-10 flex items-center justify-center rounded-full text-lg font-bold transition-all duration-300 ${
                    currentStep >= step.id
                      ? "bg-[#00b262] text-white ring-2 ring-white shadow-md"
                      : "bg-gray-300 text-gray-500"
                  }`}
                >
                  {step.id}
                </span>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.form
                key={currentStep}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.3 }}
                onSubmit={handleNextStep}
                autoComplete="off"
              >
                {renderFormContent()}
                <button
                  type="submit"
                  className={`w-full bg-[#00b262] hover:bg-[#009a52] text-white py-4 rounded-lg text-xl font-bold tracking-wide transition font-custom ${
                    status === "loading" ? "opacity-50 cursor-not-allowed" : ""
                  }`}
                  disabled={status === "loading"}
                >
                  {status === "loading"
                    ? "SUBMITTING..."
                    : currentStep === 3
                    ? "SUBMIT FOR REVIEW"
                    : "REGISTER"}
                </button>
              </motion.form>
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
}