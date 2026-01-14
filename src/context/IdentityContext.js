import { createContext, useState } from "react";

export const IdentityContext = createContext();

export function IdentityProvider({ children }) {
  const [identity, setIdentity] = useState({
    name: "",
    like: "",
    feeling: "",
    strengths: [],
    story: ""
  });

  return (
    <IdentityContext.Provider value={{ identity, setIdentity }}>
      {children}
    </IdentityContext.Provider>
  );
}
