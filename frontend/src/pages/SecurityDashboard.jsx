import { useEffect, useState } from "react";
import api from "../services/api";

import {
  Box,
  Typography,
  Grid,
  Paper,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  Chip,
} from "@mui/material";

import SecurityIcon from "@mui/icons-material/Security";
import PeopleIcon from "@mui/icons-material/People";
import WarningIcon from "@mui/icons-material/Warning";
import VerifiedUserIcon from "@mui/icons-material/VerifiedUser";

function SecurityDashboard() {

  const [summary, setSummary] = useState({});
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    loadSummary();
    loadLogs();
  }, []);

  const loadSummary = async () => {
    try {
      const res = await api.get("/security/summary");
      setSummary(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const loadLogs = async () => {
    try {
      const res = await api.get("/security/audit-logs");
      setLogs(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const cards = [
    {
      title: "Audit Logs",
      value: summary.total_logs || 0,
      icon: <SecurityIcon sx={{ fontSize: 40 }} />,
      color: "#1976d2",
    },
    {
      title: "Active Users",
      value: summary.active_users || 0,
      icon: <PeopleIcon sx={{ fontSize: 40 }} />,
      color: "#2e7d32",
    },
    {
      title: "Failed Logins",
      value: summary.failed_logins || 0,
      icon: <WarningIcon sx={{ fontSize: 40 }} />,
      color: "#ed6c02",
    },
    {
      title: "Security Status",
      value: summary.security_status || "Unknown",
      icon: <VerifiedUserIcon sx={{ fontSize: 40 }} />,
      color: "#7b1fa2",
    },
  ];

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
        Security & Compliance Dashboard
      </Typography>

      <Grid container spacing={3} mb={4}>

        {cards.map((card, index) => (
          <Grid item xs={12} md={3} key={index}>
            <Paper
              elevation={4}
              sx={{
                p: 3,
                borderRadius: 3,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <Box>
                <Typography variant="h6">
                  {card.title}
                </Typography>

                <Typography
                  variant="h4"
                  fontWeight="bold"
                >
                  {card.value}
                </Typography>
              </Box>

              <Box sx={{ color: card.color }}>
                {card.icon}
              </Box>

            </Paper>
          </Grid>
        ))}

      </Grid>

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
          Audit Logs
        </Typography>

        <Table>

          <TableHead>

            <TableRow>
              <TableCell><b>User</b></TableCell>
              <TableCell><b>Action</b></TableCell>
              <TableCell><b>Module</b></TableCell>
              <TableCell><b>IP</b></TableCell>
              <TableCell><b>Status</b></TableCell>
            </TableRow>

          </TableHead>

          <TableBody>

            {logs.map((log) => (

              <TableRow key={log.id}>

                <TableCell>{log.username}</TableCell>

                <TableCell>{log.action}</TableCell>

                <TableCell>{log.module}</TableCell>

                <TableCell>{log.ip_address}</TableCell>

                <TableCell>

                  <Chip
                    label="Success"
                    color="success"
                  />

                </TableCell>

              </TableRow>

            ))}

          </TableBody>

        </Table>

      </Paper>

    </Box>
  );
}

export default SecurityDashboard;