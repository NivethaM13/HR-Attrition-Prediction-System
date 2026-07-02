import {
  Box,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  Divider,
} from "@mui/material";
import RecommendIcon from "@mui/icons-material/Recommend";
import WorkspacePremiumIcon from "@mui/icons-material/WorkspacePremium";
import DashboardIcon from "@mui/icons-material/Dashboard";
import PeopleIcon from "@mui/icons-material/People";
import UploadFileIcon from "@mui/icons-material/UploadFile";
import BadgeIcon from "@mui/icons-material/Badge";
import SecurityIcon from "@mui/icons-material/Security";
import HistoryIcon from "@mui/icons-material/History";
import AssessmentIcon from "@mui/icons-material/Assessment";
import LogoutIcon from "@mui/icons-material/Logout";
import HubIcon from "@mui/icons-material/Hub";
import SyncIcon from "@mui/icons-material/Sync";
import PieChartIcon from "@mui/icons-material/PieChart";

import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import DescriptionIcon from "@mui/icons-material/Description";

import TrendingUpIcon from "@mui/icons-material/TrendingUp";

import GridViewIcon from "@mui/icons-material/GridView";

import CleaningServicesIcon from "@mui/icons-material/CleaningServices";
import AutoFixHighIcon from "@mui/icons-material/AutoFixHigh";
import TuneIcon from "@mui/icons-material/Tune";

import PsychologyIcon from "@mui/icons-material/Psychology";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import EngineeringIcon from "@mui/icons-material/Engineering";
import TimelineIcon from "@mui/icons-material/Timeline";
import ForestIcon from "@mui/icons-material/Forest";
import SearchIcon from "@mui/icons-material/Search";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import SmartToyIcon from "@mui/icons-material/SmartToy";
import NotificationsActiveIcon from "@mui/icons-material/NotificationsActive";
import CompareArrowsIcon from "@mui/icons-material/CompareArrows";
import InsightsIcon from "@mui/icons-material/Insights";
import BoltIcon from "@mui/icons-material/Bolt";


function Sidebar() {
  const navigate = useNavigate();

  const logout = async () => {
    try {
      const token = localStorage.getItem("token");

      if (token) {
        await api.post("/auth/logout", null, {
          params: { token },
        });
      }
    } catch (error) {
      console.error("Logout Error:", error);
    } finally {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      navigate("/");
    }
  };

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
          Admin Panel
        </Typography>
      </Box>

      <Divider sx={{ bgcolor: "#334155" }} />

      {/* Menu */}
      <List>

        <ListItemButton onClick={() => navigate("/dashboard")}>
          <ListItemIcon>
            <DashboardIcon sx={{ color: "#fff" }} />
          </ListItemIcon>
          <ListItemText primary="Dashboard" />
        </ListItemButton>

        <ListItemButton onClick={() => navigate("/employees")}>
          <ListItemIcon>
            <PeopleIcon sx={{ color: "#fff" }} />
          </ListItemIcon>
          <ListItemText primary="Employees" />
        </ListItemButton>

        <ListItemButton onClick={() => navigate("/roles")}>
          <ListItemIcon>
            <BadgeIcon sx={{ color: "#fff" }} />
          </ListItemIcon>
          <ListItemText primary="Roles" />
        </ListItemButton>

        <ListItemButton onClick={() => navigate("/hrms")}>
          <ListItemIcon>
            <HubIcon sx={{ color: "#fff" }} />
          </ListItemIcon>
          <ListItemText primary="HRMS Integration" />
        </ListItemButton>

        <ListItemButton component={Link} to="/data-refresh">
          <ListItemIcon>
            <SyncIcon sx={{ color: "#fff" }} />
          </ListItemIcon>
          <ListItemText primary="Data Refresh" />
        </ListItemButton>


        <ListItemButton
  component={Link}
  to="/import-logs"
>
  <ListItemIcon>
    <DescriptionIcon sx={{ color: "#fff" }} />
  </ListItemIcon>

  <ListItemText primary="Import Logs" />
</ListItemButton>


<ListItemButton
  component={Link}
  to="/data-cleaning"
>
  <ListItemIcon>
    <CleaningServicesIcon sx={{ color: "#fff" }} />
  </ListItemIcon>

  <ListItemText primary="Data Cleaning" />
</ListItemButton>


<ListItemButton
  component={Link}
  to="/missing-values"
>
  <ListItemIcon>
    <AutoFixHighIcon sx={{ color: "#fff" }} />
  </ListItemIcon>

  <ListItemText primary="Missing Values" />
</ListItemButton>

<ListItemButton
  component={Link}
  to="/data-normalization"
>
  <ListItemIcon>
    <TuneIcon sx={{ color: "#fff" }} />
  </ListItemIcon>

  <ListItemText primary="Data Normalization" />
</ListItemButton>

<ListItemButton
  component={Link}
  to="/feature-engineering"
>
  <ListItemIcon>
    <EngineeringIcon sx={{ color: "#fff" }} />
  </ListItemIcon>

  <ListItemText primary="Feature Engineering" />
</ListItemButton>

<ListItemButton
  component={Link}
  to="/random-forest"
>
  <ListItemIcon>
    <ForestIcon sx={{ color: "#fff" }} />
  </ListItemIcon>

  <ListItemText primary="Random Forest" />
</ListItemButton>


<ListItemButton
  component={Link}
  to="/xgboost"
>
  <ListItemIcon>
    <BoltIcon sx={{ color: "#fff" }} />
  </ListItemIcon>

  <ListItemText primary="XGBoost" />
</ListItemButton>


<ListItemButton
    component={Link}
    to="/risk-visualization"
>
    <ListItemIcon>
        <PieChartIcon sx={{ color: "#fff" }} />
    </ListItemIcon>

    <ListItemText primary="Risk Visualization" />
</ListItemButton>


<ListItemButton
  component={Link}
  to="/attrition-trends"
>
  <ListItemIcon>
    <TrendingUpIcon sx={{ color: "#fff" }} />
  </ListItemIcon>

  <ListItemText
    primary="Attrition Trends"
  />
</ListItemButton>

<ListItemButton
  component={Link}
  to="/heatmap-dashboard"
>
  <ListItemIcon>
    <GridViewIcon sx={{ color: "#fff" }} />
  </ListItemIcon>

  <ListItemText
    primary="Heatmap Dashboard"
  />
</ListItemButton>


<ListItemButton
    component={Link}
    to="/retention-recommendation"
>
    <ListItemIcon>
        <RecommendIcon sx={{ color: "#fff" }} />
    </ListItemIcon>

    <ListItemText
        primary="Retention Recommendation"
    />
</ListItemButton>

<ListItemButton
    component={Link}
    to="/salary-promotion"
>
    <ListItemIcon>
        <WorkspacePremiumIcon sx={{ color: "#fff" }} />
    </ListItemIcon>

    <ListItemText
        primary="Salary & Promotion"
    />
</ListItemButton>


<ListItemButton
  component={Link}
  to="/notifications"
>
  <ListItemIcon>
    <NotificationsActiveIcon sx={{ color: "#fff" }} />
  </ListItemIcon>

  <ListItemText
    primary="Notifications"
  />
</ListItemButton>




<ListItemButton
  component={Link}
  to="/outlier-detection"
>
  <ListItemIcon>
    <SearchIcon sx={{ color: "#fff" }} />
  </ListItemIcon>

  <ListItemText primary="Outlier Detection" />
</ListItemButton>


<ListItemButton
  component={Link}
  to="/pipeline-monitor"
>
  <ListItemIcon>
    <PlayArrowIcon sx={{ color: "#fff" }} />
  </ListItemIcon>

  <ListItemText primary="Pipeline Monitor" />
</ListItemButton>


<ListItemButton
  component={Link}
  to="/model-training"
>
  <ListItemIcon>
    <SmartToyIcon sx={{ color: "#fff" }} />
  </ListItemIcon>

  <ListItemText primary="Model Training" />
</ListItemButton>

<ListItemButton
  component={Link}
  to="/logistic-regression"
>
  <ListItemIcon>
    <TimelineIcon sx={{ color: "#fff" }} />
  </ListItemIcon>

  <ListItemText primary="Logistic Regression" />
</ListItemButton>


<ListItemButton
  component={Link}
  to="/model-comparison"
>
  <ListItemIcon>
    <CompareArrowsIcon sx={{ color: "#fff" }} />
  </ListItemIcon>

  <ListItemText primary="Model Comparison" />
</ListItemButton>

<ListItemButton
  component={Link}
  to="/attrition-engine"
>
  <ListItemIcon>
    <PsychologyIcon sx={{ color: "#fff" }} />
  </ListItemIcon>

  <ListItemText primary="Attrition Prediction" />
</ListItemButton>

<ListItemButton
  component={Link}
  to="/risk-score"
>
  <ListItemIcon>
    <WarningAmberIcon sx={{ color: "#fff" }} />
  </ListItemIcon>

  <ListItemText primary="Risk Scoring" />
</ListItemButton>

<ListItemButton
    component={Link}
    to="/executive-dashboard"
>
    <ListItemIcon>
        <InsightsIcon sx={{ color: "#fff" }} />
    </ListItemIcon>

    <ListItemText
        primary="Executive Dashboard"
    />
</ListItemButton>




        <ListItemButton onClick={() => navigate("/sessions")}>
          <ListItemIcon>
            <SecurityIcon sx={{ color: "#fff" }} />
          </ListItemIcon>
          <ListItemText primary="Sessions" />
        </ListItemButton>

        <ListItemButton onClick={() => navigate("/employee-upload")}>
          <ListItemIcon>
            <UploadFileIcon sx={{ color: "#fff" }} />
          </ListItemIcon>
          <ListItemText primary="Employee Upload" />
        </ListItemButton>

        <ListItemButton onClick={() => navigate("/history")}>
          <ListItemIcon>
            <HistoryIcon sx={{ color: "#fff" }} />
          </ListItemIcon>
          <ListItemText primary="History" />
        </ListItemButton>

        <ListItemButton onClick={() => navigate("/analytics")}>
          <ListItemIcon>
            <AssessmentIcon sx={{ color: "#fff" }} />
          </ListItemIcon>
          <ListItemText primary="Analytics" />
        </ListItemButton>

      </List>

      <Divider sx={{ bgcolor: "#334155", mt: 2 }} />

      {/* Logout */}
      <List>
        <ListItemButton onClick={logout}>
          <ListItemIcon>
            <LogoutIcon sx={{ color: "#EF4444" }} />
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