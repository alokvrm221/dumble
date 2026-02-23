import axios from "axios";

const API_BASE_URL = "http://192.168.1.104:5001/api/v1";

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = ""; // Get from auth store
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// API Service
export const apiService = {
  // Configuration
  getConfig: async () => {
    const response = await api.get("/config");
    return response.data;
  },

  getOnboardingConfig: async () => {
    const response = await api.get("/config/onboarding");
    return response.data;
  },

  getProfileConfig: async () => {
    const response = await api.get("/config/profile");
    return response.data;
  },

  getHobbiesByCategory: async () => {
    const response = await api.get("/config/hobbies/categories");
    return response.data;
  },

  // Authentication (Mock for now with static OTP)
  sendOTP: async (phoneNumber: string) => {
    // Mock implementation - in real app this would call backend
    return {
      success: true,
      message: "OTP sent successfully",
      data: { phoneNumber },
    };
  },

  verifyOTP: async (phoneNumber: string, otp: string) => {
    // Mock implementation - static OTP is 1234
    if (otp === "1234") {
      return {
        success: true,
        message: "OTP verified successfully",
        data: {
          user: {
            _id: "mock-user-id",
            phoneNumber,
            isNew: true, // Indicates user needs onboarding
          },
          tokens: {
            accessToken: "mock-access-token",
            refreshToken: "mock-refresh-token",
          },
        },
      };
    } else {
      throw new Error("Invalid OTP");
    }
  },

  // User Registration
  register: async (userData: any) => {
    const response = await api.post("/auth/register", userData);
    return response.data;
  },

  // Profile Update
  updateProfile: async (profileData: any) => {
    const response = await api.put("/users/profile", profileData);
    return response.data;
  },

  // Upload Photos
  uploadPhotos: async (photos: any[]) => {
    const formData = new FormData();
    photos.forEach((photo) => {
      formData.append("photos", photo);
    });
    const response = await api.post("/users/photos", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  },

  // Update Location
  updateLocation: async (locationData: any) => {
    const response = await api.put("/users/location", locationData);
    return response.data;
  },

  // Update Preferences
  updatePreferences: async (preferences: any) => {
    const response = await api.put("/users/preferences", preferences);
    return response.data;
  },
};
