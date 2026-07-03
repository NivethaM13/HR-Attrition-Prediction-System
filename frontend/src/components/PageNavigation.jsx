import { Box, Button } from "@mui/material";
import HomeIcon from "@mui/icons-material/Home";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { useNavigate } from "react-router-dom";

function PageNavigation() {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "space-between",
        mb: 3,
      }}
    >
      <Button
        variant="contained"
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
  );
}

export default PageNavigation;