import Box from "@mui/material/Box";
import type { ReactNode } from "react";
import { Footer } from "./Footer";
import { Nav } from "./Nav";
import { NavigationProgress } from "./NavigationProgress";

type AppShellProps = {
  children: ReactNode;
};

export function AppShell({ children }: AppShellProps) {
  return (
    <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      <NavigationProgress />
      <Nav />
      <Box
        component="main"
        sx={{
          flex: 1,
          width: "100%",
          maxWidth: 1100,
          mx: "auto",
          px: { xs: 2, sm: 3 },
          py: { xs: 3, sm: 4 },
        }}
      >
        {children}
      </Box>
      <Footer />
    </Box>
  );
}
