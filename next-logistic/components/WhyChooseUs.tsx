import { Box, Typography, Divider } from "@mui/material";
import WorkIcon from "@mui/icons-material/Work";
import QueryStatsIcon from "@mui/icons-material/QueryStats";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import SpeedIcon from "@mui/icons-material/Speed";
import RocketLaunchIcon from "@mui/icons-material/RocketLaunch";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import SchoolIcon from "@mui/icons-material/School";
import DirectionsBoatFilledIcon from "@mui/icons-material/DirectionsBoatFilled";
import phoneGirl from "../public/whyChooseUs/phone-girl.png";
import vsCode from "../public/whyChooseUs/vs-code.png";
import meeting from "../public/whyChooseUs/meeting.png";
import greenLogistic from "../public/whyChooseUs/green-road.png";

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
          alignItems: "stretch",
          mx: "auto",
          px: 5,
          display: "flex",
          marginTop: 20,
          gap: 5,
      
        }}
      >
        {/* Left Side */}
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            height: "100%",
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
        <Box
          sx={{
            width: { xs: "100%", md: "50%" },
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
            gap: 1,
          }}
        >
          <Box
            sx={{
              position: "relative",
              borderRadius: "5px",
              overflow: "hidden",
              cursor: "pointer",
              height: 300,
              "&:hover > img": {
                transform: "scale(1.05)",
              },
              "&:hover .hover-content": {
                opacity: 1,
                transform: "translateY(0)",
                transition: "all 0.3s ease",
              },
            }}
          >
            <Box
              component="img"
              src={phoneGirl.src}
              alt="Why Choose Us"
              sx={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                transition: "transform 0.3s ease-in-out",
              }}
            ></Box>
            <Box
              sx={{
                position: "absolute",
                top: "30px",
                left: "30px",
              }}
            >
              <TrendingUpIcon
                sx={{
                  fontSize: "40px",
                  color: "#FFFFFF",
                  backgroundColor: "#0B1B3D",
                  borderRadius: "50%",
                  p: 1,
                }}
              />
            </Box>
            <Typography
              variant="h5"
              sx={{
                fontWeight: 700,
                position: "absolute",
                bottom: "150px",
                left: "30px",
                color: "#FFFFFF",
              }}
            >
              CAREERS
            </Typography>
            <Typography
              sx={{
                position: "absolute",
                bottom: "60px",
                left: "30px",
                color: "#FFFFFF",
              }}
            >
              We Create an enritonment where everyone has chance to develop
              their potential
            </Typography>
            <Box
              className="hover-content"
              component="a"
              href="/careers"
              sx={{
                position: "absolute",
                left: 30,
                bottom: 30,
                color: "#FFFFFF",
                fontWeight: 700,
                opacity: 0,
                transform: "translateY(15px)",
                transition: "all 0.3s ease",
                textDecoration: "none",
              }}
            >
              Read More
            </Box>
          </Box>
          <Box
            sx={{
              position: "relative",
              borderRadius: "5px",
              overflow: "hidden",
              cursor: "pointer",
              height: 300,
              "&:hover > img": {
                transform: "scale(1.05)",
              },
              "&:hover .hover-content": {
                opacity: 1,
                transform: "translateY(0)",
                transition: "all 0.3s ease",
              },
            }}
          >
            <Box
              component="img"
              src={vsCode.src}
              alt="Why Choose Us"
              sx={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                transition: "transform 0.3s ease-in-out",
              }}
            ></Box>
            <Box
              sx={{
                position: "absolute",
                inset: 0,
              }}
            ></Box>
            <Box
              sx={{
                position: "absolute",
                top: "30px",
                left: "30px",
              }}
            >
              <RocketLaunchIcon
                sx={{
                  fontSize: "40px",
                  color: "#FFFFFF",
                  backgroundColor: "#0B1B3D",
                  borderRadius: "50%",
                  p: 1,
                }}
              />
            </Box>
            <Typography
              variant="h5"
              sx={{
                fontWeight: 700,
                position: "absolute",
                bottom: "150px",
                left: "30px",
                color: "#FFFFFF",
                textTransform: "uppercase",
              }}
            >
              Technology
            </Typography>
            <Typography
              sx={{
                position: "absolute",
                bottom: "60px",
                left: "30px",
                color: "#FFFFFF",
              }}
            >
              We adopt the latest technology to optimise our logistic services
            </Typography>
            <Box
              className="hover-content"
              component="a"
              href="/technology"
              sx={{
                position: "absolute",
                left: 30,
                bottom: 30,
                color: "#FFFFFF",
                fontWeight: 700,
                opacity: 0,
                transform: "translateY(15px)",
                transition: "all 0.3s ease",
                textDecoration: "none",
              }}
            >
              Read More
            </Box>
          </Box>
          <Box
            sx={{
              position: "relative",
              borderRadius: "5px",
              overflow: "hidden",
              cursor: "pointer",
              height: 300,
              "&:hover > img": {
                transform: "scale(1.05)",
              },
              "&:hover .hover-content": {
                opacity: 1,
                transform: "translateY(0)",
                transition: "all 0.3s ease",
              },
            }}
          >
            <Box
              component="img"
              src={greenLogistic.src}
              alt="Why Choose Us"
              sx={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                transition: "transform 0.3s ease-in-out",
              }}
            ></Box>
            <Box
              sx={{
                position: "absolute",
                top: "30px",
                left: "30px",
              }}
            >
              <DirectionsBoatFilledIcon
                sx={{
                  fontSize: "40px",
                  color: "#FFFFFF",
                  backgroundColor: "#0B1B3D",
                  borderRadius: "50%",
                  p: 1,
                }}
              />
            </Box>
            <Typography
              variant="h5"
              sx={{
                fontWeight: 700,
                position: "absolute",
                bottom: "150px",
                left: "30px",
                color: "#FFFFFF",
                textTransform: "uppercase",
              }}
            >
              Green Logistic
            </Typography>
            <Typography
              sx={{
                position: "absolute",
                bottom: "60px",
                left: "30px",
                color: "#FFFFFF",
              }}
            >
              We are committed to sustainable logistics, using environmentally
              clean methods
            </Typography>
            <Box
              className="hover-content"
              component="a"
              href="/greenLogistics"
              sx={{
                position: "absolute",
                left: 30,
                bottom: 30,
                color: "#FFFFFF",
                fontWeight: 700,
                opacity: 0,
                transform: "translateY(15px)",
                transition: "all 0.3s ease",
                textDecoration: "none",
              }}
            >
              Read More
            </Box>
          </Box>
          <Box
            sx={{
              position: "relative",
              borderRadius: "5px",
              overflow: "hidden",
              cursor: "pointer",
              height: 300,
              "&:hover > img": {
                transform: "scale(1.05)",
              },
              "&:hover .hover-content": {
                opacity: 1,
                transform: "translateY(0)",
                transition: "all 0.3s ease",
              },
            }}
          >
            <Box
              component="img"
              src={meeting.src}
              alt="Why Choose Us"
              sx={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                transition: "transform 0.3s ease-in-out",
              }}
            ></Box>
            <Box
              sx={{
                position: "absolute",
                top: "30px",
                left: "30px",
              }}
            >
              <SchoolIcon
                sx={{
                  fontSize: "40px",
                  color: "#FFFFFF",
                  backgroundColor: "#0B1B3D",
                  borderRadius: "50%",
                  p: 1,
                }}
              />
            </Box>
            <Typography
              variant="h5"
              sx={{
                fontWeight: 700,
                position: "absolute",
                bottom: "150px",
                left: "30px",
                color: "#FFFFFF",
                textTransform: "uppercase",
              }}
            >
              Academy
            </Typography>
            <Typography
              sx={{
                position: "absolute",
                bottom: "60px",
                left: "30px",
                color: "#FFFFFF",
              }}
            >
              We Create an enritonment where everyone has chance to develop
              their potential
            </Typography>
            <Box
              className="hover-content"
              component="a"
              href="/academy"
              sx={{
                position: "absolute",
                left: 30,
                bottom: 30,
                color: "#FFFFFF",
                fontWeight: 700,
                opacity: 0,
                transform: "translateY(15px)",
                transition: "all 0.3s ease",
                textDecoration: "none",
              }}
            >
              Read More
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
export default WhyChooseUs;
