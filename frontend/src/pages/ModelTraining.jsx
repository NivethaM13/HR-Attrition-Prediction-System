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

import SmartToyIcon from "@mui/icons-material/SmartToy";

function ModelTraining() {

  const [logs, setLogs] = useState([]);

  const loadLogs = async () => {
    try {
      const res = await api.get("/model-training/logs");
      setLogs(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    loadLogs();
  }, []);

  const trainModel = async () => {

    await api.post(
      "/model-training/train",
      null,
      {
        params: {
          dataset_name: "employee_attrition.csv",
          algorithm: "Random Forest",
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
        ML Model Training
      </Typography>

      <Grid container spacing={3} mb={3}>

        <Grid item xs={12} md={4}>
          <Card>

            <CardContent>

              <Typography variant="h6">
                Train ML Model
              </Typography>

              <Button
                fullWidth
                sx={{ mt:2 }}
                variant="contained"
                startIcon={<SmartToyIcon />}
                onClick={trainModel}
              >
                Train Model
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
          Training History
        </Typography>

        <TableContainer>

          <Table>

            <TableHead>

              <TableRow>

                <TableCell><b>Dataset</b></TableCell>
                <TableCell><b>Algorithm</b></TableCell>
                <TableCell><b>Features</b></TableCell>
                <TableCell><b>Accuracy</b></TableCell>
                <TableCell><b>Status</b></TableCell>

              </TableRow>

            </TableHead>

            <TableBody>

              {logs.map((row) => (

                <TableRow key={row.id}>

                  <TableCell>{row.dataset_name}</TableCell>

                  <TableCell>{row.algorithm}</TableCell>

                  <TableCell>{row.feature_count}</TableCell>

                  <TableCell>
                    {(row.accuracy * 100).toFixed(2)}%
                  </TableCell>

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

export default ModelTraining;