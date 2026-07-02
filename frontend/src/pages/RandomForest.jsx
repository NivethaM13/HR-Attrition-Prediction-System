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

import ForestIcon from "@mui/icons-material/Forest";

function RandomForest() {

  const [logs, setLogs] = useState([]);

  const loadLogs = async () => {
    try {
      const res = await api.get("/random-forest/logs");
      setLogs(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    loadLogs();
  }, []);

  const trainModel = async () => {

    await api.post(
      "/random-forest/train",
      null,
      {
        params: {
          dataset_name: "employee_attrition.csv",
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
        Random Forest Model
      </Typography>

      <Grid container spacing={3} mb={3}>

        <Grid item xs={12} md={4}>
          <Card>

            <CardContent>

              <Typography variant="h6">
                Train Random Forest
              </Typography>

              <Button
                fullWidth
                sx={{ mt:2 }}
                variant="contained"
                startIcon={<ForestIcon />}
                onClick={trainModel}
              >
                Train Model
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
          Training History
        </Typography>

        <TableContainer>

          <Table>

            <TableHead>

              <TableRow>

                <TableCell><b>Dataset</b></TableCell>
                <TableCell><b>Accuracy</b></TableCell>
                <TableCell><b>Precision</b></TableCell>
                <TableCell><b>Recall</b></TableCell>
                <TableCell><b>F1 Score</b></TableCell>
                <TableCell><b>ROC-AUC</b></TableCell>
                <TableCell><b>Status</b></TableCell>

              </TableRow>

            </TableHead>

            <TableBody>

              {logs.map((row) => (

                <TableRow key={row.id}>

                  <TableCell>{row.dataset_name}</TableCell>

                  <TableCell>{(row.accuracy * 100).toFixed(2)}%</TableCell>

                  <TableCell>{(row.precision * 100).toFixed(2)}%</TableCell>

                  <TableCell>{(row.recall * 100).toFixed(2)}%</TableCell>

                  <TableCell>{(row.f1_score * 100).toFixed(2)}%</TableCell>

                  <TableCell>{(row.roc_auc * 100).toFixed(2)}%</TableCell>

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

      <Paper sx={{ p:3, mt:3 }}>

        <Typography
          variant="h6"
          fontWeight="bold"
          mb={2}
        >
          Top Feature Importance
        </Typography>

        {logs.length > 0 && (
          <Typography>
            {logs[0].feature_importance}
          </Typography>
        )}

      </Paper>

    </Box>
  );
}

export default RandomForest;