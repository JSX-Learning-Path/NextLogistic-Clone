import {
  Box,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Typography,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { questionsAboutTheProcess } from "../data/questionsAboutTheProcess";
import Image from "next/image";

import deskLaptops from "../public/career/deskLaptops.png";
import officeHall from "../public/career/officeHall.png";
import nextOffice from "../public/career/nextOffice.png";
import nextColors from "../public/career/nextColors.png";
import togetherHall from "../public/career/togetherHall.png";
import nextDesk from "../public/career/nextDesk.png";

function QuestionsAboutTheProcess() {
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
          mt: { xs: 5, md: "10rem" },
          px: { xs: 2, md: "2rem" },
          boxSizing: "border-box",
        }}
      >
        {/* Heading */}
        <Typography
          variant="h6"
          sx={{
            mb: 4,
            fontWeight: 700,
            fontSize: { xs: "16px", md: "30px" },
          }}
        >
          Questions and answers
          <Box component="span" sx={{ color: "#2962FF", ml: 1 }}>
            about the application process
          </Box>
        </Typography>

        {/* Questions */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              md: "repeat(2, minmax(0, 1fr))",
            },
            gap: 2,
            alignItems: "start",
          }}
        >
          {questionsAboutTheProcess.map(({ id, question, answer }) => (
            <Accordion
              key={id}
              disableGutters
              sx={{
                border: "1px solid #E2E8F0",
                borderRadius: "16px !important",
                boxShadow: "none",
                overflow: "hidden",
                m: 0,
                "&:before": {
                  display: "none",
                },
                "&.Mui-expanded": {
                  margin: 0,
                },
              }}
            >
              <AccordionSummary
                expandIcon={<ExpandMoreIcon sx={{ color: "#2962FF" }} />}
                sx={{
                  minHeight: "52px",
                  px: 2,
                  "&.Mui-expanded": {
                    minHeight: "52px",
                  },
                  "& .MuiAccordionSummary-content": {
                    my: 1.5,
                  },
                  "& .MuiAccordionSummary-content.Mui-expanded": {
                    my: 1.5,
                  },
                }}
              >
                <Typography
                  sx={{
                    fontSize: "14px",
                    fontWeight: 500,
                    color: "#172440",
                  }}
                >
                  {question}
                </Typography>
              </AccordionSummary>

              <AccordionDetails
                sx={{
                  px: 2,
                  pt: 0,
                  pb: 2,
                }}
              >
                <Typography
                  sx={{
                    fontSize: "14px",
                    lineHeight: 1.6,
                    color: "#475569",
                  }}
                >
                  {answer}
                </Typography>
              </AccordionDetails>
            </Accordion>
          ))}
        </Box>

        {/* Office Gallery */}

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(2, minmax(0, 1fr))",
              md: "repeat(4, minmax(0, 1fr))",
            },
            gridTemplateRows: {
              md: "290px 290px",
            },
            gap: 2,
            mt: 4,
          }}
        >
          <Box>
            <Image
              src={nextOffice}
              alt="Next office"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                borderRadius: "16px",
              }}
            />
          </Box>

          <Box>
            <Image
              src={deskLaptops}
              alt="Desk with laptops"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                borderRadius: "16px",
              }}
            />
          </Box>

          <Box sx={{ gridColumn: { md: "span 2" } }}>
            <Image
              src={nextColors}
              alt="Next colors"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                borderRadius: "16px",
              }}
            />
          </Box>
          <Box sx={{ gridColumn: { md: "span 2" } }}>
            <Image
              src={officeHall}
              alt="Office hall"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                borderRadius: "16px",
              }}
            />
          </Box>
          <Box>
            <Image
              src={nextDesk}
              alt="Next desk"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                borderRadius: "16px",
              }}
            />
          </Box>
          <Box>
            <Image
              src={togetherHall}
              alt="Together hall"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                borderRadius: "16px",
              }}
            />
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

export default QuestionsAboutTheProcess;
