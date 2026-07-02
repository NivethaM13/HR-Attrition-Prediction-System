import { useEffect, useState } from "react";
import api from "../services/api";

import {
  Box,
  Typography,
  Paper,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  TableContainer,
  Button,
  Chip,
} from "@mui/material";

function ImportLogs() {
  const [logs, setLogs] = useState([]);

  const loadLogs = async () => {
    try {
      const res = await api.get("/import-logs/");
      setLogs(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadLogs();
  }, []);

  const retryImport = async (id) => {
    await api.post(`/import-logs/retry/${id}`);
    loadLogs();
  };

  return (
    <Box p={3}>
      <Typography
        variant="h4"
        fontWeight="bold"
        mb={3}
      >
        Import Logs
      </Typography>

      <Paper sx={{ p: 2 }}>

        <TableContainer>

          <Table>

            <TableHead>

              <TableRow>

                <TableCell><b>File</b></TableCell>

                <TableCell><b>Total</b></TableCell>

                <TableCell><b>Success</b></TableCell>

                <TableCell><b>Failed</b></TableCell>

                <TableCell><b>Status</b></TableCell>

                <TableCell><b>Action</b></TableCell>

              </TableRow>

            </TableHead>

            <TableBody>

              {logs.map((log) => (

                <TableRow key={log.id}>

                  <TableCell>{log.file_name}</TableCell>

                  <TableCell>{log.total_records}</TableCell>

                  <TableCell>{log.success_records}</TableCell>

                  <TableCell>{log.failed_records}</TableCell>

                  <TableCell>

                    <Chip
                      label={log.status}
                      color={
                        log.status === "Success"
                          ? "success"
                          : log.status === "Retried"
                          ? "warning"
                          : "error"
                      }
                    />

                  </TableCell>

                  <TableCell>

                    <Button
                      variant="contained"
                      size="small"
                      onClick={() => retryImport(log.id)}
                    >
                      Retry
                    </Button>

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

export default ImportLogs;