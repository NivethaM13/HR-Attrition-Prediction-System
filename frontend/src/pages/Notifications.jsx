import { useEffect, useState } from "react";
import api from "../services/api";

import {
  Box,
  Typography,
  Paper,
  Button,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";

import NotificationsActiveIcon from "@mui/icons-material/NotificationsActive";

function Notifications() {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    loadNotifications();
  }, []);

  const loadNotifications = async () => {
    try {
      const res = await api.get("/notifications/");
      setNotifications(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const markAsRead = async (id) => {
    try {
      await api.put(`/notifications/read/${id}`);
      loadNotifications();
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
        Notification Center
      </Typography>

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
          Alerts & Notifications
        </Typography>

        <TableContainer>

          <Table>

            <TableHead>

              <TableRow>

                <TableCell><b>Title</b></TableCell>

                <TableCell><b>Message</b></TableCell>

                <TableCell><b>Type</b></TableCell>

                <TableCell><b>Status</b></TableCell>

                <TableCell><b>Action</b></TableCell>

              </TableRow>

            </TableHead>

            <TableBody>

              {notifications.map((row) => (

                <TableRow key={row.id}>

                  <TableCell>
                    {row.title}
                  </TableCell>

                  <TableCell>
                    {row.message}
                  </TableCell>

                  <TableCell>
                    {row.alert_type}
                  </TableCell>

                  <TableCell>

                    <Chip
                      label={row.status}
                      color={
                        row.status === "Read"
                          ? "success"
                          : "warning"
                      }
                    />

                  </TableCell>

                  <TableCell>

                    {row.status === "Unread" && (

                      <Button
                        size="small"
                        variant="contained"
                        startIcon={<NotificationsActiveIcon />}
                        onClick={() => markAsRead(row.id)}
                      >
                        Mark as Read
                      </Button>

                    )}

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

export default Notifications;