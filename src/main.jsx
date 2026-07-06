import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import { CssBaseline, ThemeProvider } from "@mui/material";

import App from "./App";
import { theme } from "./styles/theme";

import { ProjectsProvider } from "./context/ProjectsContext";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />

      <ProjectsProvider>
        <App />
      </ProjectsProvider>

    </ThemeProvider>
  </StrictMode>
);