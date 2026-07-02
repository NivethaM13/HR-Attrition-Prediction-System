import { useEffect, useState } from "react";
import api from "../services/api";

import {
  Box,
  Paper,
  Typography,
  Grid,
  Button,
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

import RefreshIcon from "@mui/icons-material/Refresh";
import AutorenewIcon from "@mui/icons-material/Autorenew";
import SyncIcon from "@mui/icons-material/Sync";

function DataRefresh() {

  const [logs, setLogs] = useState([]);

  const loadLogs = async () => {
    try {
      const res = await api.get("/data-refresh/logs");
      setLogs(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    loadLogs();
  }, []);

  const manualRefresh = async () => {
    await api.post("/data-refresh/manual");
    loadLogs();
  };

  const incrementalRefresh = async () => {
    await api.post("/data-refresh/incremental");
    loadLogs();
  };

  const fullRefresh = async () => {
    await api.post("/data-refresh/full");
    loadLogs();
  };

  return (
    <Box>

      <Typography
        variant="h4"
        fontWeight="bold"
        mb={3}
      >
        Data Refresh Management
      </Typography>

      <Grid container spacing={3} mb={3}>

        <Grid item xs={12} md={4}>
          <Card sx={{ borderRadius:3 }}>
            <CardContent>

              <Typography variant="h6">
                Manual Refresh
              </Typography>

              <Button
                fullWidth
                sx={{ mt:2 }}
                variant="contained"
                startIcon={<RefreshIcon />}
                onClick={manualRefresh}
              >
                Run Manual
              </Button>

            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card sx={{ borderRadius:3 }}>
            <CardContent>

              <Typography variant="h6">
                Incremental Refresh
              </Typography>

              <Button
                fullWidth
                sx={{ mt:2 }}
                color="warning"
                variant="contained"
                startIcon={<AutorenewIcon />}
                onClick={incrementalRefresh}
              >
                Run Incremental
              </Button>

            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card sx={{ borderRadius:3 }}>
            <CardContent>

              <Typography variant="h6">
                Full Refresh
              </Typography>

              <Button
                fullWidth
                sx={{ mt:2 }}
                color="success"
                variant="contained"
                startIcon={<SyncIcon />}
                onClick={fullRefresh}
              >
                Run Full
              </Button>

            </CardContent>
          </Card>
        </Grid>

      </Grid>

            <Paper
        sx={{
          p: 3,
          borderRadius: 3,
        }}
      >

        <Typography
          variant="h5"
          fontWeight="bold"
          mb={2}
        >
          Refresh Logs
        </Typography>

        <TableContainer>

          <Table>

            <TableHead>

              <TableRow>

                <TableCell><b>Refresh Type</b></TableCell>

                <TableCell><b>Status</b></TableCell>

                <TableCell><b>Records</b></TableCell>

                <TableCell><b>Remarks</b></TableCell>

                <TableCell><b>Refreshed At</b></TableCell>

              </TableRow>

            </TableHead>

            <TableBody>

              {logs.map((row) => (

                <TableRow key={row.id} hover>

                  <TableCell>
                    {row.refresh_type}
                  </TableCell>

                  <TableCell>

                    <Chip
                      label={row.status}
                      color={
                        row.status === "Success"
                          ? "success"
                          : "error"
                      }
                    />

                  </TableCell>

                  <TableCell>
                    {row.records_processed}
                  </TableCell>

                  <TableCell>
                    {row.remarks}
                  </TableCell>

                  <TableCell>
                    {new Date(
                      row.refreshed_at
                    ).toLocaleString()}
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

export default DataRefresh;