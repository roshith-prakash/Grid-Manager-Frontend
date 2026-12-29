import {
  useContext,
  useState,
  useEffect,
  createContext,
  ReactNode,
} from "react";
import { axiosInstance } from "../utils/axiosInstance";
import { useQuery } from "@tanstack/react-query";
import { NextRace } from "../types/models";

type NextRaceContextType = {
  nextRace: NextRace | null;
  setNextRace: React.Dispatch<React.SetStateAction<NextRace | null>>;
};

const NextRaceContext = createContext<NextRaceContextType | null>(null);

// eslint-disable-next-line react-refresh/only-export-components
export function useGetNextRace() {
  const context = useContext(NextRaceContext);
  if (!context) {
    throw new Error("useGetNextRace must be used within a NextRaceProvider");
  }
  return context;
}

export function NextRaceProvider({ children }: { children: ReactNode }) {
  const [nextRace, setNextRace] = useState<NextRace | null>(null);

  const { data } = useQuery({
    queryKey: ["nextRace"],
    queryFn: async () => {
      return axiosInstance.get("/next-race");
    },
    staleTime: 60 * 1000 * 60 * 12,
  });

  useEffect(() => {
    setNextRace((data?.data?.nextRace as NextRace) ?? null);
  }, [data]);

  const value: NextRaceContextType = {
    nextRace,
    setNextRace,
  };

  return (
    <NextRaceContext.Provider value={value}>
      {children}
    </NextRaceContext.Provider>
  );
}
