import { Box, Button } from "@mui/material";

export default function Filter({
  filters = [],
  activeFilter,
  onChange,
}) {
  return (
    <Box
      sx={{
        flexShrink: 0,
        display: "flex",
        justifyContent: "center",
        gap: 2,
        px: 2,
        py: 2,
      }}
    >
      {filters.map((f) => {
        const active =
          f.value === activeFilter ||
          (activeFilter === "ALL" && f.value === "ALL");

        return (
          <Button
            key={f.value}
            onClick={() => onChange(f.value)}
            disableRipple
            sx={{
              textTransform: "none",
              fontFamily: "inherit",
              fontWeight: active ? 700 : 400,
              color: "#1c1b1b",
              "&:hover": {
                color: "#9fe897",
                fontWeight: 700,
                backgroundColor: "transparent",
              },
            }}
          >
            {active ? `(${f.label})` : f.label}
          </Button>
        );
      })}
    </Box>
  );
}