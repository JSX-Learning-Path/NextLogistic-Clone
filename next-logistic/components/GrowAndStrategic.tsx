import FinancialResultsChart from "../components/charts/FinancialResults";
import { Box, Typography, Divider } from "@mui/material";

const transportData = [
  {
    value: "11,060",
    type: "Import",
    percentage: "13,1%",
    color: "bg-blue-600",
  },
  {
    value: "25,564",
    type: "Export",
    percentage: "30,3%",
    color: "bg-black",
  },
  {
    value: "47,803",
    type: "Internal",
    percentage: "56,6%",
    color: "bg-gray-400",
  },
];

function GrowAndStrategic() {
  return (
    <Box sx={{ minHeight: "100vh" }}>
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
        {/*  Left Side*/}
        <Box sx={{ width: { xs: "100%", md: "50%" }, p: { xs: 2, md: 5 } }}>
          <Typography
            sx={{
              textTransform: "uppercase",
              fontWeight: "bold",
              color: "#265DFB",
              fontSize: "15px",
            }}
          >
            Growth and key directions
          </Typography>
          <Divider sx={{ borderColor: "#265DFB", borderWidth: "1px", width: "31px"  ,mt:1}} />
        </Box>
      </Box>
    </Box>
  );
}

export default GrowAndStrategic;
