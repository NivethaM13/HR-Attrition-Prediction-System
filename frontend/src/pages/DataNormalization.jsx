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

import TuneIcon from "@mui/icons-material/Tune";

function DataNormalization() {
  const [logs, setLogs] = useState([]);

  const loadLogs = async () => {
    try {
      const res = await api.get("/data-normalization/logs");
      setLogs(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    loadLogs();
  }, []);

  const normalize = async (method) => {
    await api.post(
      "/data-normalization/normalize",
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
        Data Normalization
      </Typography>

      <Grid container spacing={3} mb={3}>

        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>

              <Typography variant="h6">
                Min-Max Scaling
              </Typography>

              <Button
                fullWidth
                variant="contained"
                sx={{ mt:2 }}
                startIcon={<TuneIcon />}
                onClick={() => normalize("Min-Max")}
              >
                Run Min-Max
              </Button>

            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>

              <Typography variant="h6">
                Z-Score Normalization
              </Typography>

              <Button
                fullWidth
                color="success"
                variant="contained"
                sx={{ mt:2 }}
                startIcon={<TuneIcon />}
                onClick={() => normalize("Z-Score")}
              >
                Run Z-Score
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
          Normalization History
        </Typography>

        <TableContainer>

          <Table>

            <TableHead>
              <TableRow>

                <TableCell><b>File</b></TableCell>

                <TableCell><b>Method</b></TableCell>

                <TableCell><b>Records</b></TableCell>

                <TableCell><b>Status</b></TableCell>

              </TableRow>
            </TableHead>

            <TableBody>

              {logs.map((row) => (

                <TableRow key={row.id}>

                  <TableCell>{row.file_name}</TableCell>

                  <TableCell>{row.normalization_method}</TableCell>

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

export default DataNormalization;