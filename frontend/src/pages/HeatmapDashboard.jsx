import { useEffect, useState } from "react";
import api from "../services/api";

import {
  Box,
  Typography,
  Grid,
  Paper,
} from "@mui/material";

function HeatmapDashboard() {
  const [data, setData] = useState({
    employee_heatmap: [],
    department_heatmap: [],
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const res = await api.get("/heatmap/");
      setData(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const getColor = (risk) => {
    if (risk >= 80) return "#ef4444";
    if (risk >= 60) return "#f59e0b";
    if (risk >= 40) return "#eab308";
    return "#22c55e";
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
        Employee & Department Heatmaps
      </Typography>

      <Grid container spacing={4}>

        {/* Employee Heatmap */}

        <Grid size={{ xs: 12, md: 6 }}>
          <Paper
            elevation={5}
            sx={{
              p: 3,
              borderRadius: 3,
            }}
          >
            <Typography
              variant="h5"
              mb={3}
              fontWeight="bold"
            >
              Employee Risk Heatmap
            </Typography>

            <Grid container spacing={2}>
              {data.employee_heatmap.map((emp) => (
                <Grid
                  size={{ xs: 6, sm: 4 }}
                  key={emp.employee}
                >
                  <Paper
                    sx={{
                      p: 2,
                      textAlign: "center",
                      bgcolor: getColor(emp.risk),
                      color: "#fff",
                      borderRadius: 2,
                    }}
                  >
                    <Typography fontWeight="bold">
                      {emp.employee}
                    </Typography>

                    <Typography variant="h6">
                      {emp.risk}%
                    </Typography>
                  </Paper>
                </Grid>
              ))}
            </Grid>

          </Paper>
        </Grid>

        {/* Department Heatmap */}

        <Grid size={{ xs: 12, md: 6 }}>
          <Paper
            elevation={5}
            sx={{
              p: 3,
              borderRadius: 3,
            }}
          >
            <Typography
              variant="h5"
              mb={3}
              fontWeight="bold"
            >
              Department Risk Heatmap
            </Typography>

            <Grid container spacing={2}>
              {data.department_heatmap.map((dept) => (
                <Grid
                  size={{ xs: 6 }}
                  key={dept.department}
                >
                  <Paper
                    sx={{
                      p: 2,
                      textAlign: "center",
                      bgcolor: getColor(dept.risk),
                      color: "#fff",
                      borderRadius: 2,
                    }}
                  >
                    <Typography fontWeight="bold">
                      {dept.department}
                    </Typography>

                    <Typography variant="h6">
                      {dept.risk}%
                    </Typography>
                  </Paper>
                </Grid>
              ))}
            </Grid>

          </Paper>
        </Grid>

      </Grid>
    </Box>
  );
}

export default HeatmapDashboard;