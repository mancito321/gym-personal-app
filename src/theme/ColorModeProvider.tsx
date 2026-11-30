"use client";

import type { ReactNode } from "react";
import { ThemeProvider, CssBaseline } from "@mui/material";
import { createAppTheme } from "./createAppTheme";

const theme = createAppTheme();

export function ColorModeProvider({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider
      theme={theme}
      defaultMode="system"
      modeStorageKey="masters-color-mode"
    >
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
}
