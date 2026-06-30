"use client";

import { createContext, ReactNode, useState } from "react";

type ModalStateContextType = {
  isOpen: boolean;
  setIsOpen: (value: boolean) => void;
};

export const ModalStateContext = createContext<ModalStateContextType>({
  isOpen: false,
  setIsOpen: () => {},
});

type Props = {
  children: ReactNode;
};

export function ModalStateProvider({ children }: Props) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <ModalStateContext.Provider
      value={{
        isOpen,
        setIsOpen,
      }}
    >
      {children}
    </ModalStateContext.Provider>
  );
}