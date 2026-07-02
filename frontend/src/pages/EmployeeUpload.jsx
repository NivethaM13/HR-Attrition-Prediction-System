import { useState, useRef, useEffect } from "react";
import api from "../services/api";

import {
  Box,
  Paper,
  Typography,
  Button,
  LinearProgress,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Divider,
  Grid,
} from "@mui/material";

import UploadFileIcon from "@mui/icons-material/UploadFile";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import RefreshIcon from "@mui/icons-material/Refresh";

function EmployeeUpload() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState([]);

  const fileInputRef = useRef();

  const chooseFile = () => {
    fileInputRef.current.click();
  };

  const handleFile = (e) => {
    if (e.target.files.length > 0) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const downloadTemplate = () => {
    window.open(
      "http://127.0.0.1:8000/employee-upload/template",
      "_blank"
    );
  };

  const loadHistory = async () => {
    try {
      const res = await api.get("/employee-upload/history");
      setHistory(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    loadHistory();
  }, []);

  const uploadFile = async () => {
    if (!selectedFile) {
      alert("Please select a file.");
      return;
    }

    try {
      setLoading(true);

      const formData = new FormData();
      formData.append("file", selectedFile);

      await api.post(
        "/employee-upload/upload",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      alert("Employee file uploaded successfully.");

      setSelectedFile(null);
      loadHistory();
    } catch (error) {
      console.error(error);

      alert(
        error.response?.data?.detail ||
        "Upload failed."
      );
    } finally {
      setLoading(false);
    }
  };

  const totalUploads = history.length;

  const totalRecords = history.reduce(
    (sum, item) => sum + item.total_records,
    0
  );

  const successRecords = history.reduce(
    (sum, item) => sum + item.success_records,
    0
  );

  const failedRecords = history.reduce(
    (sum, item) => sum + item.failed_records,
    0
  );

  return (
    <Box>

      <Typography
        variant="h4"
        fontWeight="bold"
        mb={3}
      >
        Employee Data Upload
      </Typography>

      <Grid container spacing={3} mb={3}>

        <Grid item xs={12} md={3}>
          <Paper sx={{ p: 3, borderRadius: 3, textAlign: "center" }}>
            <Typography variant="h6">Uploads</Typography>
            <Typography variant="h4" color="primary">
              {totalUploads}
            </Typography>
          </Paper>
        </Grid>

        <Grid item xs={12} md={3}>
          <Paper sx={{ p: 3, borderRadius: 3, textAlign: "center" }}>
            <Typography variant="h6">Records</Typography>
            <Typography variant="h4" color="primary">
              {totalRecords}
            </Typography>
          </Paper>
        </Grid>

        <Grid item xs={12} md={3}>
          <Paper sx={{ p: 3, borderRadius: 3, textAlign: "center" }}>
            <Typography variant="h6">Success</Typography>
            <Typography variant="h4" color="green">
              {successRecords}
            </Typography>
          </Paper>
        </Grid>

        <Grid item xs={12} md={3}>
          <Paper sx={{ p: 3, borderRadius: 3, textAlign: "center" }}>
            <Typography variant="h6">Failed</Typography>
            <Typography variant="h4" color="red">
              {failedRecords}
            </Typography>
          </Paper>
        </Grid>

      </Grid>

      <Paper
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();

          if (e.dataTransfer.files.length > 0) {
            setSelectedFile(e.dataTransfer.files[0]);
          }
        }}
        sx={{
          p: 5,
          borderRadius: 4,
          textAlign: "center",
          border: "2px dashed #2563EB",
          background: "#F8FAFC",
        }}
      >

        <CloudUploadIcon
          sx={{
            fontSize: 70,
            color: "#2563EB",
            mb: 2,
          }}
        />

        <Typography variant="h5" fontWeight="bold">
          Upload Employee File
        </Typography>

        <Typography color="text.secondary" mt={2}>
          Drag & Drop your CSV or Excel file here
        </Typography>

        <Typography color="primary" mb={3}>
          or click Choose File
        </Typography>

        <input
          hidden
          type="file"
          ref={fileInputRef}
          accept=".csv,.xlsx"
          onChange={handleFile}
        />

        <Box display="flex" justifyContent="center" gap={2}>

          <Button
            variant="outlined"
            startIcon={<UploadFileIcon />}
            onClick={chooseFile}
          >
            Choose File
          </Button>

          <Button
            variant="outlined"
            onClick={downloadTemplate}
          >
            Download Template
          </Button>

          <Button
            variant="contained"
            disabled={!selectedFile || loading}
            onClick={uploadFile}
          >
            Upload Employee Data
          </Button>

        </Box>

        {selectedFile && (
          <Typography mt={3} fontWeight="bold">
            {selectedFile.name}
          </Typography>
        )}

        {loading && (
          <Box mt={3}>
            <LinearProgress />
          </Box>
        )}

      </Paper>

      <Divider sx={{ my: 4 }} />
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
    mb={2}
  >
    <Typography
      variant="h5"
      fontWeight="bold"
    >
      Upload History
    </Typography>

    <Button
      variant="outlined"
      startIcon={<RefreshIcon />}
      onClick={loadHistory}
    >
      Refresh
    </Button>
  </Box>

  <TableContainer>

    <Table>

      <TableHead>

        <TableRow
          sx={{
            backgroundColor: "#EEF2FF",
          }}
        >

          <TableCell>
            <b>File Name</b>
          </TableCell>

          <TableCell>
            <b>Type</b>
          </TableCell>

          <TableCell>
            <b>Total Records</b>
          </TableCell>

          <TableCell>
            <b>Success</b>
          </TableCell>

          <TableCell>
            <b>Failed</b>
          </TableCell>

          <TableCell>
            <b>Status</b>
          </TableCell>

          <TableCell>
            <b>Uploaded At</b>
          </TableCell>

        </TableRow>

      </TableHead>

      <TableBody>

        {history.length === 0 ? (

          <TableRow>

            <TableCell
              colSpan={7}
              align="center"
            >
              No upload history found.
            </TableCell>

          </TableRow>

        ) : (

          history.map((row) => (

            <TableRow key={row.id} hover>

              <TableCell>
                {row.file_name}
              </TableCell>

              <TableCell>
                {row.file_type}
              </TableCell>

              <TableCell>
                {row.total_records}
              </TableCell>

              <TableCell
                sx={{ color: "green" }}
              >
                {row.success_records}
              </TableCell>

              <TableCell
                sx={{ color: "red" }}
              >
                {row.failed_records}
              </TableCell>

              <TableCell>
                {row.status}
              </TableCell>

              <TableCell>
                {new Date(
                  row.uploaded_at
                ).toLocaleString()}
              </TableCell>

            </TableRow>

          ))

        )}

      </TableBody>

    </Table>

  </TableContainer>

</Paper>

</Box>
  );
}

export default EmployeeUpload;