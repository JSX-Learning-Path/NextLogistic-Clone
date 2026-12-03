"use client";
import CheckIcon from "@mui/icons-material/Check";
import FinancialResults from "./charts/FinancialResults";
import ArrowUpwardIcon from "@mui/icons-material/ArrowUpward";
import { Box, Typography, Divider, Card, Button } from "@mui/material";
import { landTransportCards } from "@/data/landTransportCards";
import Image from "next/image";
import Link from "next/link";

const features = [
  "Cost Optimizations",
  "Modern Fleet",
  "Sustainability",
  "Planning",
  "Security",
  "Express Delivery",
  "Monitoring",
  "Technology and innovation",
];

function RoadTransport() {
  return (
    <Box
      sx={{
        backgroundColor: "white",
        minHeight: "100vh",
      }}
    >
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          gap: { xs: 3, md: 5 },
          px: { xs: 2, md: 15 },
          maxWidth: "1800px",
          width: "100%",
          mx: "auto",
          mt: { xs: 2, md: 5 },
          boxSizing: "border-box",
          alignItems: "stretch",
        }}
      >
        {/* LEFT SIDE */}
        <Box
          sx={{
            width: { xs: "100%", md: "50%" },
            borderRadius: 3,
            p: { xs: 1, md: 3 },
          }}
        >
          <Box>
            <Typography
              sx={{
                fontSize: { xs: "0.75rem", md: "1rem" },
                fontWeight: "bold",
                mb: 1,
                color: "#265DFB",
                textTransform: "uppercase",
              }}
            >
              Land Transport
            </Typography>

            <Divider
              sx={{
                borderColor: "#265DFB",
                borderWidth: "1px",
                width: "50px",
              }}
            />
          </Box>

          <Box sx={{ mt: 5 }}>
            <Typography
              sx={{
                color: "#265DFB",
                fontWeight: "bold",
                display: "flex",
                alignItems: "center",
                gap: 1,
                fontSize: { xs: "0.875rem", md: "2rem" },
              }}
            >
              <Box component="span" sx={{ color: "black" }}>
                Types of
              </Box>
              transport vehicle
            </Typography>

            <Typography sx={{ color: "gray", lineHeight: 1.7 }}>
              Next Logistic is part of the largest transport group in the
              Balkans, providing dependable road transport solutions for large
              manufacturers and key sectors across Europe.
            </Typography>
          </Box>

          {/* Transport Cards */}
          <Box sx={{ width: "100%", mx: "auto", mt: { xs: 2, md: 5 } }}>
            {landTransportCards.map((card) => (
              <Card
                key={card.id}
                sx={{
                  mb: 2,
                  p: 3,
                  width: "100%",
                  border: "1px solid #265bfb30",
                  borderRadius: 3,
                  boxShadow: "none",
                  display: "flex",
                  flexDirection: { xs: "column", sm: "row" },
                  alignItems: "center",
                  gap: 3,
                  transition: "all 0.3s ease",
                  "&:hover": {
                    boxShadow: "0 4px 15px rgba(38, 91, 251, 0.08)",
                  },
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: { xs: "column", sm: "row" },
                    gap: 3,
                    alignItems: "center",
                    width: "100%",
                  }}
                >
                  <Box
                    sx={{
                      width: "120px",
                      flexShrink: 0,
                      textAlign: "center",
                      display: "flex",
                      flexDirection: { xs: "row", sm: "column" },
                      alignItems: "center",
                      gap: 1,
                    }}
                  >
                    <Typography
                      variant="h6"
                      sx={{
                        fontWeight: "bold",
                        color: "#265DFB",
                        fontSize: { xs: "1rem", md: "1.5rem" },
                      }}
                    >
                      {card.amount}
                    </Typography>

                    <Typography>{card.vehicles}</Typography>
                  </Box>

                  <Box sx={{ width: "100%" }}>
                    <Typography
                      variant="h6"
                      sx={{ fontWeight: "bold", fontSize: "15px" }}
                    >
                      {card.title}
                    </Typography>

                    <Typography sx={{ color: "gray" }}>
                      {card.description}
                    </Typography>
                  </Box>
                </Box>
              </Card>
            ))}
          </Box>
        </Box>

        {/* RIGHT SIDE */}
        <Box
          sx={{
            width: { xs: "100%", md: "50%" },
            backgroundColor: "#EEF3FF",
            borderRadius: 3,
            p: { xs: 2, md: 3 },
            display: "flex",
            flexDirection: "column",
            gap: 2.5,
          }}
        >
          {/* Info Card + Chart */}
          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", md: "row" },
              alignItems: "stretch",
              gap: 2,
            }}
          >
            <Box
              sx={{
                display: { xs: "none", md: "flex" },
                width: { md: "50%" },
                gap: 1,
                px: 2.5,
                py: 4,
                backgroundColor: "#2563EB",
                borderRadius: 3,
                color: "white",
              }}
            >
              <CheckIcon />

              <Typography sx={{ fontSize: "15px", lineHeight: 1.6 }}>
                Logistics services combining efficiency, innovation and
                sustainability. With a network of trusted partners and modern
                infrastructure, we provide solutions for key destinations and
                routes, guaranteeing flexibility and uncompromising reliability.
              </Typography>
            </Box>

            <Box
              sx={{
                position: "relative",
                width: { xs: "100%", md: "50%" },
                backgroundColor: "white",
                borderRadius: 3,
                overflow: "hidden",
                minHeight: 280,
              }}
            >
              <Typography
                sx={{
                  position: "absolute",
                  top: 8,
                  left: 0,
                  width: "100%",
                  textAlign: "center",
                  fontSize: "15px",
                  zIndex: 1,
                }}
              >
                Total transports completed (2021 - 2025)
              </Typography>

              <FinancialResults />
            </Box>
          </Box>

          {/* Features */}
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

          {/* Statistics + Truck Image */}
          <Box
            sx={{
              display: "flex",
              gap: 2,
              alignItems: "stretch",
            }}
          >
            <Box sx={{ width: { xs: "100%", md: "50%" } }}>
              <Box
                sx={{
                  backgroundColor: "white",
                  display: "flex",
                  flexDirection: "column",
                  borderRadius: 3,
                  px: 2.5,
                  py: 4,
                  gap: 2,
                  height: "calc(100% - 48px)",
                  boxSizing: "border-box",
                }}
              >
                <Typography sx={{ color: "#334155", lineHeight: 1.6 }}>
                  96% of our transports are FTL, which guarantees speed and
                  security, while 4% are LTL, providing flexibility for smaller
                  volumes.
                </Typography>

                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <ArrowUpwardIcon sx={{ color: "#2862FF", fontSize: 35 }} />
                  <Typography sx={{ fontWeight: "bold", fontSize: 24 }}>
                    +96%
                  </Typography>
                </Box>

                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <ArrowUpwardIcon sx={{ color: "#2862FF", fontSize: 35 }} />
                  <Typography sx={{ fontWeight: "bold", fontSize: 24 }}>
                    +4%
                  </Typography>
                </Box>
              </Box>

              <Button
                component={Link}
                href="/contacts"
                variant="contained"
                fullWidth
                sx={{
                  mt: 1.5,
                  py: 1.5,
                  borderRadius: 3,
                  backgroundColor: "#2563EB",
                  fontWeight: "bold",
                  textTransform: "none",
                  "&:hover": {
                    backgroundColor: "#1D4ED8",
                  },
                }}
              >
                Contact Us
              </Button>
            </Box>

            <Box
              sx={{
                display: { xs: "none", md: "flex" },
                width: "50%",
                position: "relative",
                minHeight: 280,
              }}
            >
              <Image
                src="/next-truck-road-transport.png"
                alt="Road Transport"
                fill
                sizes="(max-width: 900px) 0px, 50vw"
                style={{
                  objectFit: "cover",
                  borderRadius: "12px",
                }}
              />
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

export default RoadTransport;
