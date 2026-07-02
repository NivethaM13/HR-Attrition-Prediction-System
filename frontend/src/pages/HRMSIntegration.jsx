import { useEffect, useState } from "react";
import api from "../services/api";

import {
  Box,
  Typography,
  Grid,
  Paper,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Chip,
  InputAdornment,
} from "@mui/material";

import AddIcon from "@mui/icons-material/Add";
import SearchIcon from "@mui/icons-material/Search";
import RefreshIcon from "@mui/icons-material/Refresh";
import SyncIcon from "@mui/icons-material/Sync";
import LinkIcon from "@mui/icons-material/Link";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

function HRMSIntegration() {

  const [integrations, setIntegrations] = useState([]);
  const [search, setSearch] = useState("");

  const [open, setOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    system_name: "",
    api_url: "",
    api_key: "",
  });

  const loadIntegrations = async () => {
    try {
      const res = await api.get("/hrms/");
      setIntegrations(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadIntegrations();
  }, []);

  const saveIntegration = async () => {

    try {

      if (editingId) {

        await api.put(
          `/hrms/${editingId}`,
          form
        );

      } else {

        await api.post(
          "/hrms/",
          form
        );

      }

      setOpen(false);

      setEditingId(null);

      setForm({
        system_name: "",
        api_url: "",
        api_key: "",
      });

      loadIntegrations();

    } catch (err) {
      console.error(err);
    }

  };

  const editIntegration = (integration) => {

    setEditingId(integration.id);

    setForm({
      system_name: integration.system_name,
      api_url: integration.api_url,
      api_key: integration.api_key,
    });

    setOpen(true);

  };

  const deleteIntegration = async (id) => {

    if (
      !window.confirm(
        "Delete this integration?"
      )
    )
      return;

    try {

      await api.delete(
        `/hrms/${id}`
      );

      loadIntegrations();

    } catch (err) {
      console.error(err);
    }

  };

  const testConnection = async (id) => {
    try {
      await api.post(`/hrms/test/${id}`);
      loadIntegrations();
    } catch (err) {
      console.error(err);
    }
  };

  const syncHRMS = async (id) => {
    try {
      await api.post(`/hrms/sync/${id}`);
      loadIntegrations();
    } catch (err) {
      console.error(err);
    }
  };

  const connected = integrations.filter(
    (i) => i.sync_status === "Connected"
  ).length;

  const synchronized = integrations.filter(
    (i) => i.sync_status === "Synchronized"
  ).length;

    return (
    <Box>

      <Typography
        variant="h4"
        fontWeight="bold"
        mb={3}
      >
        HRMS Integration
      </Typography>

      {/* Dashboard Cards */}

      <Grid container spacing={3} mb={3}>

        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3, borderRadius: 3, textAlign: "center" }}>
            <Typography variant="h6">
              Total Integrations
            </Typography>

            <Typography variant="h3" color="primary">
              {integrations.length}
            </Typography>
          </Paper>
        </Grid>

        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3, borderRadius: 3, textAlign: "center" }}>
            <Typography variant="h6">
              Connected
            </Typography>

            <Typography variant="h3" color="success.main">
              {connected}
            </Typography>
          </Paper>
        </Grid>

        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3, borderRadius: 3, textAlign: "center" }}>
            <Typography variant="h6">
              Synchronized
            </Typography>

            <Typography variant="h3" color="warning.main">
              {synchronized}
            </Typography>
          </Paper>
        </Grid>

      </Grid>

      <Paper sx={{ p: 3, borderRadius: 4 }}>

        <Box
          display="flex"
          justifyContent="space-between"
          mb={3}
        >

          <TextField
            placeholder="Search Integration..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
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
              onClick={loadIntegrations}
            >
              Refresh
            </Button>

            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={() => {
                setEditingId(null);

                setForm({
                  system_name: "",
                  api_url: "",
                  api_key: "",
                });

                setOpen(true);
              }}
            >
              Add Integration
            </Button>

          </Box>

        </Box>

        <TableContainer>

          <Table>

            <TableHead>

              <TableRow>

                <TableCell><b>System</b></TableCell>

                <TableCell><b>API URL</b></TableCell>

                <TableCell><b>Status</b></TableCell>

                <TableCell><b>Last Sync</b></TableCell>

                <TableCell align="center">
                  <b>Actions</b>
                </TableCell>

              </TableRow>

            </TableHead>

            <TableBody>

              {integrations
                .filter((row) =>
                  row.system_name
                    .toLowerCase()
                    .includes(search.toLowerCase())
                )
                .map((row) => (

                  <TableRow key={row.id} hover>

                    <TableCell>
                      {row.system_name}
                    </TableCell>

                    <TableCell>
                      {row.api_url}
                    </TableCell>

                    <TableCell>

                      <Chip
                        label={row.sync_status}
                        color={
                          row.sync_status === "Connected"
                            ? "success"
                            : row.sync_status === "Synchronized"
                            ? "warning"
                            : "default"
                        }
                      />

                    </TableCell>

                    <TableCell>

                      {row.last_sync
                        ? new Date(
                            row.last_sync
                          ).toLocaleString()
                        : "-"}

                    </TableCell>

                    <TableCell align="center">

                      <IconButton
                        color="primary"
                        onClick={() =>
                          editIntegration(row)
                        }
                      >
                        <EditIcon />
                      </IconButton>

                      <IconButton
                        color="error"
                        onClick={() =>
                          deleteIntegration(row.id)
                        }
                      >
                        <DeleteIcon />
                      </IconButton>

                      <IconButton
                        color="success"
                        onClick={() =>
                          testConnection(row.id)
                        }
                      >
                        <LinkIcon />
                      </IconButton>

                      <IconButton
                        color="secondary"
                        onClick={() =>
                          syncHRMS(row.id)
                        }
                      >
                        <SyncIcon />
                      </IconButton>

                    </TableCell>

                  </TableRow>

                ))}

            </TableBody>

          </Table>

        </TableContainer>

      </Paper>

      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        maxWidth="sm"
        fullWidth
      >

        <DialogTitle>

          {editingId
            ? "Edit HRMS Integration"
            : "Add HRMS Integration"}

        </DialogTitle>

        <DialogContent>

          <TextField
            fullWidth
            margin="normal"
            label="System Name"
            value={form.system_name}
            onChange={(e) =>
              setForm({
                ...form,
                system_name: e.target.value,
              })
            }
          />

          <TextField
            fullWidth
            margin="normal"
            label="API URL"
            value={form.api_url}
            onChange={(e) =>
              setForm({
                ...form,
                api_url: e.target.value,
              })
            }
          />

          <TextField
            fullWidth
            margin="normal"
            label="API Key"
            value={form.api_key}
            onChange={(e) =>
              setForm({
                ...form,
                api_key: e.target.value,
              })
            }
          />

        </DialogContent>

        <DialogActions>

          <Button
            onClick={() => {
              setOpen(false);
              setEditingId(null);
            }}
          >
            Cancel
          </Button>

          <Button
            variant="contained"
            onClick={saveIntegration}
          >
            {editingId ? "Update" : "Save"}
          </Button>

        </DialogActions>

      </Dialog>

    </Box>
  );
}

export default HRMSIntegration;