"use client";

import { createContext, useState } from "react";

type AppContextType = {
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  accountMenuOpen: boolean;
  setAccountMenuOpen: (open: boolean) => void;
};

// create context
export const AppContext = createContext<AppContextType | undefined>(undefined);

// provider
export default function AppProviders({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);

  return (
    <AppContext.Provider
      value={{
        sidebarOpen,
        setSidebarOpen,
        accountMenuOpen,
        setAccountMenuOpen,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}
