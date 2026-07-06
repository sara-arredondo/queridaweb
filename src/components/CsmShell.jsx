import { Box } from "@mui/material";
import { Outlet } from "react-router-dom";

export default function CmsShell() {
  return (
    <Box
      sx={{
        flex: 1,
        minHeight: 0,
        width: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-start", // ⬅️ rompe el centrado
        alignItems: "stretch",
      }}
    >
      <Outlet />
    </Box>
  );
}