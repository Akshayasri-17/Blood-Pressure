import React, { createContext, useContext, useState } from "react";

type Reading = {
  systolic: number;
  diastolic: number;
  pulse: number;
  date: string;
};

type BPContextType = {
  readings: Reading[];
  addReading: (r: Reading) => void;
};

const BPContext = createContext<BPContextType | null>(null);

export function BPProvider({ children }: { children: React.ReactNode }) {
  const [readings, setReadings] = useState<Reading[]>([]);

  const addReading = (reading: Reading) => {
    setReadings((prev) => [reading, ...prev]);
  };

  return (
    <BPContext.Provider value={{ readings, addReading }}>
      {children}
    </BPContext.Provider>
  );
}

export function useBP() {
  const ctx = useContext(BPContext);
  if (!ctx) throw new Error("useBP must be used inside BPProvider");
  return ctx;
}
