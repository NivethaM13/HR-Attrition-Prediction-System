import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  InputAdornment,
  IconButton,
  Checkbox,
  FormControlLabel,
  Link,
  CircularProgress,
} from "@mui/material";

import {
  Email,
  Lock,
  Visibility,
  VisibilityOff,
} from "@mui/icons-material";

import { motion } from "framer-motion";

import api from "../services/api";

import "../styles/login.css";

import CustomSnackbar from "../components/CustomSnackbar";

import Logo from "../assets/logo/hr-logo.png";

import Illustration from "../assets/images/login-illustration.png";

function Login() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);

  const [loading, setLoading] = useState(false);

  const [snackbar, setSnackbar] = useState({
  open: false,
  message: "",
  severity: "success",
});

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      const res = await api.post("/auth/login", form);

      localStorage.setItem(
        "token",
        res.data.access_token
      );

      localStorage.setItem(
        "user",
        JSON.stringify(res.data.user)
      );

       setSnackbar({
  open: true,
  message: "Login Successful",
  severity: "success",
});

setTimeout(() => {
  navigate("/dashboard");
}, 1000);


    } catch (err) {
      setSnackbar({
  open: true,
  message:
    err.response?.data?.detail ||
    "Login Failed",
  severity: "error",
});
    }

    setLoading(false);
  };

  return (
    <Box className="login-page">

      <motion.div
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="left-panel"
      >
        <img
          src={Illustration}
          alt="HR"
          className="illustration"
        />

        <Typography variant="h3" fontWeight={700}>
          HR Attrition
        </Typography>

        <Typography variant="h6">
          AI Powered Workforce Analytics
        </Typography>

      </motion.div>

      <motion.div
        initial={{ x: 100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
      >

        <Paper className="login-card">

          <img
            src={Logo}
            alt="Logo"
            className="logo"
          />

         <Typography
  variant="h4"
  fontWeight={700}
  sx={{ mt: 1 }}
>
  👋 Welcome Back!
</Typography>

<Typography
  sx={{
    color: "#64748B",
    mt: 1,
    lineHeight: 1.7,
    fontSize: "15px",
  }}
>
  Sign in to access the HR Attrition Prediction System.
  <br />
  Predict employee attrition with AI-driven insights,
  workforce analytics, and intelligent reporting.
</Typography>


          <Box
            component="form"
            mt={4}
            onSubmit={handleLogin}
          >

<TextField
  fullWidth
  variant="outlined"
  label="Email Address"
  name="email"
  value={form.email}
  onChange={handleChange}
  margin="normal"
  sx={{
    "& .MuiOutlinedInput-root": {
      borderRadius: "15px",
      background: "#F8FAFC",
    },
  }}
  InputProps={{
    startAdornment: (
      <InputAdornment position="start">
        <Email color="primary" />
      </InputAdornment>
    ),
  }}
/>



<TextField
  fullWidth
  variant="outlined"
  label="Password"
  type={showPassword ? "text" : "password"}
  name="password"
  value={form.password}
  onChange={handleChange}
  margin="normal"
  sx={{
    "& .MuiOutlinedInput-root": {
      borderRadius: "15px",
      background: "#F8FAFC",
    },
  }}
  InputProps={{
    startAdornment: (
      <InputAdornment position="start">
        <Lock color="primary" />
      </InputAdornment>
    ),
    endAdornment: (
      <InputAdornment position="end">
        <IconButton
          onClick={() =>
            setShowPassword(!showPassword)
          }
        >
          {showPassword ? (
            <VisibilityOff />
          ) : (
            <Visibility />
          )}
        </IconButton>
      </InputAdornment>
    ),
  }}
/>

            

            <Box
              display="flex"
              justifyContent="space-between"
              alignItems="center"
              mt={1}
            >

              <FormControlLabel
                control={<Checkbox />}
                label="Remember Me"
              />

              <Link
                underline="hover"
                sx={{ cursor: "pointer" }}
              >
                Forgot Password?
              </Link>

            </Box>

            <CustomSnackbar
  open={snackbar.open}
  message={snackbar.message}
  severity={snackbar.severity}
  onClose={() =>
    setSnackbar({
      ...snackbar,
      open: false,
    })
  }
/>

           <Button
  fullWidth
  type="submit"
  variant="contained"
  disabled={loading}
  sx={{
    mt: 4,
    height: 56,
    borderRadius: "16px",
    fontSize: "16px",
    fontWeight: "bold",
    letterSpacing: "1px",
    background: "linear-gradient(90deg,#2563EB,#7C3AED)",
    boxShadow: "0 10px 25px rgba(37,99,235,.35)",
    transition: ".3s",
    "&:hover": {
      transform: "translateY(-2px)",
      background: "linear-gradient(90deg,#1D4ED8,#6D28D9)",
      boxShadow: "0 15px 35px rgba(37,99,235,.45)",
    },
  }}
>
  {loading ? (
    <CircularProgress size={24} sx={{ color: "#fff" }} />
  ) : (
    "SIGN IN"
  )}
</Button>

          </Box>

        </Paper>

      </motion.div>

    </Box>
  );
}

export default Login;