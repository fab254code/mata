import React, { createContext, useCallback, useContext, useState } from 'react';

type MenuContextShape = {
  open: boolean;
  setOpen: (v: boolean) => void;
  toggle: () => void;
};

const MenuContext = createContext<MenuContextShape | undefined>(undefined);

export function MenuProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const toggle = useCallback(() => setOpen((s) => !s), []);
  return <MenuContext.Provider value={{ open, setOpen, toggle }}>{children}</MenuContext.Provider>;
}

export function useMenu() {
  const ctx = useContext(MenuContext);
  if (!ctx) throw new Error('useMenu must be used within MenuProvider');
  return ctx;
}

export function useMenuSafe() {
  const ctx = useContext(MenuContext);
  return ctx as MenuContextShape | undefined;
}
