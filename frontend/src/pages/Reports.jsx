import {
  Box,
  Typography,
  Paper,
  Grid,
  Button,
} from "@mui/material";

import PictureAsPdfIcon from "@mui/icons-material/PictureAsPdf";
import TableViewIcon from "@mui/icons-material/TableView";
import DescriptionIcon from "@mui/icons-material/Description";

import api from "../services/api";

function Reports() {

  const downloadPDF = () => {
    window.open(
      `${api.defaults.baseURL}/reports/export/pdf`,
      "_blank"
    );
  };

  const downloadExcel = () => {
    window.open(
      `${api.defaults.baseURL}/reports/export/excel`,
      "_blank"
    );
  };

  const downloadCSV = () => {
    window.open(
      `${api.defaults.baseURL}/reports/export/csv`,
      "_blank"
    );
  };

  return (
    <Box
      sx={{
        p: 4,
        width: "100%",
        minHeight: "100vh",
        bgcolor: "#F4F6F9",
      }}
    >
      <Typography
        variant="h4"
        fontWeight="bold"
        mb={4}
      >
        Reporting & Analytics
      </Typography>

      <Grid container spacing={4}>

        {/* PDF Report */}
        <Grid item xs={12} md={4}>
          <Paper
            elevation={4}
            sx={{
              p: 4,
              borderRadius: 3,
              textAlign: "center",
              height: 260,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <Box>
              <PictureAsPdfIcon
                color="error"
                sx={{ fontSize: 70 }}
              />

              <Typography
                variant="h5"
                mt={2}
              >
                PDF Report
              </Typography>

              <Typography
                variant="body2"
                color="text.secondary"
                mt={1}
              >
                Download employee attrition report as PDF.
              </Typography>
            </Box>

            <Button
              variant="contained"
              color="error"
              fullWidth
              onClick={downloadPDF}
            >
              Download PDF
            </Button>
          </Paper>
        </Grid>

        {/* Excel Report */}
        <Grid item xs={12} md={4}>
          <Paper
            elevation={4}
            sx={{
              p: 4,
              borderRadius: 3,
              textAlign: "center",
              height: 260,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <Box>
              <TableViewIcon
                color="success"
                sx={{ fontSize: 70 }}
              />

              <Typography
                variant="h5"
                mt={2}
              >
                Excel Report
              </Typography>

              <Typography
                variant="body2"
                color="text.secondary"
                mt={1}
              >
                Export report in Excel format.
              </Typography>
            </Box>

            <Button
              variant="contained"
              color="success"
              fullWidth
              onClick={downloadExcel}
            >
              Download Excel
            </Button>
          </Paper>
        </Grid>

        {/* CSV Report */}
        <Grid item xs={12} md={4}>
          <Paper
            elevation={4}
            sx={{
              p: 4,
              borderRadius: 3,
              textAlign: "center",
              height: 260,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <Box>
              <DescriptionIcon
                color="primary"
                sx={{ fontSize: 70 }}
              />

              <Typography
                variant="h5"
                mt={2}
              >
                CSV Report
              </Typography>

              <Typography
                variant="body2"
                color="text.secondary"
                mt={1}
              >
                Export report in CSV format.
              </Typography>
            </Box>

            <Button
              variant="contained"
              fullWidth
              onClick={downloadCSV}
            >
              Download CSV
            </Button>
          </Paper>
        </Grid>

      </Grid>
    </Box>
  );
}

export default Reports;