import { createContext, useContext, useMemo, useState } from 'react';

const UiContext = createContext(null);

/** Ephemeral interface state (drawers, panels) kept out of persisted data. */
export function UiProvider({ children }) {
  const [cartOpen, setCartOpen] = useState(false);
  const [assistantOpen, setAssistantOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const value = useMemo(
    () => ({
      cartOpen,
      setCartOpen,
      assistantOpen,
      setAssistantOpen,
      notificationsOpen,
      setNotificationsOpen,
      mobileMenuOpen,
      setMobileMenuOpen,
    }),
    [cartOpen, assistantOpen, notificationsOpen, mobileMenuOpen],
  );

  return <UiContext.Provider value={value}>{children}</UiContext.Provider>;
}

export function useUi() {
  const context = useContext(UiContext);
  if (!context) throw new Error('useUi must be used inside UiProvider');
  return context;
}
