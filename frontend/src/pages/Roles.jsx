import { useState, useEffect } from "react";
import api from "../services/api";

import {
  Typography,
  Box,
  Paper,
  Button,
  TextField,
  InputAdornment,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";

import AddIcon from "@mui/icons-material/Add";
import SearchIcon from "@mui/icons-material/Search";
import RefreshIcon from "@mui/icons-material/Refresh";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

function Roles() {
  const [search, setSearch] = useState("");
  const [roles, setRoles] = useState([]);

  const [open, setOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [newRole, setNewRole] = useState({
    role_name: "",
    description: "",
  });

  const loadRoles = async () => {
    try {
      const res = await api.get("/roles/");
      setRoles(res.data);
    } catch (error) {
      console.error("Error loading roles:", error);
    }
  };

  useEffect(() => {
    loadRoles();
  }, []);


  const saveRole = async () => {
  try {
    await api.post("/roles/", newRole);

    setOpen(false);

    setNewRole({
      role_name: "",
      description: "",
    });

    await loadRoles();

    alert("Role added successfully.");
  } catch (error) {
    console.error(error);

    alert(
      error.response?.data?.detail ||
      "Failed to add role."
    );
  }
};


const deleteRole = async (id) => {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this role?"
  );

  if (!confirmDelete) return;

  try {
    await api.delete(`/roles/${id}`);

    alert("Role deleted successfully");

    loadRoles();
  } catch (error) {
    console.error(error);

    alert(
      error.response?.data?.detail ||
      "Failed to delete role."
    );
  }
};


  return (
    <Box>
      {/* Header */}
      <Box
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        mb={3}
      >
        <Typography variant="h4" fontWeight="bold">
          Role Management
        </Typography>

        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => setOpen(true)}
        >
          Add Role
        </Button>
      </Box>

      {/* Content */}
      <Paper
        sx={{
          p: 3,
          borderRadius: 4,
        }}
      >
        {/* Search */}
        <Box
          display="flex"
          justifyContent="space-between"
          mb={3}
        >
          <TextField
            placeholder="Search Roles..."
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

          <Button
            variant="outlined"
            startIcon={<RefreshIcon />}
            onClick={loadRoles}
          >
            Refresh
          </Button>
        </Box>

        {/* Table */}
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow sx={{ background: "#EEF2FF" }}>
                <TableCell>
                  <b>ID</b>
                </TableCell>

                <TableCell>
                  <b>Role Name</b>
                </TableCell>

                <TableCell>
                  <b>Description</b>
                </TableCell>

                <TableCell align="center">
                  <b>Status</b>
                </TableCell>

                <TableCell align="center">
                  <b>Actions</b>
                </TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {roles
                .filter((role) =>
                  role.role_name
                    .toLowerCase()
                    .includes(search.toLowerCase())
                )
                .map((role) => (
                  <TableRow key={role.id} hover>
                    <TableCell>{role.id}</TableCell>

                    <TableCell>{role.role_name}</TableCell>

                    <TableCell>{role.description}</TableCell>

                    <TableCell align="center">
                      <Chip
                        label="Active"
                        color="success"
                      />
                    </TableCell>

                    <TableCell align="center">


                    <IconButton
  color="primary"
  onClick={() => {
    setEditingId(role.id);

    setNewRole({
      role_name: role.role_name,
      description: role.description,
    });

    setOpen(true);
  }}
>
  <EditIcon />
</IconButton>

                     <IconButton
  color="error"
  onClick={() => deleteRole(role.id)}
>
  <DeleteIcon />
</IconButton>

                    </TableCell>
                  </TableRow>
                ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      {/* Add Role Dialog */}
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>
  {editingId ? "Edit Role" : "Add New Role"}
</DialogTitle>


        <DialogContent>
          <TextField
            fullWidth
            margin="normal"
            label="Role Name"
            value={newRole.role_name}
            onChange={(e) =>
              setNewRole({
                ...newRole,
                role_name: e.target.value,
              })
            }
          />

          <TextField
            fullWidth
            margin="normal"
            label="Description"
            multiline
            rows={3}
            value={newRole.description}
            onChange={(e) =>
              setNewRole({
                ...newRole,
                description: e.target.value,
              })
            }
          />
        </DialogContent>

        <DialogActions>
          <Button onClick={() => setOpen(false)}>
            Cancel
          </Button>

          <Button
  variant="contained"
  onClick={saveRole}
>
  Save
</Button>



        </DialogActions>
      </Dialog>
    </Box>
  );
}

export default Roles;