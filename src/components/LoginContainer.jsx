import { Box, Typography, Button, TextField } from "@mui/material";
import LogoIcon from "../assets/logo_icon.svg";

export default function LoginContainer({
  onGoogleLogin,
  onEmailLogin,
  loading = false,
  error = "",
}) {

  return (
    <Box
        sx={{
            minHeight: "100vh",
            bgcolor: "#fffef3",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            px: 2,
            fontFamily: `"Courier Prime", monospace`,
        }}
    >
        <Box 
            sx={{
                width: "100%",
                maxWidth: 360,
                textAlign: "center",
            }}>
            <Box
                sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 1.5,
                    mb: 4,
                }}
                >
            <Box
                component="img"
                src={LogoIcon}
                alt="Q Central"
                sx={{
                    width: 60,
                    height: 60,
                    display: "block",
                    
                }}
            />

            <Typography
                sx={{
                fontSize: 40,
                fontWeight: 700,
                lineHeight: 1,
                textAlign: "left",
                }}
            >
                Central
            </Typography>
            </Box>

        {/* LOGIN CORREO */}

        <Box sx={{ textAlign: "left" }}>
            <Typography sx={{ mb: 1, fontSize: 14 }}>
                Login con correo
            </Typography>

            <TextField
                placeholder="mail"
                size="small"
                fullWidth
                sx={{ mb: 1.5, borderRadius: 999}}
                InputProps={{
                    sx: {
                    borderRadius: 999, // 👈 completamente redondo
                    fontFamily: `"Courier Prime", monospace`,

                    // 👇 FOCO VERDE
                    "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                        borderColor: "#9fe897",
                        borderWidth: 2,
                        },
                    },


                }}
            />

            <TextField
                placeholder="password"
                type="password"
                size="small"
                fullWidth
                InputProps={{
                    sx: {
                    borderRadius: 999, // 👈 completamente redondo
                    fontFamily: `"Courier Prime", monospace`,

                    // 👇 FOCO VERDE
                    "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                        borderColor: "#9fe897",
                        borderWidth: 2,
                        },
                    },
                }}
            />

            <Button
                fullWidth
                sx={{
                mt: 2,
                borderRadius: 999,
                bgcolor: "#000",
                color: "#fff",
                textTransform: "none",
                }}
            >
                (login)
            </Button>
            </Box>

        {/* ERROR */}
        {error && (
          <Typography sx={{ mt: 2, fontSize: 12, color: "#b00020" }}>
            {error}
          </Typography>
        )}

        {/* SEPARADOR */}
        <Typography sx={{ my: 4, letterSpacing: "0.3em", opacity: 0.6 }}>
          --------
        </Typography>

        {/* LOGIN GOOGLE */}
        <Typography sx={{ mb: 1, fontSize: 14 }}>
          Login con Google
        </Typography>

        <Button
          onClick={onGoogleLogin}
          sx={{
            borderRadius: 999,
            bgcolor: "#000",
            color: "#fff",
            textTransform: "none",
            px: 4,
          }}
          disabled={loading}
        >
          (login)
        </Button>
      </Box>
    </Box>
  );
}