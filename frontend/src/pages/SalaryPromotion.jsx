import { useEffect, useState } from "react";
import api from "../services/api";

import {
  Box,
  Typography,
  Grid,
  Paper,
  TextField,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
} from "@mui/material";

import PaidIcon from "@mui/icons-material/Paid";

function SalaryPromotion() {
  const [employeeId, setEmployeeId] = useState("");
  const [employeeName, setEmployeeName] = useState("");
  const [currentSalary, setCurrentSalary] = useState("");
  const [riskCategory, setRiskCategory] = useState("");

  const [history, setHistory] = useState([]);

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    try {
      const res = await api.get("/salary-promotion/history");
      setHistory(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const generateRecommendation = async () => {
    try {
      await api.post(
        "/salary-promotion/generate",
        null,
        {
          params: {
            employee_id: employeeId,
            employee_name: employeeName,
            current_salary: currentSalary,
            risk_category: riskCategory,
          },
        }
      );

      setEmployeeId("");
      setEmployeeName("");
      setCurrentSalary("");
      setRiskCategory("");

      loadHistory();

    } catch (err) {
      console.log(err);
    }
  };

  return (
    <Box
      sx={{
        p: 4,
        width: "100%",
        minHeight: "100vh",
        bgcolor: "#F5F7FB",
      }}
    >
      <Typography
        variant="h4"
        fontWeight="bold"
        mb={4}
      >
        Salary & Promotion Recommendations
      </Typography>

      <Paper
        elevation={4}
        sx={{
          p: 3,
          mb: 4,
          borderRadius: 3,
        }}
      >
        <Grid container spacing={3}>

          <Grid size={{ xs: 12, md: 3 }}>
            <TextField
              fullWidth
              label="Employee ID"
              value={employeeId}
              onChange={(e) => setEmployeeId(e.target.value)}
            />
          </Grid>

          <Grid size={{ xs: 12, md: 3 }}>
            <TextField
              fullWidth
              label="Employee Name"
              value={employeeName}
              onChange={(e) => setEmployeeName(e.target.value)}
            />
          </Grid>

          <Grid size={{ xs: 12, md: 3 }}>
            <TextField
              fullWidth
              type="number"
              label="Current Salary"
              value={currentSalary}
              onChange={(e) => setCurrentSalary(e.target.value)}
            />
          </Grid>

          <Grid size={{ xs: 12, md: 3 }}>
            <TextField
              fullWidth
              label="Risk Category"
              placeholder="High / Medium / Low"
              value={riskCategory}
              onChange={(e) => setRiskCategory(e.target.value)}
            />
          </Grid>

          <Grid size={{ xs: 12 }}>
            <Button
              variant="contained"
              startIcon={<PaidIcon />}
              onClick={generateRecommendation}
            >
              Generate Recommendation
            </Button>
          </Grid>

        </Grid>
      </Paper>

      <Paper
        elevation={4}
        sx={{
          p: 3,
          borderRadius: 3,
        }}
      >
        <Typography
          variant="h5"
          fontWeight="bold"
          mb={3}
        >
          Recommendation History
        </Typography>

        <TableContainer>

          <Table>

            <TableHead>
              <TableRow>
                <TableCell><b>Employee</b></TableCell>
                <TableCell><b>Current Salary</b></TableCell>
                <TableCell><b>Suggested Salary</b></TableCell>
                <TableCell><b>Promotion</b></TableCell>
                <TableCell><b>Retention Insight</b></TableCell>
              </TableRow>
            </TableHead>

            <TableBody>

              {history.map((row) => (

                <TableRow key={row.id}>

                  <TableCell>
                    {row.employee_name}
                  </TableCell>

                  <TableCell>
                    ₹{row.current_salary}
                  </TableCell>

                  <TableCell>
                    ₹{row.suggested_salary}
                  </TableCell>

                  <TableCell>

                    <Chip
                      label={row.promotion}
                      color={
                        row.promotion === "Recommended"
                          ? "success"
                          : "warning"
                      }
                    />

                  </TableCell>

                  <TableCell>
                    {row.retention_insight}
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

export default SalaryPromotion;