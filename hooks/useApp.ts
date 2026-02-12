import { AppContext } from "@/app/providers/AppProviders";
import { useContext } from "react";

// custom hook
export function useApp() {
  const context = useContext(AppContext);

  if (!context) {
    throw new Error("useAppContext must be used inside AppProviders");
  }

  return context;
}
