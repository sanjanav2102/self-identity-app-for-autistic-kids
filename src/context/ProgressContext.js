import { createContext, useState } from "react";

export const ProgressContext = createContext();

export function ProgressProvider({ children }) {
  const [step, setStep] = useState(1);
  return (
    <ProgressContext.Provider value={{ step, setStep }}>
      {children}
    </ProgressContext.Provider>
  );
}
