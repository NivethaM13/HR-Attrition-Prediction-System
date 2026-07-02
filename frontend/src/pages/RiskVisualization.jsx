import { useEffect, useState } from "react";
import api from "../services/api";

import {
  Box,
  Typography,
  Grid,
  Paper,
} from "@mui/material";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  LineChart,
  Line,
} from "recharts";

const COLORS = [
  "#EF4444",
  "#F59E0B",
  "#22C55E",
];

function RiskVisualization() {
  const [data, setData] = useState({
    risk_distribution: [],
    department_analysis: [],
    monthly_trend: [],
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const res = await api.get("/risk-visualization/");
      setData(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <Box
      sx={{
        width: "100%",
        minHeight: "100vh",
        backgroundColor: "#f5f7fb",
        p: 4,
      }}
    >
      <Typography
        variant="h3"
        fontWeight="bold"
        mb={5}
      >
        Risk Visualization Dashboard
      </Typography>

      <Grid container spacing={4}>

        {/* Pie Chart */}

        <Grid item xs={12} md={6} lg={4}>
          <Paper
            elevation={5}
            sx={{
              p: 3,
              borderRadius: 4,
              height: 500,
            }}
          >
            <Typography
              variant="h5"
              align="center"
              fontWeight="bold"
              mb={3}
            >
              Risk Distribution
            </Typography>

            <ResponsiveContainer
              width="100%"
              height="90%"
            >
              <PieChart>
                <Pie
                  data={data.risk_distribution}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="45%"
                  outerRadius={130}
                  label
                >
                  {data.risk_distribution.map(
                    (entry, index) => (
                      <Cell
                        key={index}
                        fill={
                          COLORS[index % COLORS.length]
                        }
                      />
                    )
                  )}
                </Pie>

                <Tooltip />

                <Legend verticalAlign="bottom" />
              </PieChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>

        {/* Bar Chart */}

        <Grid item xs={12} md={6} lg={4}>
          <Paper
            elevation={5}
            sx={{
              p: 3,
              borderRadius: 4,
              height: 500,
            }}
          >
            <Typography
              variant="h5"
              align="center"
              fontWeight="bold"
              mb={3}
            >
              Department Analytics
            </Typography>

            <ResponsiveContainer
              width="100%"
              height="90%"
            >
              <BarChart
                data={data.department_analysis}
              >
                <CartesianGrid strokeDasharray="3 3" />

                <XAxis dataKey="department" />

                <YAxis />

                <Tooltip />

                <Legend />

                <Bar
                  dataKey="high_risk"
                  fill="#1976D2"
                  radius={[8, 8, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>

        {/* Line Chart */}

        <Grid item xs={12} lg={4}>
          <Paper
            elevation={5}
            sx={{
              p: 3,
              borderRadius: 4,
              height: 500,
            }}
          >
            <Typography
              variant="h5"
              align="center"
              fontWeight="bold"
              mb={3}
            >
              Monthly Risk Trend
            </Typography>

            <ResponsiveContainer
              width="100%"
              height="90%"
            >
              <LineChart
                data={data.monthly_trend}
              >
                <CartesianGrid strokeDasharray="3 3" />

                <XAxis dataKey="month" />

                <YAxis />

                <Tooltip />

                <Legend />

                <Line
                  type="monotone"
                  dataKey="risk"
                  stroke="#16A34A"
                  strokeWidth={4}
                />
              </LineChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>

      </Grid>
    </Box>
  );
}

export default RiskVisualization;