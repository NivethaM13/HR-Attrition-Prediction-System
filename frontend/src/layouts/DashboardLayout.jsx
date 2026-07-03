import { Box, Button } from "@mui/material";
import { Outlet, useNavigate } from "react-router-dom";

import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import HomeIcon from "@mui/icons-material/Home";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

function DashboardLayout() {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        display: "flex",
        width: "100%",
        minHeight: "100vh",
        overflow: "hidden",
      }}
    >
      <Sidebar />

      <Box
        sx={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          minWidth: 0,
          backgroundColor: "#F4F7FC",
        }}
      >
        <Navbar />

        <Box
          component="main"
          sx={{
            flex: 1,
            width: "100%",
            p: 4,
            overflowY: "auto",
          }}
        >
          {/* Navigation Buttons */}
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              mb: 3,
            }}
          >
            <Button
              variant="contained"
              color="primary"
              startIcon={<ArrowBackIcon />}
              onClick={() => navigate(-1)}
            >
              Back
            </Button>

            <Button
              variant="contained"
              color="success"
              startIcon={<HomeIcon />}
              onClick={() => navigate("/dashboard")}
            >
              Home
            </Button>
          </Box>

          <Outlet />
        </Box>
      </Box>
    </Box>
  );
}

export default DashboardLayout;