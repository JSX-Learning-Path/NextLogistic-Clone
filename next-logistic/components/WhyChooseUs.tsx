import { Box, Typography, Divider } from "@mui/material";
import Image from "next/image";
import Link from "next/link";
import WorkIcon from "@mui/icons-material/Work";
import QueryStatsIcon from "@mui/icons-material/QueryStats";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import SpeedIcon from "@mui/icons-material/Speed";
import RocketLaunchIcon from "@mui/icons-material/RocketLaunch";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import SchoolIcon from "@mui/icons-material/School";
import DirectionsBoatFilledIcon from "@mui/icons-material/DirectionsBoatFilled";

function WhyChooseUs() {
  return (
    <Box
      component="section"
      sx={{
        minHeight: "100vh",
        backgroundColor: "#FFFFFF",
        width: "100%",
        boxSizing: "border-box",
      }}
    >
      <Box
        sx={{
          maxWidth: "1500px",
          width: "100%",
          mx: "auto",
          px: 5,
          display: "flex",
          marginTop: 20,
          gap: 5,
          flexDirection: { xs: "column", md: "row" },
        }}
      >
        {/* Left Side */}
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            width: { xs: "100%", md: "50%" },
          }}
        >
          <Typography
            variant="h4"
            sx={{
              fontWeight: 700,
              fontSize: "15px",
              mb: 1,
              textTransform: "uppercase",
              color: "#265DFB",
              letterSpacing: "1px",
            }}
          >
            Why choose us
          </Typography>
          <Divider
            sx={{ borderColor: "#265DFB", borderWidth: "1px", width: "60px" }}
          />
          <Typography sx={{ fontWeight: 700, fontSize: "34px", mt: 2 }}>
            Your trusted
            <Box component="span" sx={{ ml: 2, color: "#2962FF" }}>
              logistics partner
            </Box>
          </Typography>
          <Typography sx={{ opacity: 0.7, mt: 2 }}>
            Our core goal is to offer the best logistics solution - one that not
            only optimises costs but also gives full control over every stage of
            the process, guaranteeing reliable delivery.
          </Typography>
          <Box sx={{ mt: 4, display: "flex", flexDirection: "column", gap: 3 }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
              <SpeedIcon
                sx={{
                  color: "#2962FF",
                  fontSize: "40px",
                  backgroundColor: "#E3F2FD",
                  borderRadius: "50%",
                  p: 1,
                }}
              />
              <Typography sx={{ opacity: 0.8 }}>
                <Box component="span" sx={{ fontWeight: 700, mr: 1 }}>
                  Fast Delivery:
                </Box>
                In the fast-moving world of modern business, every minute counts
                - we know speed and flexibility are key to our clients' success.
              </Typography>
            </Box>
            <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
              <LocationOnIcon
                sx={{
                  color: "#2962FF",
                  fontSize: "40px",
                  backgroundColor: "#E3F2FD",
                  borderRadius: "50%",
                  p: 1,
                }}
              />
              <Typography sx={{ opacity: 0.8 }}>
                <Box component="span" sx={{ fontWeight: 700, mr: 1 }}>
                  Reach:
                </Box>
                Our deliveries cover a wide range of destinations, ensuring
                seamless service even in remote and hard-to-reach areas.
              </Typography>
            </Box>
            <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
              <WorkIcon
                sx={{
                  color: "#2962FF",
                  fontSize: "40px",
                  backgroundColor: "#E3F2FD",
                  borderRadius: "50%",
                  p: 1,
                }}
              />
              <Typography sx={{ opacity: 0.8 }}>
                <Box component="span" sx={{ fontWeight: 700, mr: 1 }}>
                  Professional approach:
                </Box>
                We guarantee high service standards and full security during
                transport; every stage of the process is carried out with
                attention to detail.
              </Typography>
            </Box>
            <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
              <QueryStatsIcon
                sx={{
                  color: "#2962FF",
                  fontSize: "40px",
                  backgroundColor: "#E3F2FD",
                  borderRadius: "50%",
                  p: 1,
                }}
              />
              <Typography sx={{ opacity: 0.8 }}>
                <Box component="span" sx={{ fontWeight: 700, mr: 1 }}>
                  Efficiency:
                </Box>
                Through strategic organisation and process optimisation, we
                offer cost-effective solutions that raise productivity and cut
                unnecessary expense.
              </Typography>
            </Box>
          </Box>
        </Box>
        {/* Right Side*/}
        <Box></Box>
      </Box>
    </Box>
  );
}
export default WhyChooseUs;
