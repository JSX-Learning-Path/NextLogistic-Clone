import { Box, Typography, Button } from "@mui/material";
import heroRiver from "../public/river-transport-hero.png";
const fleetStats = [
  { value: "2", label: "PUSH BOATS" },
  { value: "2", label: "MOTOR VESSELS" },
  { value: "6", label: "NON-PROPELLED BARGES" },
  { value: "EU", label: "PARTNER NETWORK" },
];

function HeroRiverTransport() {
  return (
    <Box
      sx={{
        position: "relative",
        width: "100%",
        height: "100vh",
        overflow: "hidden",
      }}
    >
      <Box
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          backgroundImage: `url(${heroRiver.src})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <Box
          sx={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background:
              "linear-gradient(to right, rgba(14, 37, 54), rgba(0,0,0,0.10))",
          }}
        ></Box>
        <Box
          sx={{
            position: "absolute",
            // border: "1px solid white",
            top: "10%",
            left: "50%",
            width: "90%",
            height: "90%",
            transform: "translate(-50%, 3%)",
            padding: "20px",
            boxSizing: "border-box",
          }}
        >
          <Box
            sx={{
              color: "white",
            }}
          >
            <Box>
              <Typography
                component="h1"
                sx={{
                  fontWeight: 700,
                  fontSize: { xs: "1.5rem", sm: "2rem", md: "2rem" },
                  lineHeight: 1.2,
                }}
              >
                The Waterway
              </Typography>

              <Typography
                component="h1"
                sx={{
                  fontWeight: 700,
                  fontSize: { xs: "1.5rem", sm: "2rem", md: "2rem" },
                  lineHeight: 1.2,
                }}
              >
                Connecting Industry,
              </Typography>

              <Typography
                component="h1"
                sx={{
                  fontWeight: 700,
                  fontSize: { xs: "1.5rem", sm: "2rem", md: "2rem" },
                  lineHeight: 1.2,
                }}
              >
                Markets, and Ports
              </Typography>

              <Typography
                component="h1"
                sx={{
                  fontWeight: 700,
                  fontSize: { xs: "1.5rem", sm: "2rem", md: "2rem" },
                  lineHeight: 1.2,
                }}
              >
                Across Europe
              </Typography>
            </Box>
          </Box>
          <Box
            sx={{
              mt: { xs: 3, md: 15 },
              width: "100%",
            }}
          >
            <Typography
              sx={{
                color: "white",
                fontSize: { xs: "0.9rem", md: "1rem" },
                letterSpacing: "0.05em",
                display: { xs: "none", md: "block" },
                lineHeight: 1.7,
                width: "30%",
              }}
            >
              The Danube offers a natural logistical axis for secure and
              sustainable river transport. We move general, bulk, and oversized
              cargo along Europe's inland waterways, combining intermodal
              efficiency with environmental responsibility.
            </Typography>

            <Button
              component="a"
              href="/contact"
              sx={{
                backgroundColor: "#2962FF",
                color: "white",
                mt: { xs: 3, md: 2 },
                borderRadius: "10px",
                px: "20px",
                py: "10px",
                fontWeight: 700,
                "&:hover": {
                  backgroundColor: "#FFFFFF",
                  color: "#000000",
                },
              }}
            >
              Contact us
            </Button>
          </Box>
          <Box
            sx={{
              position: "absolute",
              bottom: 10,
              left: 0,
              right: 0,
              width: "100%",
              display: "grid",
              gridTemplateColumns: { xs: "1fr 1fr", md: "repeat(4, 1fr)" },
              alignItems: "center",
              justifyContent: "space-between",
              color: "white",
              py: { xs: 3, md: 4 },
              px: { xs: 2, md: 4 },
            }}
          >
            {fleetStats.map((stat, index) => (
              <Box
                key={stat.label}
                sx={{
                  flex: { xs: "1 1 50%", md: "1 1 25%" },
                  display: { xs: "grid", md: "flex" },
                  placeItems: "center",
                  alignItems: "center",
                  gap: 2,
                  px: { xs: 1, md: 2 },
                  py: { xs: 2, md: 0 },
                  minHeight: "70px",
                  borderRight: {
                    xs: { borderBottom: "1px solid rgba(255,255,255,0.5)" },
                    md:
                      index !== fleetStats.length - 1
                        ? "1px solid rgba(255,255,255,0.5)"
                        : "none",
                  },
                }}
              >
                <Typography
                  sx={{
                    fontSize: { xs: "1.8rem", md: "2.5rem" },
                    fontWeight: 700,
                  }}
                >
                  {stat.value}
                </Typography>

                <Typography
                  sx={{
                    fontSize: { xs: "0.65rem", md: "0.8rem" },
                    letterSpacing: "0.03em",
                  }}
                >
                  {stat.label}
                </Typography>
              </Box>
            ))}
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

export default HeroRiverTransport;
