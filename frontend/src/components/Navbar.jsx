import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  Avatar,
  IconButton,
} from "@mui/material";

import NotificationsIcon from "@mui/icons-material/Notifications";
import SettingsIcon from "@mui/icons-material/Settings";

function Navbar() {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <AppBar
      position="static"
      elevation={0}
      sx={{
        background: "#ffffff",
        color: "#000",
        borderBottom: "1px solid #E5E7EB",
      }}
    >
      <Toolbar
        sx={{
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        <Typography
          variant="h5"
          fontWeight="bold"
        >
          Dashboard
        </Typography>

        <Box
          display="flex"
          alignItems="center"
          gap={2}
        >
          <IconButton>
            <NotificationsIcon />
          </IconButton>

          <IconButton>
            <SettingsIcon />
          </IconButton>

          <Avatar sx={{ bgcolor: "#2563EB" }}>
            {user?.full_name?.charAt(0) || "A"}
          </Avatar>

          <Box>
            <Typography fontWeight="bold">
              {user?.full_name || "Administrator"}
            </Typography>

            <Typography
              variant="body2"
              color="text.secondary"
            >
              HR Admin
            </Typography>
          </Box>
        </Box>
      </Toolbar>
    </AppBar>
  );
}

export default Navbar;