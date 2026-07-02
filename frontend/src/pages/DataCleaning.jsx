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

import CleaningServicesIcon from "@mui/icons-material/CleaningServices";

function DataCleaning() {

  const [logs, setLogs] = useState([]);

  const loadLogs = async () => {
    try {
      const res = await api.get("/data-cleaning/logs");
      setLogs(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    loadLogs();
  }, []);

  const runCleaning = async () => {

    await api.post(
      "/data-cleaning/clean",
      null,
      {
        params: {
          file_name: "employee_attrition.csv",
          total_records: 1470,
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
        Data Cleaning
      </Typography>

      <Grid container spacing={3} mb={3}>

        <Grid item xs={12} md={4}>

          <Card>

            <CardContent>

              <Typography variant="h6">
                Run Data Cleaning
              </Typography>

              <Button
                fullWidth
                variant="contained"
                sx={{ mt:2 }}
                startIcon={<CleaningServicesIcon />}
                onClick={runCleaning}
              >
                Clean Dataset
              </Button>

            </CardContent>

          </Card>

        </Grid>

      </Grid>

      <Paper sx={{ p:2 }}>

        <Typography
          variant="h5"
          mb={2}
          fontWeight="bold"
        >
          Cleaning History
        </Typography>

        <TableContainer>

          <Table>

            <TableHead>

              <TableRow>

                <TableCell><b>File</b></TableCell>

                <TableCell><b>Total</b></TableCell>

                <TableCell><b>Duplicates</b></TableCell>

                <TableCell><b>Missing Fixed</b></TableCell>

                <TableCell><b>Cleaned</b></TableCell>

                <TableCell><b>Status</b></TableCell>

              </TableRow>

            </TableHead>

            <TableBody>

              {logs.map((row) => (

                <TableRow key={row.id}>

                  <TableCell>{row.file_name}</TableCell>

                  <TableCell>{row.total_records}</TableCell>

                  <TableCell>{row.duplicates_removed}</TableCell>

                  <TableCell>{row.missing_values_fixed}</TableCell>

                  <TableCell>{row.cleaned_records}</TableCell>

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

export default DataCleaning;