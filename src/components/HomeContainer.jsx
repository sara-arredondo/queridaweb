import { Box, useMediaQuery, useTheme } from "@mui/material";
import HeroTypewriterController from "./HeroTypewriterController";
import HeroTypewriterControllerMobile from "./HeroTypewriterControllerMobile";
import Hero from "./Hero";


export default function HomeContainer() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  return (
    <Box
      component="main"
      sx={{
        flex: 1,
        minWidth: 0,
        height: "100vh",
        overflow: "clip",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        bgcolor: "#F7F3E8",
        color: "#1c1b1b",
        fontFamily: `"Courier Prime", ui-monospace, Menlo, Consolas, monospace`,
        margin: { xs: "15px", md: 0 },
      }}
    >
      {isMobile ? (
        <HeroTypewriterControllerMobile />
      ) : (
        <HeroTypewriterController />
      )}
    </Box>
  );
}