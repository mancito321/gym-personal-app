import { createTheme } from "@mui/material/styles";

export function createAppTheme() {
  return createTheme({
    cssVariables: {
      colorSchemeSelector: "data-color-scheme",
    },
    colorSchemes: {
      light: {
        palette: {
          primary: { main: "#1b4d3e" },
          background: {
            default: "#f7f5f2",
            paper: "#ffffff",
          },
        },
      },
      dark: {
        palette: {
          primary: { main: "#6fbfa3" },
          background: {
            default: "#121212",
            paper: "#1e1e1e",
          },
        },
      },
    },
    typography: {
      fontFamily: "var(--font-geist-sans), Arial, Helvetica, sans-serif",
      h1: { fontWeight: 600, fontSize: "2rem", lineHeight: 1.2 },
      h2: { fontWeight: 600, fontSize: "1.5rem", lineHeight: 1.25 },
      h3: { fontWeight: 600, fontSize: "1.35rem", lineHeight: 1.3 },
      h4: { fontWeight: 600, fontSize: "1.25rem", lineHeight: 1.3 },
      h5: { fontWeight: 600, fontSize: "1.1rem", lineHeight: 1.35 },
      h6: { fontWeight: 600, fontSize: "1rem", lineHeight: 1.4 },
    },
    shape: {
      borderRadius: 8,
    },
    components: {
      MuiButton: {
        defaultProps: {
          disableElevation: true,
        },
        styleOverrides: {
          root: {
            textTransform: "none",
          },
        },
      },
      MuiCard: {
        defaultProps: {
          variant: "outlined",
        },
        styleOverrides: {
          root: {
            transition: "border-color 120ms ease, box-shadow 120ms ease",
            "&:hover": {
              borderColor: "var(--mui-palette-primary-main)",
            },
          },
        },
      },
      MuiAppBar: {
        defaultProps: {
          elevation: 0,
          color: "default",
        },
      },
    },
  });
}
