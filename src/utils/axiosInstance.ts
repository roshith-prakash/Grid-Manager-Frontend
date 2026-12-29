import axios from "axios";
import { auth } from "@/firebase/firebase";

export const devURL = "http://localhost:4000/api/v1";
export const prodURL = "https://grid-manager-server.vercel.app/api/v1";

const resolvedBaseURL =
  import.meta.env.VITE_API_URL || (import.meta.env.DEV ? devURL : prodURL);

// Creating an instance of axios to make API calls to server
export const axiosInstance = axios.create({
  baseURL: resolvedBaseURL,
});

// Attach verified Firebase ID token to every authenticated API request
axiosInstance.interceptors.request.use(async (config) => {
  const user = auth.currentUser;
  if (user) {
    try {
      const token = await user.getIdToken();
      config.headers.Authorization = `Bearer ${token}`;
    } catch {
      // Proceed without token; server will respond with 401 if auth is required
    }
  }
  return config;
});
