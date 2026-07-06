import { Box, Typography } from "@mui/material";
import { useAuth } from "../hooks/useAuth";


const mono = `"Courier Prime", ui-monospace, Menlo, Consolas, monospace`;

export default function DashboardHeader() {
  const { user } = useAuth();

  const lastLogin = user?.metadata?.lastSignInTime
    ? new Date(user.metadata.lastSignInTime).toLocaleString("es-CO", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      })
    : "—";

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "baseline",
        mb: 10,
      }}
    >
      {/* Saludo */}
      <Typography
        sx={{
          fontFamily: mono,
          fontSize: 60,
          fontWeight: 700,
          lineHeight: 1.1,
        }}
      >
        ¡Hola!
      </Typography>

      {/* Última sesión */}
      <Box sx={{ textAlign: "right" }}>
        <Typography
          sx={{
            fontFamily: mono,
            fontSize: 12,
            opacity: 0.6,
            lineHeight: 1.4,
          }}
        >
          Última sesión
        </Typography>

        <Typography
          sx={{
            fontFamily: mono,
            fontSize: 12,
          }}
        >
          {lastLogin}
        </Typography>

        
      </Box>
      
    </Box>

    
  );
}