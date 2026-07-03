import {
  Box,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  Divider,
} from "@mui/material";

import {
  Dashboard,
  People,
  Badge,
  Hub,
  Sync,
  Description,
  CleaningServices,
  AutoFixHigh,
  Tune,
  Engineering,
  Forest,
  Bolt,
  PieChart,
  TrendingUp,
  GridView,
  Recommend,
  WorkspacePremium,
  NotificationsActive,
  Security,
  Search,
  PlayArrow,
  SmartToy,
  Timeline,
  CompareArrows,
  Psychology,
  WarningAmber,
  Insights,
  Assessment,
  UploadFile,
  History,
  Logout,
} from "@mui/icons-material";

import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";

function Sidebar() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  const role = user?.role_id;

  const isAdmin = role === 1;
  const isHRManager = role === 2;
  const isHRAnalyst = role === 3;
  const isDepartmentManager = role === 4;
  const isViewer = role === 5;

  const logout = async () => {
    try {
      const token = localStorage.getItem("token");

      if (token) {
        await api.post("/auth/logout", null, {
          params: { token },
        });
      }
    } catch (err) {
      console.log(err);
    }

    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/");
  };

  const menuItems = [
    {
      text: "Dashboard",
      icon: <Dashboard />,
      path: "/dashboard",
      roles: [1, 2, 3, 4, 5],
    },
    {
      text: "Employees",
      icon: <People />,
      path: "/employees",
      roles: [1, 2, 4],
    },
    {
      text: "Roles",
      icon: <Badge />,
      path: "/roles",
      roles: [1],
    },
    {
      text: "HRMS Integration",
      icon: <Hub />,
      path: "/hrms",
      roles: [1, 2],
    },
    {
      text: "Employee Upload",
      icon: <UploadFile />,
      path: "/employee-upload",
      roles: [1, 2],
    },
    {
      text: "Import Logs",
      icon: <Description />,
      path: "/import-logs",
      roles: [1, 2],
    },
    {
      text: "Data Refresh",
      icon: <Sync />,
      path: "/data-refresh",
      roles: [1, 2],
    },
    {
      text: "Data Cleaning",
      icon: <CleaningServices />,
      path: "/data-cleaning",
      roles: [1, 2],
    },
    {
      text: "Missing Values",
      icon: <AutoFixHigh />,
      path: "/missing-values",
      roles: [1, 2],
    },
    {
      text: "Data Normalization",
      icon: <Tune />,
      path: "/data-normalization",
      roles: [1, 2],
    },
    {
      text: "Feature Engineering",
      icon: <Engineering />,
      path: "/feature-engineering",
      roles: [1, 2],
    },
    {
      text: "Model Training",
      icon: <SmartToy />,
      path: "/model-training",
      roles: [1, 2],
    },
    {
      text: "Logistic Regression",
      icon: <Timeline />,
      path: "/logistic-regression",
      roles: [1, 2, 3],
    },
    {
      text: "Random Forest",
      icon: <Forest />,
      path: "/random-forest",
      roles: [1, 2, 3],
    },
    {
      text: "XGBoost",
      icon: <Bolt />,
      path: "/xgboost",
      roles: [1, 2, 3],
    },

        {
      text: "Model Comparison",
      icon: <CompareArrows />,
      path: "/model-comparison",
      roles: [1, 2, 3],
    },
    {
      text: "Attrition Prediction",
      icon: <Psychology />,
      path: "/attrition-engine",
      roles: [1, 2, 3],
    },
    {
      text: "Risk Score",
      icon: <WarningAmber />,
      path: "/risk-score",
      roles: [1, 2, 3],
    },
    {
      text: "Risk Visualization",
      icon: <PieChart />,
      path: "/risk-visualization",
      roles: [1, 2, 3, 5],
    },
    {
      text: "Attrition Trends",
      icon: <TrendingUp />,
      path: "/attrition-trends",
      roles: [1, 2, 3, 5],
    },
    {
      text: "Heatmap Dashboard",
      icon: <GridView />,
      path: "/heatmap-dashboard",
      roles: [1, 2, 3, 5],
    },
    {
      text: "Executive Dashboard",
      icon: <Insights />,
      path: "/executive-dashboard",
      roles: [1, 2, 4],
    },
    {
      text: "Retention Recommendation",
      icon: <Recommend />,
      path: "/retention-recommendation",
      roles: [1, 2, 4],
    },
    {
      text: "Salary & Promotion",
      icon: <WorkspacePremium />,
      path: "/salary-promotion",
      roles: [1, 2],
    },
    {
      text: "Pipeline Monitor",
      icon: <PlayArrow />,
      path: "/pipeline-monitor",
      roles: [1, 2],
    },
    {
      text: "Outlier Detection",
      icon: <Search />,
      path: "/outlier-detection",
      roles: [1, 2],
    },
    {
      text: "Notifications",
      icon: <NotificationsActive />,
      path: "/notifications",
      roles: [1, 2, 3, 4, 5],
    },
    {
      text: "Reports",
      icon: <Assessment />,
      path: "/reports",
      roles: [1, 2, 3, 5],
    },
    {
      text: "Security",
      icon: <Security />,
      path: "/security",
      roles: [1],
    },
    {
      text: "Sessions",
      icon: <Security />,
      path: "/sessions",
      roles: [1],
    },
    {
      text: "History",
      icon: <History />,
      path: "/history",
      roles: [1],
    },
  ];

    return (
    <Box
      sx={{
        width: 260,
        minHeight: "100vh",
        bgcolor: "#0F172A",
        color: "#fff",
      }}
    >
      {/* Logo */}
      <Box sx={{ p: 3 }}>
        <Typography variant="h5" fontWeight="bold">
          HR System
        </Typography>

        <Typography
          variant="body2"
          sx={{ color: "#94A3B8" }}
        >
          {isAdmin && "Administrator"}
          {isHRManager && "HR Manager"}
          {isHRAnalyst && "HR Analyst"}
          {isDepartmentManager && "Department Manager"}
          {isViewer && "Viewer"}
        </Typography>
      </Box>

      <Divider sx={{ bgcolor: "#334155" }} />

      <List>
        {menuItems
          .filter((item) => item.roles.includes(role))
          .map((item) => (
            <ListItemButton
              key={item.path}
              component={Link}
              to={item.path}
            >
              <ListItemIcon sx={{ color: "#fff" }}>
                {item.icon}
              </ListItemIcon>

              <ListItemText primary={item.text} />
            </ListItemButton>
          ))}
      </List>

      <Divider sx={{ bgcolor: "#334155", mt: 2 }} />

      <List>
        <ListItemButton onClick={logout}>
          <ListItemIcon>
            <Logout sx={{ color: "#EF4444" }} />
          </ListItemIcon>

          <ListItemText
            primary="Logout"
            primaryTypographyProps={{
              color: "#EF4444",
              fontWeight: "bold",
            }}
          />
        </ListItemButton>
      </List>
    </Box>
  );
}

export default Sidebar;