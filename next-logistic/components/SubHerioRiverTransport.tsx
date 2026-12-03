import { Box, Typography, Divider, Button } from "@mui/material";
import CheckIcon from "@mui/icons-material/Check";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import SubHeroImage from "../public/river-transport/sub-hero-river-image.png";

const features = [
  "Danuble",
  "Eco Logistic",
  "River Transport",
  "Barges",
  "Logistics",
  "Bilk cargo",
  "Intermodal Access",
  "Real-time monitoring",
];

function SubHeroRiverTransport() {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        width: "100%",
        boxSizing: "border-box",
        background: "#FFFFFF",
      }}
    >
      <Box
        sx={{
          maxWidth: "1500px",
          width: "100%",
          mx: "auto",
          mt: 10,
          boxSizing: "border-box",
          display: "flex",
          flexDirection: { xs: "column", md: "row", gap: 5 },
          alignItems: "stretch",
        }}
      >
        {/* Left side */}
        <Box sx={{ width: { xs: "100%", md: "50%" } }}>
          <Typography
            sx={{
              textTransform: "uppercase",
              color: "#2962FF",
              fontWeight: 700,
              letterSpacing: "1px",
              fontSize: { xs: "14px", md: "16px" },
              width: { xs: "100%", md: "auto" },
            }}
          >
            River Transport
          </Typography>
          <Divider
            sx={{
              mt: 1,
              width: "55px",
              backgroundColor: "#2962FF",
              height: "2px",
            }}
          />
          <Typography
            sx={{
              mt: 2,
              fontWeight: 700,
              fontSize: { xs: "18px", md: "30px" },
            }}
          >
            River Logistics
            <Box
              component="span"
              sx={{ fontWeight: 700, color: "#2962FF", ml: 1 }}
            >
              on a European scale
            </Box>
          </Typography>
          <Typography sx={{ opacity: 0.8, mt: 1 }}>
            With the growing focus on green transport solutions, river transport
            is developing rapidly as part of intermodal logistics.
          </Typography>
          <Box
            sx={{
              mt: 3,
              display: "flex",
              flexDirection: "column",
              gap: 3,
              p: 2,
            }}
          >
            <Box
              sx={{
                border: "1px solid #E5E7EB",
                borderRadius: "12px",
                p: 2.5,
                display: "flex",
                flexDirection: { xs: "column", md: "row", lg: "row" },
                gap: 3,
                alignItems: "center",
                width: "100%",
                transition: "box-shadow 0.3s ease",
                "&:hover": {
                  boxShadow: "0 4px 15px rgba(38, 93, 251, 0.18)",
                },
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  flexDirection: { xs: "row", md: "column", lg: "column" },
                  alignItems: "center",
                  justifyContent: "center",
                  minWidth: { xs: "100%", md: "120px", lg: "120px" },
                  alignSelf: "stretch",
                  borderRight: {
                    xs: "none",
                    md: "1px solid #E5E7EB",
                    lg: "1px solid #E5E7EB",
                  },
                  borderBottom: {
                    xs: "1px solid #E5E7EB",
                    md: "none",
                    lg: "none",
                  },
                  pr: { xs: 0, md: 2.5 },
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: { xs: "row", md: "column", lg: "column" },
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 1,
                  }}
                >
                  <Box
                    component="span"
                    sx={{
                      fontWeight: 700,
                      fontSize: { xs: "29px", md: "28px", lg: "28px" },
                      color: "#265DFB",
                    }}
                  >
                    2
                  </Box>
                  <Box component="span" sx={{ opacity: 0.8 }}>
                    pusher tugs
                  </Box>
                </Box>
              </Box>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: { xs: "center", md: "start", lg: "start" },
                }}
              >
                <Typography
                  sx={{
                    fontWeight: 700,
                    fontSize: { xs: "14px", md: "16px", lg: "16px" },
                  }}
                >
                  Powerful pushers for efficient transport
                </Typography>
                <Typography
                  sx={{
                    opacity: 0.8,
                    mt: 1,
                    fontSize: { xs: "14px", md: "16px", lg: "16px" },
                  }}
                >
                  They ensure reliable, efficient movement of barges and cargo,
                  even in difficult conditions.
                </Typography>
              </Box>
            </Box>

            <Box
              sx={{
                border: "1px solid #E5E7EB",
                borderRadius: "12px",
                p: 2.5,
                display: "flex",
                flexDirection: { xs: "column", md: "row", lg: "row" },
                gap: 3,
                alignItems: "center",
                width: "100%",
                transition: "box-shadow 0.3s ease",
                "&:hover": {
                  boxShadow: "0 4px 15px rgba(38, 93, 251, 0.18)",
                },
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  flexDirection: { xs: "row", md: "column", lg: "column" },
                  alignItems: "center",
                  justifyContent: "center",
                  minWidth: { xs: "100%", md: "120px", lg: "120px" },
                  alignSelf: "stretch",
                  borderRight: {
                    xs: "none",
                    md: "1px solid #E5E7EB",
                    lg: "1px solid #E5E7EB",
                  },
                  borderBottom: {
                    xs: "1px solid #E5E7EB",
                    md: "none",
                    lg: "none",
                  },
                  pr: { xs: 0, md: 2.5 },
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: { xs: "row", md: "column", lg: "column" },
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 1,
                  }}
                >
                  <Box
                    component="span"
                    sx={{
                      fontWeight: 700,
                      fontSize: { xs: "29px", md: "28px", lg: "28px" },
                      color: "#265DFB",
                    }}
                  >
                    2
                  </Box>
                  <Box component="span" sx={{ opacity: 0.8 }}>
                    self-propelled vessels
                  </Box>
                </Box>
              </Box>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: { xs: "center", md: "start", lg: "start" },
                }}
              >
                <Typography
                  sx={{
                    fontWeight: 700,
                    fontSize: { xs: "14px", md: "16px", lg: "16px" },
                  }}
                >
                  Self-propelled vessels for flexible transport
                </Typography>
                <Typography
                  sx={{
                    opacity: 0.8,
                    mt: 1,
                    fontSize: { xs: "14px", md: "16px", lg: "16px" },
                  }}
                >
                  Equipped with modern navigation systems and ideal for a
                  variety of waterway routes.
                </Typography>
              </Box>
            </Box>

            <Box
              sx={{
                border: "1px solid #E5E7EB",
                borderRadius: "12px",
                p: 2.5,
                display: "flex",
                flexDirection: { xs: "column", md: "row", lg: "row" },
                gap: 3,
                alignItems: "center",
                width: "100%",
                transition: "box-shadow 0.3s ease",
                "&:hover": {
                  boxShadow: "0 4px 15px rgba(38, 93, 251, 0.18)",
                },
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  flexDirection: { xs: "row", md: "column", lg: "column" },
                  alignItems: "center",
                  justifyContent: "center",
                  minWidth: { xs: "100%", md: "120px", lg: "120px" },
                  alignSelf: "stretch",
                  borderRight: {
                    xs: "none",
                    md: "1px solid #E5E7EB",
                    lg: "1px solid #E5E7EB",
                  },
                  borderBottom: {
                    xs: "1px solid #E5E7EB",
                    md: "none",
                    lg: "none",
                  },
                  pr: { xs: 0, md: 2.5 },
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: { xs: "row", md: "column", lg: "column" },
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 1,
                  }}
                >
                  <Box
                    component="span"
                    sx={{
                      fontWeight: 700,
                      fontSize: { xs: "29px", md: "28px", lg: "28px" },
                      color: "#265DFB",
                    }}
                  >
                    6
                  </Box>
                  <Box component="span" sx={{ opacity: 0.8 }}>
                    dumb barges
                  </Box>
                </Box>
              </Box>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: { xs: "center", md: "start", lg: "start" },
                }}
              >
                <Typography
                  sx={{
                    fontWeight: 700,
                    fontSize: { xs: "14px", md: "16px", lg: "16px" },
                  }}
                >
                  Less congestion
                </Typography>
                <Typography
                  sx={{
                    opacity: 0.8,
                    mt: 1,
                    fontSize: { xs: "14px", md: "16px", lg: "16px" },
                  }}
                >
                  Purpose-built and ideal for transporting various goods along
                  rivers and canals.
                </Typography>
              </Box>
            </Box>
            <Box
              sx={{
                border: "1px solid #E5E7EB",
                borderRadius: "12px",
                p: 2.5,
                display: "flex",
                flexDirection: { xs: "column", md: "row", lg: "row" },
                gap: 3,
                alignItems: "center",
                width: "100%",
                transition: "box-shadow 0.3s ease",
                "&:hover": {
                  boxShadow: "0 4px 15px rgba(38, 93, 251, 0.18)",
                },
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  flexDirection: { xs: "row", md: "column", lg: "column" },
                  alignItems: "center",
                  justifyContent: "center",
                  minWidth: { xs: "100%", md: "120px", lg: "120px" },
                  alignSelf: "stretch",
                  borderRight: {
                    xs: "none",
                    md: "1px solid #E5E7EB",
                    lg: "1px solid #E5E7EB",
                  },
                  borderBottom: {
                    xs: "1px solid #E5E7EB",
                    md: "none",
                    lg: "none",
                  },
                  pr: { xs: 0, md: 2.5 },
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: { xs: "row", md: "column", lg: "column" },
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 1,
                  }}
                >
                  <Box
                    component="span"
                    sx={{
                      fontWeight: 700,
                      fontSize: { xs: "29px", md: "28px", lg: "28px" },
                      color: "#265DFB",
                    }}
                  >
                    TEAM
                  </Box>
                  <Box component="span" sx={{ opacity: 0.8 }}>
                    experts
                  </Box>
                </Box>
              </Box>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: { xs: "center", md: "start", lg: "start" },
                }}
              >
                <Typography
                  sx={{
                    fontWeight: 700,
                    fontSize: { xs: "14px", md: "16px", lg: "16px" },
                  }}
                >
                  A team of proven professionals
                </Typography>
                <Typography
                  sx={{
                    opacity: 0.8,
                    mt: 1,
                    fontSize: { xs: "14px", md: "16px", lg: "16px" },
                  }}
                >
                  Behind every successful delivery stands our team of excellent
                  specialists.
                </Typography>
              </Box>
            </Box>
          </Box>
        </Box>
        {/* Right Side */}
        <Box
          sx={{
            width: { xs: "100%", md: "50%" },
            background: "#EEF3FF",
            borderRadius: "8px",
            p: 2,
          }}
        >
          {/* Blue Content */}
          <Box
            sx={{
              background: "#2962FF",
              borderRadius: "8px",
              color: "#FFFFFF",
              p: 2,
              display: "flex",
              gap: 1,
            }}
          >
            <CheckCircleIcon />
            <Typography sx={{ fontSize: { xs: "14px", md: "16px" } }}>
              We provide reliable, professional river transport along the
              Danube, covering key ports and major trade routes. We combine full
              logistics coordination with trucks and trains with sustainable,
              environmentally responsible practices and a lower carbon
              footprint.
            </Typography>
          </Box>
          <Box sx={{ mt: 2, display: "flex", flexWrap: "wrap", gap: 2 }}>
            <Box
              sx={{
                display: { xs: "none", md: "flex" },
                flexWrap: "wrap",
                gap: 1.5,
              }}
            >
              {features.map((feature) => (
                <Box
                  key={feature}
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                    border: "1px solid #265DFB80",
                    borderRadius: "50px",
                    px: 1.5,
                    py: 0.5,
                  }}
                >
                  <CheckIcon
                    sx={{
                      color: "#2862FF",
                      fontSize: 15,
                      border: "1px solid #2862FF",
                      borderRadius: "50%",
                    }}
                  />

                  <Typography sx={{ color: "#2563EB", fontSize: "13px" }}>
                    {feature}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Box>
          {/* Bottom Section */}
          <Box
            sx={{
              mt: 2,
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "1.5fr 0.9fr" },
              gap: 2,
              alignItems: "stretch",
            }}
          >
            <Box
              sx={{
                background: "#FFFFFF",
                borderRadius: "8px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                gap: 3,
                p: 2,
              }}
            >
              <Box
                component="ul"
                sx={{
                  pl: 2,
                  m: 0,
                  "& li": {
                    mb: 1.5,
                  },
                }}
              >
                <Box component="li">
                  <Typography
                    component="span"
                    sx={{ fontWeight: 700, fontSize: "14px" }}
                  >
                    • Ports in Bulgaria
                  </Typography>

                  <Typography
                    component="p"
                    sx={{
                      color: "text.secondary",
                      fontSize: "14px",
                      mt: 0.3,
                      mb: 0,
                      lineHeight: 1.6,
                    }}
                  >
                    Key river ports: Ruse, Lom, Vidin, Svishtov, Silistra,
                    Oryahovo and others.
                  </Typography>
                </Box>
              </Box>
              <Box
                component="ul"
                sx={{
                  pl: 2,
                  m: 0,
                  "& li": {
                    mb: 1.5,
                  },
                }}
              >
                <Box component="li">
                  <Typography
                    component="span"
                    sx={{ fontWeight: 700, fontSize: "14px" }}
                  >
                    • Port of Ruse
                  </Typography>

                  <Typography
                    component="p"
                    sx={{
                      color: "text.secondary",
                      fontSize: "14px",
                      mt: 0.3,
                      mb: 0,
                      lineHeight: 1.6,
                    }}
                  >
                    The most significant, with the capacity to handle
                    containers, bulk and general cargo.
                  </Typography>
                </Box>
              </Box>
              <Box
                component="ul"
                sx={{
                  pl: 2,
                  m: 0,
                  "& li": {
                    mb: 1.5,
                  },
                }}
              >
                <Box component="li">
                  <Typography
                    component="span"
                    sx={{ fontWeight: 700, fontSize: "14px" }}
                  >
                    • Connectivity
                  </Typography>

                  <Typography
                    component="p"
                    sx={{
                      color: "text.secondary",
                      fontSize: "14px",
                      mt: 0.3,
                      mb: 0,
                      lineHeight: 1.6,
                    }}
                  >
                    Intermodal solutions through links to rail terminals and
                    logistics hubs.
                  </Typography>
                </Box>
              </Box>
            </Box>
            <Box>
              <Box sx={{ display: { xs: "none", md: "none", lg: "block" } }}>
                <Button
                  component="a"
                  href="/contact"
                  variant="contained"
                  sx={{
                    alignSelf: "flex-start",
                    backgroundColor: "#2962FF",
                    borderRadius: "8px",
                    fontWeight: 700,
                    width: "100%",
                  }}
                >
                  Contacts
                </Button>
                <Box
                  component="img"
                  src={SubHeroImage.src}
                  alt="Description"
                  sx={{ mt: 2, width: "100%", borderRadius: "8px" }}
                ></Box>
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

export default SubHeroRiverTransport;
