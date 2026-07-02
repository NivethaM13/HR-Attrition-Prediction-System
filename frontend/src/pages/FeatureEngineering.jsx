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

import EngineeringIcon from "@mui/icons-material/Engineering";

function FeatureEngineering() {

  const [logs, setLogs] = useState([]);

  const loadLogs = async () => {
    try {
      const res = await api.get("/feature-engineering/logs");
      setLogs(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    loadLogs();
  }, []);

  const generateFeatures = async () => {

    await api.post(
      "/feature-engineering/generate",
      null,
      {
        params: {
          file_name: "employee_attrition.csv",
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
        Feature Engineering
      </Typography>

      <Grid container spacing={3} mb={3}>

        <Grid item xs={12} md={4}>
          <Card>

            <CardContent>

              <Typography variant="h6">
                Generate Features
              </Typography>

              <Button
                fullWidth
                sx={{ mt:2 }}
                variant="contained"
                startIcon={<EngineeringIcon />}
                onClick={generateFeatures}
              >
                Generate
              </Button>

            </CardContent>

          </Card>
        </Grid>

      </Grid>

      <Paper sx={{ p:3 }}>

        <Typography
          variant="h5"
          fontWeight="bold"
          mb={2}
        >
          Feature Engineering History
        </Typography>

        <TableContainer>

          <Table>

            <TableHead>

              <TableRow>

                <TableCell><b>File</b></TableCell>

                <TableCell><b>Features Created</b></TableCell>

                <TableCell><b>Records</b></TableCell>

                <TableCell><b>Status</b></TableCell>

              </TableRow>

            </TableHead>

            <TableBody>

              {logs.map((row) => (

                <TableRow key={row.id}>

                  <TableCell>{row.file_name}</TableCell>

                  <TableCell>{row.features_created}</TableCell>

                  <TableCell>{row.records_processed}</TableCell>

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

export default FeatureEngineering;