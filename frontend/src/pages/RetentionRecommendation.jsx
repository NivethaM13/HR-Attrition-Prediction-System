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

import PsychologyAltIcon from "@mui/icons-material/PsychologyAlt";

function RetentionRecommendation() {

  const [employeeId, setEmployeeId] = useState("");
  const [employeeName, setEmployeeName] = useState("");
  const [riskCategory, setRiskCategory] = useState("");

  const [history, setHistory] = useState([]);

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    try {
      const res = await api.get(
        "/retention-recommendation/history"
      );

      setHistory(res.data);

    } catch (err) {
      console.log(err);
    }
  };

  const generateRecommendation = async () => {

    await api.post(
      "/retention-recommendation/generate",
      null,
      {
        params: {
          employee_id: employeeId,
          employee_name: employeeName,
          risk_category: riskCategory,
        },
      }
    );

    setEmployeeId("");
    setEmployeeName("");
    setRiskCategory("");

    loadHistory();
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
        Retention Recommendation Engine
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

          <Grid size={{ xs: 12, md: 4 }}>
            <TextField
              fullWidth
              label="Employee ID"
              value={employeeId}
              onChange={(e) =>
                setEmployeeId(e.target.value)
              }
            />
          </Grid>

          <Grid size={{ xs: 12, md: 4 }}>
            <TextField
              fullWidth
              label="Employee Name"
              value={employeeName}
              onChange={(e) =>
                setEmployeeName(e.target.value)
              }
            />
          </Grid>

          <Grid size={{ xs: 12, md: 4 }}>
            <TextField
              fullWidth
              label="Risk Category"
              placeholder="High / Medium / Low"
              value={riskCategory}
              onChange={(e) =>
                setRiskCategory(e.target.value)
              }
            />
          </Grid>

          <Grid size={{ xs: 12 }}>
            <Button
              variant="contained"
              startIcon={<PsychologyAltIcon />}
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

                <TableCell><b>ID</b></TableCell>

                <TableCell><b>Name</b></TableCell>

                <TableCell><b>Risk</b></TableCell>

                <TableCell><b>Recommendation</b></TableCell>

              </TableRow>

            </TableHead>

            <TableBody>

              {history.map((row) => (

                <TableRow key={row.id}>

                  <TableCell>
                    {row.employee_id}
                  </TableCell>

                  <TableCell>
                    {row.employee_name}
                  </TableCell>

                  <TableCell>

                    <Chip
                      label={row.risk_category}
                      color={
                        row.risk_category === "High"
                          ? "error"
                          : row.risk_category === "Medium"
                          ? "warning"
                          : "success"
                      }
                    />

                  </TableCell>

                  <TableCell>
                    {row.recommendation}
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

export default RetentionRecommendation;