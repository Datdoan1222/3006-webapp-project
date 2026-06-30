"use client";

import { createContext, ReactNode } from "react";

export const DomElementContext = createContext({});

type Props = {
  children: ReactNode;
};

export function DomElementProvider({ children }: Props) {
  return (
    <DomElementContext.Provider value={{}}>
      {children}
    </DomElementContext.Provider>
  );
}