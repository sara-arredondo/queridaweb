import { Box, CircularProgress } from "@mui/material";

export default function Loader() {
  return (
    <Box
      sx={{
        width: "100%",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        bgcolor: "#F7F3E8",
      }}
    >
      <CircularProgress
        size={32}
        thickness={4}
        sx={{
          color: "#1C1B1B",
        }}
      />
    </Box>
  );
}