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
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
} from "@mui/material";

import AutoFixHighIcon from "@mui/icons-material/AutoFixHigh";

function MissingValues() {

  const [logs, setLogs] = useState([]);

  const loadLogs = async () => {
    try {
      const res = await api.get("/missing-values/logs");
      setLogs(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    loadLogs();
  }, []);

  const handleValues = async (method) => {

    await api.post(
      "/missing-values/handle",
      null,
      {
        params: {
          file_name: "employee_attrition.csv",
          method,
        },
      }
    );

    loadLogs();
  };

  return (
    <Box p={3}>

      <Typography
        variant="h4"
        fontWeight="bold"
        mb={3}
      >
        Missing Value Handling
      </Typography>

      <Grid container spacing={3} mb={3}>

        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>

              <Typography variant="h6">
                Mean Method
              </Typography>

              <Button
                fullWidth
                sx={{ mt:2 }}
                variant="contained"
                startIcon={<AutoFixHighIcon />}
                onClick={() => handleValues("Mean")}
              >
                Fill by Mean
              </Button>

            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>

              <Typography variant="h6">
                Median Method
              </Typography>

              <Button
                fullWidth
                sx={{ mt:2 }}
                color="warning"
                variant="contained"
                startIcon={<AutoFixHighIcon />}
                onClick={() => handleValues("Median")}
              >
                Fill by Median
              </Button>

            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>

              <Typography variant="h6">
                Mode Method
              </Typography>

              <Button
                fullWidth
                sx={{ mt:2 }}
                color="success"
                variant="contained"
                startIcon={<AutoFixHighIcon />}
                onClick={() => handleValues("Mode")}
              >
                Fill by Mode
              </Button>

            </CardContent>
          </Card>
        </Grid>

      </Grid>

      <Paper sx={{ p:2 }}>

        <Typography
          variant="h5"
          fontWeight="bold"
          mb={2}
        >
          Missing Value History
        </Typography>

        <TableContainer>

          <Table>

            <TableHead>

              <TableRow>

                <TableCell><b>File</b></TableCell>
                <TableCell><b>Missing</b></TableCell>
                <TableCell><b>Method</b></TableCell>
                <TableCell><b>Fixed</b></TableCell>
                <TableCell><b>Status</b></TableCell>

              </TableRow>

            </TableHead>

            <TableBody>

              {logs.map((row) => (

                <TableRow key={row.id}>

                  <TableCell>{row.file_name}</TableCell>

                  <TableCell>{row.total_missing}</TableCell>

                  <TableCell>{row.handling_method}</TableCell>

                  <TableCell>{row.fixed_values}</TableCell>

                  <TableCell>
                    <Chip
                      label={row.status}
                      color="success"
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

export default MissingValues;