import { useEffect, useState } from "react";
import api from "../services/api";

import {
  Box,
  Typography,
  Paper,
  Button,
  Grid,
  Card,
  CardContent,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
} from "@mui/material";

import SearchIcon from "@mui/icons-material/Search";

function OutlierDetection() {

  const [logs, setLogs] = useState([]);

  const loadLogs = async () => {
    try {
      const res = await api.get("/outlier-detection/logs");
      setLogs(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    loadLogs();
  }, []);

  const detect = async (method) => {

    await api.post(
      "/outlier-detection/detect",
      null,
      {
        params: {
          file_name: "employee_attrition.csv",
          method,
        },
      }
    );

    loadLogs();
  };

  return (
    <Box p={3}>

      <Typography
        variant="h4"
        fontWeight="bold"
        mb={3}
      >
        Outlier Detection
      </Typography>

      <Grid container spacing={3} mb={3}>

        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>

              <Typography variant="h6">
                IQR Detection
              </Typography>

              <Button
                fullWidth
                variant="contained"
                sx={{ mt:2 }}
                startIcon={<SearchIcon />}
                onClick={() => detect("IQR")}
              >
                Detect using IQR
              </Button>

            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>

              <Typography variant="h6">
                Z-Score Detection
              </Typography>

              <Button
                fullWidth
                color="success"
                variant="contained"
                sx={{ mt:2 }}
                startIcon={<SearchIcon />}
                onClick={() => detect("Z-Score")}
              >
                Detect using Z-Score
              </Button>

            </CardContent>
          </Card>
        </Grid>

      </Grid>

      <Paper sx={{ p:3 }}>

        <Typography
          variant="h5"
          fontWeight="bold"
          mb={2}
        >
          Outlier Detection History
        </Typography>

        <TableContainer>

          <Table>

            <TableHead>

              <TableRow>

                <TableCell><b>File</b></TableCell>
                <TableCell><b>Method</b></TableCell>
                <TableCell><b>Outliers</b></TableCell>
                <TableCell><b>Records</b></TableCell>
                <TableCell><b>Status</b></TableCell>

              </TableRow>

            </TableHead>

            <TableBody>

              {logs.map((row) => (

                <TableRow key={row.id}>

                  <TableCell>{row.file_name}</TableCell>

                  <TableCell>{row.detection_method}</TableCell>

                  <TableCell>{row.outliers_found}</TableCell>

                  <TableCell>{row.records_processed}</TableCell>

                  <TableCell>
                    <Chip
                      label={row.status}
                      color="success"
                    />
                  </TableCell>

                </TableRow>

              ))}

            </TableBody>

          </Table>

        </TableContainer>

      </Paper>

    </Box>
  );
}

export default OutlierDetection;