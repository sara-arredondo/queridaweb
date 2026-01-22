import { Box } from "@mui/material";
import DashboardHeader from "./DashboardHeader";
import AddEntryGrid from "./AddEntryGrid";
import LatestEntries from "./LatestEntries";
import { Divider } from "@mui/material";


export default function Dashboard() {
  return (
    <Box
      sx={{
        flex: 1,              // ocupa el espacio que le da el CmsShell
        minHeight: 0,         // evita desbordes en flex
        display: "flex",
        flexDirection: "column",
        mt: 5,
        ml: 20,
        mr: 20,
        mb: 20,
      }}
    >
      <DashboardHeader />

      <Box
        sx={{
          flex: 1,            // solo esta parte puede crecer
          minHeight: 0,       // CLAVE para que no empuje
          display: "flex",
          flexDirection: "column",
          gap: 4,
        }}
      >
        <Divider sx={{ borderColor: "#1c1b1b", opacity: 1, my: 0, }} />
        <AddEntryGrid />
        <LatestEntries />
      </Box>
    </Box>
  );
}