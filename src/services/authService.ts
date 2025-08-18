// src/services/authService.ts
import apiClient from "./apiClient";

export const registerUser = async (data: any) => {
  return apiClient.post("/register", data);
};

export const loginUser = async (data: any) => {
  return apiClient.post("/login", data);
};

export const forgotPassword = async (data: { email: string }) => {
  // Mock API call for sending a reset link
  return apiClient.post("/forgot-password", data);
};

export const resetPassword = async (data: { newPassword: string; confirmNewPassword: string }) => {
  // Mock API call for resetting the password
  return apiClient.post("/reset-password", data);
};
