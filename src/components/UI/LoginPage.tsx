"use client";

import React, { useState } from "react";
import Image from "next/image";
import goLogo from "../../assets/Black Icon.png";
import { motion, AnimatePresence } from "framer-motion";
import { loginUser, forgotPassword, resetPassword } from "../../services/authService"; // Assuming new services
import { useRouter } from "next/navigation";
import { useSelector, useDispatch } from "react-redux";
import { RootState, AppDispatch } from "../../store";
import { loginStart, loginSuccess, loginFailure } from "../../store/slices/authSlice";

interface LoginForm {
  contactEmail: string;
  password?: string;
  rememberMe: boolean;
}

interface ForgotForm {
  email: string;
  newPassword?: string;
  confirmNewPassword?: string;
}

interface Alert {
  message: string;
  type: 'info' | 'error' | 'success';
}

export default function LoginPage() {
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
  const { status } = useSelector((state: RootState) => state.auth);

  const [loginFormData, setLoginFormData] = useState<LoginForm>({
    contactEmail: "",
    password: "",
    rememberMe: false,
  });

  const [forgotFormData, setForgotFormData] = useState<ForgotForm>({
    email: "",
    newPassword: "",
    confirmNewPassword: "",
  });

  const [isForgotPassword, setIsForgotPassword] = useState(false);
  const [forgotPasswordStep, setForgotPasswordStep] = useState(1);
  const [alert, setAlert] = useState<Alert | null>(null);
  const [passwordUpdateSuccess, setPasswordUpdateSuccess] = useState(false);

  const handleLoginChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setLoginFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleForgotChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForgotFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleLoginSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    dispatch(loginStart());

    try {
      const response = await loginUser(loginFormData);
      dispatch(loginSuccess(response.data));
      // Save session based on 'rememberMe'
      if (loginFormData.rememberMe) {
        localStorage.setItem("userSession", JSON.stringify({
          isAuthenticated: true,
          user: response.data,
          sessionExpiry: Date.now() + 24 * 60 * 60 * 1000,
        }));
      }
      router.push("/");
    } catch (error: any) {
      dispatch(loginFailure(error.message));
      setAlert({
        message: "Login failed. Please check your credentials.",
        type: "error",
      });
    }
  };

  const handleForgotPasswordSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();
  try {
    if (forgotPasswordStep === 1) {
      console.log(`Sending reset link to ${forgotFormData.email}`);
      // await forgotPassword(forgotFormData); // This part is fine
      setAlert({
        message: "Verification link sent.",
        type: "success",
      });
      setForgotPasswordStep(2);
    } else if (forgotPasswordStep === 2) {
      if (forgotFormData.newPassword !== forgotFormData.confirmNewPassword) {
        setAlert({
          message: "Passwords do not match.",
          type: "error",
        });
        return;
      }
      if (!forgotFormData.newPassword || !forgotFormData.confirmNewPassword) {
        setAlert({
          message: "Please enter and confirm your new password.",
          type: "error",
        });
        return;
      }

      // Now that the passwords have been validated, use a non-null assertion
      // to tell TypeScript that they are definitely strings.
      console.log(`Saving new password for ${forgotFormData.email}`);
      await resetPassword({
        newPassword: forgotFormData.newPassword!,
        confirmNewPassword: forgotFormData.confirmNewPassword!,
      });

      setPasswordUpdateSuccess(true);
      setAlert(null);
    }
  } catch (error: any) {
    setAlert({
      message: "Email not registered. Please check and enter the email used during agency registration.",
      type: "error",
    });
  }
};

  const renderAlert = () => {
    if (!alert) return null;
    return (
      <motion.div
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: -50, opacity: 0 }}
        className={`w-full max-w-xl mx-auto p-4 rounded-lg shadow-md mb-6 flex items-center gap-2 ${
          alert.type === 'error' ? 'bg-red-100 border border-red-400 text-red-700' : 'bg-green-100 border border-green-400 text-green-700'
        }`}
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.195 3.376 1.96 3.376h14.766c1.765 0 2.821-1.876 1.959-3.376L12.972 3.864a1.8 1.8 0 00-1.944 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
        </svg>
        <p className="text-sm font-custom">{alert.message}</p>
      </motion.div>
    );
  };

  const renderSuccessScreen = () => (
    <div className="text-center font-custom">
      <Image
        src="/path/to/success-icon.png" // Replace with your image
        alt="Success Icon"
        width={80}
        height={80}
        className="mx-auto mb-4"
      />
      <h2 className="text-xl font-bold mb-2">Password Updated Successfully</h2>
      <p className="text-sm text-gray-600 mb-6">
        Your password has been changed.
      </p>
      <button
        onClick={() => {
          setIsForgotPassword(false);
          setForgotPasswordStep(1);
          setPasswordUpdateSuccess(false);
        }}
        className="w-full bg-[#00b262] hover:bg-[#009a52] text-white py-4 rounded-lg text-xl font-bold tracking-wide transition font-custom"
      >
        Go to Login Page
      </button>
    </div>
  );

  const renderForm = () => {
    if (isForgotPassword) {
      if (passwordUpdateSuccess) {
        return renderSuccessScreen();
      }
      if (forgotPasswordStep === 1) {
        return (
          <form onSubmit={handleForgotPasswordSubmit} className="w-full">
            <h2 className="text-2xl font-custom mb-4">Forgot Password?</h2>
            <p className="text-gray-600 font-custom mb-6">Enter your registered email and we'll send you a link to reset your password.</p>
            <label className="block mb-6">
              <span className="block text-sm font-medium text-gray-700 mb-1 font-custom">Email Address</span>
              <input
                type="email"
                name="email"
                value={forgotFormData.email}
                onChange={handleForgotChange}
                required
                className="mt-1 block w-full border-b border-gray-300 rounded-none p-3 focus:border-[#00b262] transition font-custom"
              />
            </label>
            <button
              type="submit"
              className="w-full bg-[#00b262] hover:bg-[#009a52] text-white py-4 rounded-lg text-xl font-bold tracking-wide transition font-custom"
            >
              Send Reset Link
            </button>
          </form>
        );
      }
      if (forgotPasswordStep === 2) {
        return (
            <form onSubmit={handleForgotPasswordSubmit} className="w-full">
                <h2 className="text-2xl font-bold font-custom mb-4">Set New Password</h2>
                <div className="flex items-center gap-2 mb-6">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-green-500">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="text-sm text-green-700 font-custom">Verification link sent</span>
                </div>
                <label className="block mb-6">
                    <span className="block text-sm font-medium text-gray-700 mb-1 font-custom">New Password</span>
                    <input
                        type="password"
                        name="newPassword"
                        value={forgotFormData.newPassword}
                        onChange={handleForgotChange}
                        required
                        className="mt-1 block w-full border-b border-gray-300 rounded-none p-3 focus:border-[#00b262] transition font-custom"
                        placeholder="Minimum 8 characters with a number or symbol"
                    />
                </label>
                <label className="block mb-6">
                    <span className="block text-sm font-medium text-gray-700 mb-1 font-custom">Confirm New Password</span>
                    <input
                        type="password"
                        name="confirmNewPassword"
                        value={forgotFormData.confirmNewPassword}
                        onChange={handleForgotChange}
                        required
                        className="mt-1 block w-full border-b border-gray-300 rounded-none p-3 focus:border-[#00b262] transition font-custom"
                        placeholder="Rewrite the Password"
                    />
                </label>
                <button
                    type="submit"
                    className="w-full bg-[#00b262] hover:bg-[#009a52] text-white py-4 rounded-lg text-xl font-bold tracking-wide transition font-custom"
                >
                    Save Password
                </button>
            </form>
        );
      }
    }

    return (
      <form onSubmit={handleLoginSubmit} className="w-full">
        <h2 className="text-2xl font-custom mb-4">Login with your Register Mail ID</h2>
        <label className="block mb-6">
          <span className="block text-sm font-medium text-gray-700 mb-1 font-custom">Email Address</span>
          <input
            type="email"
            name="contactEmail"
            value={loginFormData.contactEmail}
            onChange={handleLoginChange}
            required
            className="mt-1 block w-full border-b border-gray-300 rounded-none p-3 focus:border-[#00b262] transition font-custom"
          />
        </label>
        <label className="block mb-4">
          <span className="block text-sm font-medium text-gray-700 mb-1 font-custom">Password</span>
          <input
            type="password"
            name="password"
            value={loginFormData.password}
            onChange={handleLoginChange}
            required
            className="mt-1 block w-full border-b border-gray-300 rounded-none p-3 focus:border-[#00b262] transition font-custom"
          />
        </label>
        
        <div className="flex justify-between items-center mb-6 text-sm font-custom">
            <label className="flex items-center gap-2 text-gray-600">
                <input
                    type="checkbox"
                    name="rememberMe"
                    checked={loginFormData.rememberMe}
                    onChange={handleLoginChange}
                    className="form-checkbox h-4 w-4 text-[#00b262] rounded border-gray-300"
                />
                Remember me
            </label>
            <a
                onClick={() => { setIsForgotPassword(true); setForgotPasswordStep(1); }}
                className="text-sm text-[#00b262] hover:underline cursor-pointer font-custom"
            >
                Forgot Password?
            </a>
        </div>
        
        <button
          type="submit"
          className="w-full bg-[#00b262] hover:bg-[#009a52] text-white py-4 rounded-lg text-xl font-bold tracking-wide transition font-custom"
        >
          LOGIN
        </button>
      </form>
    );
  };

  return (
    <div className="min-h-screen bg-[#00b262] flex items-center justify-center p-8">
      <div className="w-full max-w-5xl bg-white rounded-[40px] shadow-2xl flex overflow-hidden">
        {/* Left Side: Image and Content */}
        <div className="hidden md:flex flex-col justify-center items-center p-16 bg-[#00b262] w-2/5">
          <div className="relative w-48 h-48 mb-8">
            <Image src={goLogo} alt="Go Wheels Logo" fill style={{ objectFit: 'contain' }} />
          </div>
          <h2 className="text-2xl font-bold text-white mb-4 text-center font-custom">
            {isForgotPassword ? "Forgot Your Password?" : "Welcome Back!"}
          </h2>
          <p className="text-gray-200 text-center font-custom">
            {isForgotPassword ? "No worries - we’ll send you instructions to reset it in just a minute." : "Log in to manage your agency and connect with the Go Wheels network."}
          </p>
        </div>

        {/* Right Side: Login Form */}
        <div className="p-10 md:p-14 w-full md:w-3/5 flex flex-col justify-center">
          <div className="flex justify-between items-center mb-6">
            <a onClick={() => { setIsForgotPassword(false); setForgotPasswordStep(1); }} className="cursor-pointer">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                className={`w-8 h-8 text-gray-500 hover:text-gray-700 transition-colors ${!isForgotPassword || passwordUpdateSuccess ? 'invisible' : ''}`}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
              </svg>
            </a>
            <h1 className="text-xl font-bold font-custom">
              {isForgotPassword && forgotPasswordStep === 1 && "Forgot Password"}
              {isForgotPassword && forgotPasswordStep === 2 && "Set New Password"}
              {isForgotPassword && passwordUpdateSuccess && "Password Changed"}
            </h1>
          </div>

          <AnimatePresence mode="wait">
            {renderAlert()}
            <motion.div
              key={isForgotPassword ? `forgot-${forgotPasswordStep}` : "login"}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.3 }}
              className="w-full max-w-md mx-auto"
            >
              {renderForm()}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}