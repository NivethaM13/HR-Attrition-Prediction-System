import { useEffect, useState } from "react";
import api from "../services/api";

import {
  Box,
  Typography,
  Paper,
  Chip,
  TextField,
  InputAdornment,
  Button,
} from "@mui/material";

import SearchIcon from "@mui/icons-material/Search";
import RefreshIcon from "@mui/icons-material/Refresh";

function Session() {
  const [sessions, setSessions] = useState([]);
  const [search, setSearch] = useState("");

  const loadSessions = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await api.get("/sessions/history", {
        params: {
          token,
        },
      });

      setSessions(res.data);
    } catch (error) {
      console.error("Error loading sessions:", error);
    }
  };

  const logoutAllSessions = async () => {
    try {
      const token = localStorage.getItem("token");

      await api.post(
        "/sessions/logout-all",
        null,
        {
          params: {
            token,
          },
        }
      );

      alert("Logged out from all devices");

      loadSessions();
    } catch (error) {
      console.error(error);

      alert(
        error.response?.data?.detail ||
          "Logout failed"
      );
    }
  };

  useEffect(() => {
    loadSessions();
  }, []);

  return (
    <Box>
      <Typography
        variant="h4"
        fontWeight="bold"
        mb={3}
      >
        User Sessions
      </Typography>

      <Paper
        sx={{
          p: 3,
          borderRadius: 4,
        }}
      >
        <Box
          display="flex"
          justifyContent="space-between"
          alignItems="center"
          mb={3}
        >
          <TextField
            placeholder="Search Session..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            sx={{ width: 350 }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              ),
            }}
          />

          <Box display="flex" gap={2}>
            <Button
              variant="outlined"
              startIcon={<RefreshIcon />}
              onClick={loadSessions}
            >
              Refresh
            </Button>

            <Button
              color="error"
              variant="contained"
              onClick={logoutAllSessions}
            >
              Logout All
            </Button>
          </Box>
        </Box>

        <table
          width="100%"
          style={{
            borderCollapse: "collapse",
          }}
        >
          <thead>
            <tr
              style={{
                background: "#EEF2FF",
                height: 55,
              }}
            >
              <th>User ID</th>
              <th>Device</th>
              <th>IP Address</th>
              <th>Login Time</th>
              <th>Logout Time</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {sessions
              .filter((row) =>
                String(row.user_id)
                  .toLowerCase()
                  .includes(search.toLowerCase())
              )
              .map((row) => (
                <tr
                  key={row.id}
                  style={{
                    textAlign: "center",
                    height: 60,
                    borderBottom:
                      "1px solid #E5E7EB",
                  }}
                >
                  <td>{row.user_id}</td>

                  <td>
                    {row.device_info || "-"}
                  </td>

                  <td>
                    {row.ip_address || "-"}
                  </td>

                  <td>
                    {new Date(
                      row.login_time
                    ).toLocaleString()}
                  </td>

                  <td>
                    {row.logout_time
                      ? new Date(
                          row.logout_time
                        ).toLocaleString()
                      : "-"}
                  </td>

                  <td>
                    <Chip
                      label={row.status}
                      color={
                        row.status === "Active"
                          ? "success"
                          : "default"
                      }
                    />
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </Paper>
    </Box>
  );
}

export default Session;