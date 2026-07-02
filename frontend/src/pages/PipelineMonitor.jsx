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

import PlayArrowIcon from "@mui/icons-material/PlayArrow";

function PipelineMonitor() {

  const [logs, setLogs] = useState([]);

  const loadLogs = async () => {
    try {
      const res = await api.get("/pipeline-monitor/logs");
      setLogs(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    loadLogs();
  }, []);

  const runPipeline = async () => {

    await api.post(
      "/pipeline-monitor/run",
      null,
      {
        params: {
          pipeline_name: "HR Attrition Pipeline",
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
        Pipeline Monitoring
      </Typography>

      <Grid container spacing={3} mb={3}>

        <Grid item xs={12} md={4}>
          <Card>

            <CardContent>

              <Typography variant="h6">
                Run Complete Pipeline
              </Typography>

              <Button
                fullWidth
                sx={{ mt: 2 }}
                variant="contained"
                startIcon={<PlayArrowIcon />}
                onClick={runPipeline}
              >
                Run Pipeline
              </Button>

            </CardContent>

          </Card>
        </Grid>

      </Grid>

      <Paper sx={{ p: 3 }}>

        <Typography
          variant="h5"
          fontWeight="bold"
          mb={2}
        >
          Pipeline Execution History
        </Typography>

        <TableContainer>

          <Table>

            <TableHead>

              <TableRow>

                <TableCell><b>Pipeline</b></TableCell>

                <TableCell><b>Records</b></TableCell>

                <TableCell><b>Execution Time</b></TableCell>

                <TableCell><b>Status</b></TableCell>

              </TableRow>

            </TableHead>

            <TableBody>

              {logs.map((row) => (

                <TableRow key={row.id}>

                  <TableCell>{row.pipeline_name}</TableCell>

                  <TableCell>{row.records_processed}</TableCell>

                  <TableCell>{row.execution_time} sec</TableCell>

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

export default PipelineMonitor;