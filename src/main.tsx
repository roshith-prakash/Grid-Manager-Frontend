import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { DarkModeProvider } from "./context/DarkModeContext.tsx";
import { Toaster } from "react-hot-toast";
import App from "./App.tsx";
import "./index.css";
import { AuthProvider } from "./context/AuthContext.tsx";
import { UserProvider } from "./context/UserContext.tsx";
import { NextRaceProvider } from "./context/NextRaceContext.tsx";
import { ErrorBoundary } from "./components";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5,
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <DarkModeProvider>
      <QueryClientProvider client={queryClient}>
        <AuthProvider>
          <UserProvider>
            <NextRaceProvider>
              <ErrorBoundary>
                <Toaster />
                <App />
              </ErrorBoundary>
            </NextRaceProvider>
          </UserProvider>
        </AuthProvider>
      </QueryClientProvider>
    </DarkModeProvider>
  </StrictMode>
);
