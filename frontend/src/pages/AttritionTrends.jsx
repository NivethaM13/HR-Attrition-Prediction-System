import { useEffect, useState } from "react";
import api from "../services/api";

import {
  Box,
  Grid,
  Paper,
  Typography,
} from "@mui/material";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
} from "recharts";

function AttritionTrends() {

  const [data, setData] = useState({
    monthly_trends: [],
    department_trends: [],
    summary: {},
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const res = await api.get("/attrition-trends/");
      setData(res.data);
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
        Attrition Trends Analysis
      </Typography>

      {/* Summary Cards */}

      <Grid container spacing={3} mb={4}>

        <Grid size={{ xs: 12, md: 4 }}>
          <Paper
            elevation={4}
            sx={{
              p: 3,
              borderRadius: 3,
            }}
          >
            <Typography variant="h6">
              Total Attrition
            </Typography>

            <Typography
              variant="h3"
              color="primary"
              fontWeight="bold"
            >
              {data.summary.total_attrition}
            </Typography>
          </Paper>
        </Grid>

        <Grid size={{ xs: 12, md: 4 }}>
          <Paper
            elevation={4}
            sx={{
              p: 3,
              borderRadius: 3,
            }}
          >
            <Typography variant="h6">
              Highest Month
            </Typography>

            <Typography
              variant="h4"
              color="error"
              fontWeight="bold"
            >
              {data.summary.highest_month}
            </Typography>
          </Paper>
        </Grid>

        <Grid size={{ xs: 12, md: 4 }}>
          <Paper
            elevation={4}
            sx={{
              p: 3,
              borderRadius: 3,
            }}
          >
            <Typography variant="h6">
              Highest Department
            </Typography>

            <Typography
              variant="h4"
              color="success.main"
              fontWeight="bold"
            >
              {data.summary.highest_department}
            </Typography>
          </Paper>
        </Grid>

      </Grid>

      {/* Charts */}

      <Grid container spacing={4}>

        {/* Monthly Trend */}

        <Grid size={{ xs: 12 }}>
          <Paper
            elevation={5}
            sx={{
              p: 3,
              borderRadius: 3,
              height: 450,
            }}
          >
            <Typography
              variant="h5"
              mb={3}
              fontWeight="bold"
            >
              Monthly Attrition Trend
            </Typography>

            <ResponsiveContainer
              width="100%"
              height="90%"
            >
              <LineChart
                data={data.monthly_trends}
              >
                <CartesianGrid strokeDasharray="3 3" />

                <XAxis dataKey="month" />

                <YAxis />

                <Tooltip />

                <Legend />

                <Line
                  type="monotone"
                  dataKey="attrition"
                  stroke="#1976D2"
                  strokeWidth={4}
                />
              </LineChart>
            </ResponsiveContainer>

          </Paper>
        </Grid>

        {/* Department Trend */}

        <Grid size={{ xs: 12 }}>
          <Paper
            elevation={5}
            sx={{
              p: 3,
              borderRadius: 3,
              height: 450,
            }}
          >
            <Typography
              variant="h5"
              mb={3}
              fontWeight="bold"
            >
              Department-wise Attrition
            </Typography>

            <ResponsiveContainer
              width="100%"
              height="90%"
            >
              <BarChart
                data={data.department_trends}
              >
                <CartesianGrid strokeDasharray="3 3" />

                <XAxis dataKey="department" />

                <YAxis />

                <Tooltip />

                <Legend />

                <Bar
                  dataKey="attrition"
                  fill="#16A34A"
                  radius={[8, 8, 0, 0]}
                />

              </BarChart>

            </ResponsiveContainer>

          </Paper>
        </Grid>

      </Grid>

    </Box>
  );
}

export default AttritionTrends;