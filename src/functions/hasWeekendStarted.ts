import { useGetNextRace } from "@/context/NextRaceContext";

export const useHasWeekendStarted = (): boolean => {
  const { nextRace } = useGetNextRace();

  if (
    !nextRace?.date ||
    !nextRace?.time ||
    !nextRace?.FirstPractice?.date ||
    !nextRace?.FirstPractice?.time
  ) {
    return false;
  }

  const raceDate = new Date(`${nextRace.date}T${nextRace.time}`);
  const freePractice = new Date(
    `${nextRace.FirstPractice.date}T${nextRace.FirstPractice.time}`
  );

  if (
    Number.isNaN(raceDate.getTime()) ||
    Number.isNaN(freePractice.getTime())
  ) {
    return false;
  }

  raceDate.setDate(raceDate.getDate() + 1);
  const now = new Date();

  return now > freePractice && now < raceDate;
};
