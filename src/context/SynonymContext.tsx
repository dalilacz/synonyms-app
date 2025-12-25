import React, { createContext, useContext, useState } from 'react';
import { SynonymService } from '../services/SynonymService';

type SynonymsContextType = {
  service: SynonymService;
  refresh: () => void;
};

const SynonymsContext = createContext<SynonymsContextType | undefined>(
  undefined
);

const service = new SynonymService();

export const SynonymsProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [, setVersion] = useState(0);

  const refresh = () => {
    setVersion(v => v + 1);
  };

  return (
    <SynonymsContext value={{ service, refresh }}>
      {children}
    </SynonymsContext>
  );
};

export const useSynonyms = () => {
  const context = useContext(SynonymsContext);
  if (!context) {
    throw new Error('useSynonyms must be used within SynonymsProvider');
  }
  return context;
};
