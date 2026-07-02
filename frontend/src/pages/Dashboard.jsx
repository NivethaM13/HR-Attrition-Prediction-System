import {
  Grid,
  Paper,
  Typography,
  Box,
} from "@mui/material";

import PeopleIcon from "@mui/icons-material/People";
import WorkIcon from "@mui/icons-material/Work";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import GroupsIcon from "@mui/icons-material/Groups";

function Dashboard() {

  const cards = [
    {
      title: "Employees",
      value: "254",
      icon: <PeopleIcon fontSize="large" />,
      color: "#2563EB",
    },
    {
      title: "Departments",
      value: "12",
      icon: <WorkIcon fontSize="large" />,
      color: "#7C3AED",
    },
    {
      title: "Attrition Rate",
      value: "8.4%",
      icon: <TrendingUpIcon fontSize="large" />,
      color: "#F97316",
    },
    {
      title: "Active Users",
      value: "98",
      icon: <GroupsIcon fontSize="large" />,
      color: "#10B981",
    },
  ];

  return (
    <Box>

      <Typography
        variant="h4"
        fontWeight="bold"
        mb={3}
      >
        HR Dashboard
      </Typography>

      <Grid container spacing={3}>

        {cards.map((card, index) => (

          <Grid item xs={12} md={6} lg={3} key={index}>

            <Paper
              sx={{
                p:3,
                borderRadius:4,
              }}
            >

              <Box
                display="flex"
                justifyContent="space-between"
                alignItems="center"
              >

                <Box>

                  <Typography
                    color="text.secondary"
                  >
                    {card.title}
                  </Typography>

                  <Typography
                    variant="h4"
                    fontWeight="bold"
                    mt={1}
                  >
                    {card.value}
                  </Typography>

                </Box>

                <Box
                  sx={{
                    width:60,
                    height:60,
                    borderRadius:"50%",
                    bgcolor:card.color,
                    color:"#fff",
                    display:"flex",
                    justifyContent:"center",
                    alignItems:"center",
                  }}
                >
                  {card.icon}
                </Box>

              </Box>

            </Paper>

          </Grid>

        ))}

      </Grid>

    </Box>
  );
}

export default Dashboard;