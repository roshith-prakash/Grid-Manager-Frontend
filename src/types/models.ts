export interface PointsHistoryEntry {
  round: string;
  raceName: string;
  session: "Race" | "Qualifying" | "Sprint" | string;
  points: number;
}

export interface DbUser {
  id: string;
  firebaseUID: string;
  username: string | null;
  name: string | null;
  email: string;
  photoURL?: string | null;
  createdAt?: string;
  updatedAt?: string;
  // Allow extra properties returned dynamically
  [key: string]: unknown;
}

export interface RaceSession {
  date?: string;
  time?: string;
}

export interface NextRace {
  season?: string;
  round?: string;
  raceName?: string;
  date?: string;
  time?: string;
  Circuit?: {
    circuitId?: string;
    circuitName?: string;
    Location?: {
      locality?: string;
      country?: string;
    };
  };
  FirstPractice?: RaceSession;
  SecondPractice?: RaceSession;
  ThirdPractice?: RaceSession;
  Qualifying?: RaceSession;
  Sprint?: RaceSession;
  SprintQualifying?: RaceSession;
  [key: string]: unknown;
}

export interface Driver {
  id: string;
  driverId: string;
  code: string;
  price: number;
  currentPrice?: number;
  points: number;
  pointsHistory?: PointsHistoryEntry[];
  teamPointsHistory?: PointsHistoryEntry[];
  pointsForTeam?: number;
  givenName: string;
  familyName: string;
  image: string;
  countryCode?: string | null;
  permanentNumber: number;
  constructor_name: string;
  constructor_color: string;
  chosenPercentage?: number;
  isDriverDisabled?: boolean;
}

export interface Constructor {
  id: string;
  constructorId: string;
  constructorNumber: number;
  name: string;
  price: number;
  currentPrice?: number;
  points: number;
  pointsHistory?: PointsHistoryEntry[];
  teamPointsHistory?: PointsHistoryEntry[];
  pointsForTeam?: number;
  logo?: string | null;
  carImage?: string | null;
  chosenPercentage?: number;
  isConstructorDisabled?: boolean;
}

export interface LeagueSummary {
  id: string;
  leagueId: string;
  name: string | null;
  private: boolean;
  numberOfTeams: number;
  User?: {
    id?: string;
    name?: string | null;
    username?: string | null;
    photoURL?: string | null;
  };
}

export interface TeamSummary {
  id: string;
  name: string | null;
  score: number;
  price?: number;
  freeChangeLimit?: number;
  driverIds?: string[];
  constructorIds?: string[];
  position?: number;
  League?: {
    name?: string | null;
    leagueId?: string;
    private?: boolean;
  } | null;
  User?: {
    id?: string;
    name?: string | null;
    username?: string | null;
    photoURL?: string | null;
  } | null;
}
