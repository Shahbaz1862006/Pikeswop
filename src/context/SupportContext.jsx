import { createContext, useContext, useState } from 'react';

const SupportContext = createContext(null);

export function SupportProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <SupportContext.Provider value={{ isOpen, openSupport: () => setIsOpen(true), closeSupport: () => setIsOpen(false) }}>
      {children}
    </SupportContext.Provider>
  );
}

export function useSupport() {
  const ctx = useContext(SupportContext);
  return ctx || { isOpen: false, openSupport: () => {}, closeSupport: () => {} };
}
