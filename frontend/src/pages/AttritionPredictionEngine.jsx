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
  TextField,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
} from "@mui/material";

import PsychologyIcon from "@mui/icons-material/Psychology";

function AttritionPredictionEngine() {

  const [employeeId, setEmployeeId] = useState("");
  const [employeeName, setEmployeeName] = useState("");
  const [logs, setLogs] = useState([]);

  const loadLogs = async () => {
    try {
      const res = await api.get("/attrition-engine/logs");
      setLogs(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    loadLogs();
  }, []);

  const predict = async () => {

    await api.post(
      "/attrition-engine/predict",
      null,
      {
        params: {
          employee_id: employeeId,
          employee_name: employeeName,
        },
      }
    );

    setEmployeeId("");
    setEmployeeName("");

    loadLogs();
  };

  return (
    <Box p={3}>

      <Typography
        variant="h4"
        fontWeight="bold"
        mb={3}
      >
        Attrition Prediction Engine
      </Typography>

      <Grid container spacing={3} mb={3}>

        <Grid item xs={12} md={4}>
          <TextField
            fullWidth
            label="Employee ID"
            value={employeeId}
            onChange={(e) =>
              setEmployeeId(e.target.value)
            }
          />
        </Grid>

        <Grid item xs={12} md={4}>
          <TextField
            fullWidth
            label="Employee Name"
            value={employeeName}
            onChange={(e) =>
              setEmployeeName(e.target.value)
            }
          />
        </Grid>

        <Grid item xs={12} md={4}>
          <Button
            fullWidth
            variant="contained"
            sx={{ height:56 }}
            startIcon={<PsychologyIcon />}
            onClick={predict}
          >
            Predict
          </Button>
        </Grid>

      </Grid>

      <Paper sx={{ p:3 }}>

        <Typography
          variant="h5"
          fontWeight="bold"
          mb={2}
        >
          Prediction History
        </Typography>

        <TableContainer>

          <Table>

            <TableHead>

              <TableRow>

                <TableCell><b>ID</b></TableCell>

                <TableCell><b>Name</b></TableCell>

                <TableCell><b>Prediction</b></TableCell>

                <TableCell><b>Probability</b></TableCell>

                <TableCell><b>Risk Level</b></TableCell>

              </TableRow>

            </TableHead>

            <TableBody>

              {logs.map((row) => (

                <TableRow key={row.id}>

                  <TableCell>{row.employee_id}</TableCell>

                  <TableCell>{row.employee_name}</TableCell>

                  <TableCell>{row.prediction}</TableCell>

                  <TableCell>{row.probability}</TableCell>

                  <TableCell>

                    <Chip
                      label={row.risk_level}
                      color={
                        row.risk_level === "High"
                          ? "error"
                          : row.risk_level === "Medium"
                          ? "warning"
                          : "success"
                      }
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

export default AttritionPredictionEngine;