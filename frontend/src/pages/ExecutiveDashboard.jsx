import { useEffect, useState } from "react";
import api from "../services/api";

import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  Paper,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
} from "@mui/material";

function ExecutiveDashboard() {

  const [summary, setSummary] = useState({
    total_predictions: 0,
    high_risk: 0,
    model_accuracy: 0,
    recent_predictions: [],
  });

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      const res = await api.get("/dashboard/summary");
      setSummary(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <Box p={3}>

      <Typography
        variant="h4"
        fontWeight="bold"
        mb={3}
      >
        Executive Dashboard
      </Typography>

      <Grid container spacing={3} mb={4}>

        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="h6">
                Total Predictions
              </Typography>

              <Typography
                variant="h3"
                color="primary"
              >
                {summary.total_predictions}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>

              <Typography variant="h6">
                High Risk Employees
              </Typography>

              <Typography
                variant="h3"
                color="error"
              >
                {summary.high_risk}
              </Typography>

            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>

              <Typography variant="h6">
                Best Model Accuracy
              </Typography>

              <Typography
                variant="h3"
                color="success.main"
              >
                {(summary.model_accuracy * 100).toFixed(1)}%
              </Typography>

            </CardContent>
          </Card>
        </Grid>

      </Grid>

      <Paper sx={{ p:3 }}>

        <Typography
          variant="h5"
          mb={2}
          fontWeight="bold"
        >
          Recent Predictions
        </Typography>

        <Table>

          <TableHead>

            <TableRow>

              <TableCell><b>ID</b></TableCell>

              <TableCell><b>Name</b></TableCell>

              <TableCell><b>Prediction</b></TableCell>

              <TableCell><b>Probability</b></TableCell>

            </TableRow>

          </TableHead>

          <TableBody>

            {summary.recent_predictions.map((row) => (

              <TableRow key={row.id}>

                <TableCell>{row.employee_id}</TableCell>

                <TableCell>{row.employee_name}</TableCell>

                <TableCell>{row.prediction}</TableCell>

                <TableCell>{row.probability}</TableCell>

              </TableRow>

            ))}

          </TableBody>

        </Table>

      </Paper>

    </Box>
  );
}

export default ExecutiveDashboard;