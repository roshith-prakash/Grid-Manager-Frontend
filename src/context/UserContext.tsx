import {
  useContext,
  useState,
  useEffect,
  createContext,
  ReactNode,
} from "react";
import { useAuth } from "./AuthContext";
import { axiosInstance } from "../utils/axiosInstance";
import { useQuery } from "@tanstack/react-query";
import { DbUser } from "../types/models";

type DbUserContextType = {
  dbUser: DbUser | null;
  setDbUser: React.Dispatch<React.SetStateAction<DbUser | null>>;
  fetchUser: () => void;
  isLoading: boolean;
};

const UserContext = createContext<DbUserContextType | null>(null);

// eslint-disable-next-line react-refresh/only-export-components
export function useDBUser() {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error("useDBUser must be used within a UserProvider");
  }
  return context;
}

export function UserProvider({ children }: { children: ReactNode }) {
  const [dbUser, setDbUser] = useState<DbUser | null>(null);
  const { currentUser } = useAuth();

  const {
    data,
    isLoading,
    refetch: fetchUser,
  } = useQuery({
    queryKey: ["dbUser", currentUser?.uid],
    queryFn: async () => {
      return axiosInstance.post("/user/get-current-user");
    },
    refetchInterval: 300 * 1000,
    enabled: !!currentUser,
    retry: false,
  });

  useEffect(() => {
    if (!currentUser) {
      setDbUser(null);
      return;
    }
    if (data?.data?.user) {
      setDbUser(data.data.user as DbUser);
    } else if (!isLoading) {
      setDbUser(null);
    }
  }, [currentUser, data, isLoading]);

  const value: DbUserContextType = {
    dbUser,
    setDbUser,
    fetchUser,
    isLoading: Boolean(currentUser) && isLoading,
  };

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
}
