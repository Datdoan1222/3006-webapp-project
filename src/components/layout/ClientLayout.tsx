"use client";

import { ReactNode, useState } from "react";
import { QueryClientProvider } from "@tanstack/react-query";
import { DomElementProvider } from "./DomElementProvider";
import { ModalStateProvider } from "./ModalStateProvider";
import { queryClient } from "@/lib/store";

type ClientLayoutProps = {
  children: ReactNode;
};

export default function ClientLayout({ children }: ClientLayoutProps) {
  return (
    <QueryClientProvider client={queryClient}>
      <DomElementProvider>
        <ModalStateProvider>{children}</ModalStateProvider>
      </DomElementProvider>
    </QueryClientProvider>
  );
}
