import React, { createContext, useContext, useState, ReactNode } from "react";

interface ConnectionContextType {
  user: any;
  setUser: (value: any) => void;
  referralCode: any;
  setReferralCode: (value: string) => void;
}

const ConnectionContext = createContext<ConnectionContextType | undefined>(
  undefined
);

export const ConnectionProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<any>(null);
  const [referralCode, setReferralCode] = useState<string>("");

  return (
    <ConnectionContext.Provider
      value={{
        user,
        setUser,
        referralCode,
        setReferralCode,
      }}
    >
      {children}
    </ConnectionContext.Provider>
  );
};

export const useConnection = () => {
  const context = useContext(ConnectionContext);
  if (!context) {
    throw new Error("useConnection must be used within a ConnectionProvider");
  }
  return context;
};
