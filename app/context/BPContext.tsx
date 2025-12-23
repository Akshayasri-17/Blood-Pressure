import React, { createContext, useContext, useState } from "react";

type Reading = {
  systolic: number;
  diastolic: number;
  pulse: number;
  date: string;
};

type BPContextType = {
  readings: Reading[];
  addReading: (r: Omit<Reading, "date">) => void;
};

const BPContext = createContext<BPContextType | null>(null);

export function BPProvider({ children }: { children: React.ReactNode }) {
  const [readings, setReadings] = useState<Reading[]>([]);

  const addReading = (r: Omit<Reading, "date">) => {
    const newReading: Reading = {
      ...r,
      date: new Date().toLocaleString(),
    };
    setReadings((prev) => [newReading, ...prev]);
  };

  return (
    <BPContext.Provider value={{ readings, addReading }}>
      {children}
    </BPContext.Provider>
  );
}

export function useBP() {
  const ctx = useContext(BPContext);
  if (!ctx) throw new Error("useBP must be inside BPProvider");
  return ctx;
}
