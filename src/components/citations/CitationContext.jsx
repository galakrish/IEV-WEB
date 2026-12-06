import React, { createContext, useContext, useState, useCallback } from 'react';
import SourceDrawer from './SourceDrawer';

const CitationContext = createContext(null);

/**
 * Global provider managing a single shared SourceDrawer across the application.
 * Citation components automatically integrate with this provider when present,
 * and gracefully fall back to local drawer state if rendered standalone.
 */
export function CitationProvider({ children }) {
  const [activeRefId, setActiveRefId] = useState(null);
  const [isOpen, setIsOpen] = useState(false);

  const openCitation = useCallback((id) => {
    setActiveRefId(Number(id));
    setIsOpen(true);
  }, []);

  const closeCitation = useCallback(() => {
    setIsOpen(false);
  }, []);

  return (
    <CitationContext.Provider value={{ activeRefId, isOpen, openCitation, closeCitation }}>
      {children}
      <SourceDrawer
        isOpen={isOpen}
        referenceId={activeRefId}
        onClose={closeCitation}
        onSelectReference={setActiveRefId}
      />
    </CitationContext.Provider>
  );
}

/**
 * Hook to access global citation drawer controls if inside CitationProvider.
 * Returns null if no provider is mounted.
 */
export function useCitation() {
  return useContext(CitationContext);
}
