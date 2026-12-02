import { Typography, Box, Divider, Button } from "@mui/material";
import CheckIcon from "@mui/icons-material/Check";
import FinancialResults from "./charts/FinancialResults";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import Link from "next/link";
import railTransport from "../public/railTransport-image.png";

function RailTransport1() {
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
          marginTop: 10,
          alignItems: "stretch",
          gap: 3,
          flexDirection: { xs: "column", md: "row" },
        }}
      >
        {/* Left Side*/}
        <Box sx={{ mt: 0, flex: 1, minWidth: 0 }}>
          <Typography
            variant="h4"
            sx={{
              fontWeight: 700,
              fontSize: "16px",
              mb: 1,
              textTransform: "uppercase",
              color: "#265DFB",
              letterSpacing: "1px",
            }}
          >
            Rail Transport
          </Typography>
          <Divider
            sx={{ borderColor: "#265DFB", borderWidth: "1px", width: "60px" }}
          />
          <Typography sx={{ fontWeight: 700, fontSize: "30px", mt: 3 }}>
            Global{" "}
            <Box component="span" sx={{ color: "#265DFB" }}>
              logistics network
            </Box>
          </Typography>
          <Typography sx={{ mt: 2, opacity: 0.8 }}>
            We operate an impressive fleet of locomotives and wagons across
            multiple strategic terminals with international licensing.
          </Typography>
          {/* Cards */}
          <Box sx={{ mt: 3, display: "flex", flexDirection: "column", gap: 3 }}>
            <Box
              sx={{
                border: "1px solid #E5E7EB",
                borderRadius: "12px",
                p: 2.5,
                display: "flex",
                flexDirection: { xs: "column", md: "column", lg: "row" },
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
                  flexDirection: "column",
                  alignItems: "center",
                  minWidth: "120px",
                }}
              >
                <Box
                  component="span"
                  sx={{ fontWeight: 700, fontSize: "28px", color: "#265DFB" }}
                >
                  35
                </Box>
                <Box component="span" sx={{ opacity: 0.8 }}>
                  Locomotives
                </Box>
              </Box>
              <Box>
                <Typography sx={{ fontWeight: 700 }}>
                  Efficiency on Rails
                </Typography>
                <Typography sx={{ opacity: 0.8, fontSize: "15px" }}>
                  6 x Koncar 18 x Siemens Smarton 80 & 81 7 x Diesel 07, 05 & 44
                </Typography>
                <Typography sx={{ opacity: 0.8, fontSize: "15px" }}>
                  4 x маневрени 05 & 742
                </Typography>
              </Box>
            </Box>
            <Box
              sx={{
                border: "1px solid #E5E7EB",
                borderRadius: "12px",
                p: 2.5,
                display: "flex",
                flexDirection: { xs: "column", md: "column", lg: "row" },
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
                  flexDirection: "column",
                  alignItems: "center",
                  minWidth: "120px",
                }}
              >
                <Box
                  component="span"
                  sx={{ fontWeight: 700, fontSize: "28px", color: "#265DFB" }}
                >
                  805
                </Box>
                <Box component="span" sx={{ opacity: 0.8 }}>
                  Rail Wagons
                </Box>
              </Box>
              <Box>
                <Typography sx={{ fontWeight: 700 }}>
                  Flexibility for Any Cargo Type
                </Typography>
                <Typography sx={{ opacity: 0.8, fontSize: "15px" }}>
                  261 x EA 74 x SMMPS 143 x цистерни 47 x интермодални
                </Typography>
                <Typography sx={{ opacity: 0.8, fontSize: "15px" }}>
                  46 x автомобиловозни вагона
                </Typography>
              </Box>
            </Box>
            <Box
              sx={{
                border: "1px solid #E5E7EB",
                borderRadius: "12px",
                p: 2.5,
                display: "flex",
                flexDirection: { xs: "column", md: "column", lg: "row" },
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
                  flexDirection: "column",
                  alignItems: "center",
                  minWidth: "120px",
                }}
              >
                <Box
                  component="span"
                  sx={{ fontWeight: 700, fontSize: "28px", color: "#265DFB" }}
                >
                  3
                </Box>
                <Box component="span" sx={{ opacity: 0.8 }}>
                  International
                </Box>
                <Box component="span">Licenses</Box>
              </Box>
              <Box>
                <Typography sx={{ fontWeight: 700 }}>
                  Global Reach & Operational Security
                </Typography>
                <Typography sx={{ opacity: 0.8, fontSize: "15px" }}>
                  Freight transport licenses in Bulgaria, Serbia, and Turkey
                  provide seamless
                </Typography>
                <Typography sx={{ opacity: 0.8, fontSize: "15px" }}>
                  access to key regional markets.
                </Typography>
              </Box>
            </Box>
            <Box
              sx={{
                border: "1px solid #E5E7EB",
                borderRadius: "12px",
                p: 2.5,
                display: "flex",
                flexDirection: { xs: "column", md: "column", lg: "row" },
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
                  flexDirection: "column",
                  alignItems: "center",
                  minWidth: "120px",
                }}
              >
                <Box
                  component="span"
                  sx={{ fontWeight: 700, fontSize: "28px", color: "#265DFB" }}
                >
                  2
                </Box>
                <Box component="span" sx={{ opacity: 0.8 }}>
                  Intermodal
                </Box>
                <Box component="span">Terminals</Box>
              </Box>
              <Box>
                <Typography sx={{ fontWeight: 700 }}>
                  Strategically Positioned
                </Typography>
                <Typography sx={{ opacity: 0.8, fontSize: "15px" }}>
                  Located in Bulgaria and Turkey, our terminals significantly
                  optimize transit
                </Typography>
                <Typography sx={{ opacity: 0.8, fontSize: "15px" }}>
                  times.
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
            borderRadius: "16px",
            p: 2.5,
            height: "fit-content",
          }}
        >
          <Box
            sx={{
              width: "100%",
              display: "flex",
              flexDirection: { xs: "column", md: "row" },
              alignItems: "stretch",
              gap: 2,
            }}
          >
            {/* Blue information card */}
            <Box
              sx={{
                background: "#2962FF",
                flex: 1,
                minWidth: 0,
                display: "flex",
                alignItems: "flex-start",
                borderRadius: "16px",
                p: 2.5,
                pb: 10,
              }}
            >
              <CheckIcon
                sx={{
                  color: "#2962FF",
                  fontSize: "20px",
                  background: "#fff",
                  borderRadius: "50%",
                  mt: 0.5,
                  flexShrink: 0,
                }}
              />

              <Typography
                sx={{
                  color: "#fff",
                  ml: 2,
                  fontSize: "15px",
                  lineHeight: 1.5,
                }}
              >
                We provide reliable, high-quality service covering strategic
                destinations and major trade routes across Europe and Asia.
                Contact us for comprehensive logistics solutions combining
                cost-efficiency, sustainability, and tailored operations.
              </Typography>
            </Box>

            {/* Revenue chart card */}
            <Box
              sx={{
                background: "#fff",
                borderRadius: "16px",
                flex: 1,
                minWidth: 0,
                p: 2,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Typography sx={{}}>Annual Revenue (2021 - 2025)</Typography>
              <FinancialResults />
            </Box>
          </Box>
          <Box
            sx={{
              mt: 2,
              display: { xs: "none", md: "flex" },
              flexWrap: "wrap",
              gap: 2,
            }}
          >
            <Box
              sx={{
                border: "1px solid #DCE5F5",
                borderRadius: "15px",
                p: 0.75,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "fit-content",
              }}
            >
              <Box
                component="span"
                sx={{ display: "flex", alignItems: "center", gap: 1 }}
              >
                <CheckIcon
                  sx={{
                    border: "1px solid #2962FF",
                    color: "#2962FF",
                    fontSize: "14px",
                    borderRadius: "50%",
                    flexShrink: 0,
                  }}
                />
                <Typography sx={{ color: "#2962FF", fontSize: "13px" }}>
                  Cost Efficiency
                </Typography>
              </Box>
            </Box>
            <Box
              sx={{
                border: "1px solid #DCE5F5",
                borderRadius: "15px",
                p: 0.75,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "fit-content",
              }}
            >
              <Box
                component="span"
                sx={{ display: "flex", alignItems: "center", gap: 1 }}
              >
                <CheckIcon
                  sx={{
                    border: "1px solid #2962FF",
                    color: "#2962FF",
                    fontSize: "14px",
                    borderRadius: "50%",
                    flexShrink: 0,
                  }}
                />
                <Typography sx={{ color: "#2962FF", fontSize: "13px" }}>
                  High Capacity
                </Typography>
              </Box>
            </Box>
            <Box
              sx={{
                border: "1px solid #DCE5F5",
                borderRadius: "15px",
                p: 0.75,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "fit-content",
              }}
            >
              <Box
                component="span"
                sx={{ display: "flex", alignItems: "center", gap: 1 }}
              >
                <CheckIcon
                  sx={{
                    border: "1px solid #2962FF",
                    color: "#2962FF",
                    fontSize: "14px",
                    borderRadius: "50%",
                    flexShrink: 0,
                  }}
                />
                <Typography sx={{ color: "#2962FF", fontSize: "13px" }}>
                  Eco Solutions
                </Typography>
              </Box>
            </Box>
            <Box
              sx={{
                border: "1px solid #DCE5F5",
                borderRadius: "15px",
                p: 0.75,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "fit-content",
              }}
            >
              <Box
                component="span"
                sx={{ display: "flex", alignItems: "center", gap: 1 }}
              >
                <CheckIcon
                  sx={{
                    border: "1px solid #2962FF",
                    color: "#2962FF",
                    fontSize: "14px",
                    borderRadius: "50%",
                    flexShrink: 0,
                  }}
                />
                <Typography sx={{ color: "#2962FF", fontSize: "13px" }}>
                  Route Planning
                </Typography>
              </Box>
            </Box>
            <Box
              sx={{
                border: "1px solid #DCE5F5",
                borderRadius: "15px",
                p: 0.75,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "fit-content",
              }}
            >
              <Box
                component="span"
                sx={{ display: "flex", alignItems: "center", gap: 1 }}
              >
                <CheckIcon
                  sx={{
                    border: "1px solid #2962FF",
                    color: "#2962FF",
                    fontSize: "14px",
                    borderRadius: "50%",
                    flexShrink: 0,
                  }}
                />
                <Typography sx={{ color: "#2962FF", fontSize: "13px" }}>
                  Terminals in BG & TR
                </Typography>
              </Box>
            </Box>
            <Box
              sx={{
                border: "1px solid #DCE5F5",
                borderRadius: "15px",
                p: 0.75,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "fit-content",
              }}
            >
              <Box
                component="span"
                sx={{ display: "flex", alignItems: "center", gap: 1 }}
              >
                <CheckIcon
                  sx={{
                    border: "1px solid #2962FF",
                    color: "#2962FF",
                    fontSize: "14px",
                    borderRadius: "50%",
                    flexShrink: 0,
                  }}
                />
                <Typography sx={{ color: "#2962FF", fontSize: "13px" }}>
                  Freight Rail License
                </Typography>
              </Box>
            </Box>
            <Box
              sx={{
                border: "1px solid #DCE5F5",
                borderRadius: "15px",
                p: 0.75,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "fit-content",
              }}
            >
              <Box
                component="span"
                sx={{ display: "flex", alignItems: "center", gap: 1 }}
              >
                <CheckIcon
                  sx={{
                    border: "1px solid #2962FF",
                    color: "#2962FF",
                    fontSize: "14px",
                    borderRadius: "50%",
                    flexShrink: 0,
                  }}
                />
                <Typography sx={{ color: "#2962FF", fontSize: "13px" }}>
                  Express Deliveries
                </Typography>
              </Box>
            </Box>
          </Box>
          {/* Bottom */}
          <Box
            sx={{
              mt: 2,
              display: "flex",
              flexDirection: { xs: "column", md: "row" },
              gap: 3,
            }}
          >
            <Box
              sx={{
                backgroundColor: "#FFFFFF",
                borderRadius: "15px",
                width: { xs: "100%", md: "60%" },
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
                  <Typography sx={{ fontWeight: 700 }}>Terminals</Typography>
                  <Typography sx={{ opacity: 0.8 }}>
                    Zlatitrap, Bulgaria Chataldja, Turkey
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
                  <Typography sx={{ fontWeight: 700 }}>
                    Rail Freight License
                  </Typography>
                  <Typography sx={{ opacity: 0.8 }}>
                    Fully licensed for freight transportation across Bulgaria
                    and Serbia.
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
                  <Typography sx={{ fontWeight: 700 }}>
                    Passenger Rail License
                  </Typography>
                  <Typography sx={{ opacity: 0.8 }}>
                    The first private rail company licensed for passenger
                    transport in Bulgaria.
                  </Typography>
                </Box>
              </Box>
            </Box>
            {/* Contact & Picture */}
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: 2,
                width: { xs: "100%", md: "50%" },
              }}
            >
              <Button
                variant="contained"
                sx={{
                  backgroundColor: "#2962FF",
                  fontWeight: 700,
                  borderRadius: "15px",
                  width: { xs: "100%", md: "100%" },
                }}
              >
                Contact Us
              </Button>
              <Box
                component="img"
                src={railTransport.src}
                alt="Rail Transport"
                sx={{ width: "100%", borderRadius: "15px" }}
              ></Box>
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

export default RailTransport1;
