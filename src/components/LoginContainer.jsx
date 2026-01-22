import { Box, Typography, Button, TextField } from "@mui/material";
import LogoIcon from "../assets/logo_icon.svg";

export default function LoginContainer({
    email,
    password,
    onEmailChange,
    onPasswordChange,
    onEmailLogin,
    onGoogleLogin,
    loading,
    error,
}) {

  return (
    <Box
        sx={{
            minHeight: "100vh",
            bgcolor: "#F7F3E8",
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
                Dashboard
            </Typography>
            </Box>

        {/* LOGIN CORREO */}

        <Box sx={{ textAlign: "left" }}>
            <Typography sx={{ mb: 1, fontSize: 14 }}>
                Login con correo
            </Typography>

            <TextField
                placeholder="mail"
                value={email}
                onChange={(e) => onEmailChange(e.target.value)}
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
                value={password}
                onChange={(e) => onPasswordChange(e.target.value)}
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
                onClick={onEmailLogin}
                sx={{
                mt: 2,
                borderRadius: 999,
                bgcolor: "#1c1b1b",
                color: "#9fe897",
                textTransform: "none",
                transition: "background-color 150ms ease, color 150ms ease",

                "&:hover": {
                    bgcolor: "#9fe897", // verde
                    color: "#1c1b1b",      // texto negro
                    },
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
        <Box
            sx={{
                my: 4,
                borderBottom: "1px dashed #1c1b1b",
                opacity: 0.5,
            }}
        />

        {/* LOGIN GOOGLE */}

        <Box sx={{ textAlign: "left" }}>
            <Typography sx={{ mb: 0, fontSize: 14 }}>
                Login con Google
            </Typography>

            <Button
                fullWidth
                onClick={onGoogleLogin}
                sx={{
                    mt: 1,
                    borderRadius: 999,
                    bgcolor: "#1c1b1b",
                    color: "#9fe897",
                    textTransform: "none",
                    transition: "background-color 150ms ease, color 150ms ease",

                    "&:hover": {
                        bgcolor: "#9fe897", // verde
                        color: "#1c1b1b",      // texto negro
                        },
                    }}
                disabled={loading}
                >
                (login)
            </Button>
        </Box>
        
      </Box>
    </Box>
  );
}